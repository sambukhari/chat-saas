<?php

namespace App\Http\Controllers\Widget;

use App\Helpers\AgentPresence;
use App\Http\Controllers\Controller;
use App\Jobs\AiRespondToConversationJob;
use App\Mail\ChatWaitingMail;
use App\Models\Agent;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Throwable;

class WidgetChatController extends Controller
{
    private const WAIT_SECONDS = 60;

    private function site(Request $request)
    {
        return $request->attributes->get('company_site');
    }

    private function waitUntil(Conversation $conversation)
    {
        return $conversation->created_at->copy()->addSeconds(self::WAIT_SECONDS);
    }

    public function validateKey(Request $request)
    {
        $site = $this->site($request);

        if (! $site) {
            return response()->json([
                'valid' => false,
                'message' => 'Invalid or inactive widget key.',
            ], 404);
        }

        return response()->json([
            'valid' => true,
            'site_id' => $site->id,
            'site_name' => $site->company->name,
            'company_id' => $site->company_id,
        ]);
    }

    public function start(Request $request)
    {
        $site = $this->site($request);

        $request->validate([
            'name' => 'nullable|string|max:120',
            'email' => 'nullable|email|max:190',
        ]);

        $onlineAgents = AgentPresence::onlineAgents($site->company_id);

        $conversation = Conversation::create([
            'uuid' => (string) Str::uuid(),
            'company_id' => $site->company_id,
            'company_site_id' => $site->id,
            'status' => 'open',
            'visitor_name' => $request->name,
            'visitor_email' => $request->email,
        ]);

        Message::create([
            'conversation_id' => $conversation->id,
            'sender_type' => 'system',
            'sender_id' => null,
            'message' => 'Chat started. A support agent will join shortly.',
        ]);

        Log::info('CHAT_STARTED', [
            'conversation_id' => $conversation->id,
            'company_id' => $conversation->company_id,
            'site_id' => $conversation->company_site_id,
            'agents_online' => $onlineAgents->count(),
        ]);

        if ($onlineAgents->isEmpty()) {
            $this->joinAiAndNotify($conversation);
            $conversation->refresh();
        }

        return response()->json([
            'uuid' => $conversation->uuid,
            'agents_online' => $onlineAgents->isNotEmpty(),
            'wait_until' => $this->waitUntil($conversation),
            'handled_by' => $conversation->handled_by,
        ]);
    }

    public function checkAssignment(Request $request)
    {
        $site = $this->site($request);

        $request->validate([
            'uuid' => 'required|string',
        ]);

        $conversation = Conversation::where('uuid', $request->uuid)
            ->where('company_site_id', $site->id)
            ->where('status', 'open')
            ->firstOrFail();

        if (! empty($conversation->assigned_agent_id)) {
            return response()->json([
                'assigned' => true,
                'handled_by' => 'human',
            ]);
        }

        if ($conversation->handled_by === 'ai') {
            return response()->json([
                'assigned' => true,
                'handled_by' => 'ai',
            ]);
        }

        $waitUntil = $this->waitUntil($conversation);

        if (now()->lt($waitUntil)) {
            return response()->json([
                'assigned' => false,
                'wait_remaining' => now()->diffInSeconds($waitUntil),
            ]);
        }

        $joined = $this->joinAiAndNotify($conversation);
        $conversation->refresh();

        if (! $joined && $conversation->handled_by !== 'ai') {
            return response()->json([
                'assigned' => false,
                'handled_by' => $conversation->handled_by,
                'retry_after' => 5,
            ]);
        }

        return response()->json([
            'assigned' => true,
            'handled_by' => $conversation->handled_by === 'ai' ? 'ai' : 'human',
        ]);
    }

    public function resume(Request $request)
    {
        $site = $this->site($request);
        $uuid = $request->query('uuid');

        $conversation = Conversation::where('uuid', $uuid)
            ->where('company_site_id', $site->id)
            ->first();

        if (! $conversation) {
            return response()->json(['valid' => false], 404);
        }

        $messages = $conversation->messages()
            ->orderBy('id')
            ->limit(200)
            ->get()
            ->map(fn ($message) => $this->mapMessage($message));

        return response()->json([
            'valid' => true,
            'status' => $conversation->status,
            'handled_by' => $conversation->handled_by,
            'messages' => $messages,
        ]);
    }

    public function messages(Request $request)
    {
        $site = $this->site($request);
        $uuid = $request->query('uuid');
        $afterId = (int) $request->query('after_id', 0);

        $conversation = Conversation::where('uuid', $uuid)
            ->where('company_site_id', $site->id)
            ->firstOrFail();

        $messages = $conversation->messages()
            ->where('id', '>', $afterId)
            ->orderBy('id')
            ->get()
            ->map(fn ($message) => $this->mapMessage($message));

        return response()->json(['messages' => $messages]);
    }

    public function sendMessage(Request $request)
    {
        $site = $this->site($request);

        $validated = $request->validate([
            'uuid' => 'required|string',
            'message' => 'required|string|max:3000',
        ]);

        $conversation = Conversation::where('uuid', $validated['uuid'])
            ->where('company_site_id', $site->id)
            ->where('status', 'open')
            ->firstOrFail();

        $visitorMessage = Message::create([
            'conversation_id' => $conversation->id,
            'sender_type' => 'visitor',
            'sender_id' => null,
            'message' => $validated['message'],
        ]);

        $conversation->refresh();

        $waitUntil = $this->waitUntil($conversation);

        if (
            empty($conversation->assigned_agent_id) &&
            $conversation->handled_by !== 'ai' &&
            now()->gte($waitUntil)
        ) {
            $this->joinAiAndNotify($conversation);
            $conversation->refresh();
        }

        if ($conversation->handled_by === 'ai' && empty($conversation->assigned_agent_id)) {
            try {
                $connection = (string) config('openai.queue_connection', 'deferred');
                $queue = (string) config('openai.queue', 'default');

                AiRespondToConversationJob::dispatch($conversation->id)
                    ->onConnection($connection)
                    ->onQueue($queue);

                Log::info('AI_JOB_DISPATCHED', [
                    'conversation_id' => $conversation->id,
                    'visitor_message_id' => $visitorMessage->id,
                    'connection' => $connection,
                    'queue' => $queue,
                ]);
            } catch (Throwable $e) {
                Log::error('AI_JOB_DISPATCH_FAILED', [
                    'conversation_id' => $conversation->id,
                    'visitor_message_id' => $visitorMessage->id,
                    'exception' => get_class($e),
                    'message' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine(),
                ]);
            }
        }

        return response()->json([
            'ok' => true,
            'message_id' => $visitorMessage->id,
            'handled_by' => $conversation->handled_by,
        ]);
    }

    public function end(Request $request)
    {
        $site = $this->site($request);

        $request->validate([
            'uuid' => 'required|string',
        ]);

        $conversation = Conversation::where('uuid', $request->uuid)
            ->where('company_site_id', $site->id)
            ->firstOrFail();

        $conversation->update(['status' => 'closed']);

        Message::create([
            'conversation_id' => $conversation->id,
            'sender_type' => 'system',
            'sender_id' => null,
            'message' => 'Chat ended by visitor.',
        ]);

        return response()->json(['ok' => true]);
    }

    public function events(Request $request)
    {
        $site = $this->site($request);
        $uuid = $request->query('uuid');
        $lastId = (int) $request->query('last_id', 0);

        $conversation = Conversation::where('uuid', $uuid)
            ->where('company_site_id', $site->id)
            ->firstOrFail();

        return response()->stream(function () use ($conversation, $lastId) {
            $start = time();
            $timeout = 25;
            $sleep = 2;

            while (time() - $start < $timeout) {
                $latest = (int) Cache::get($this->cacheKey($conversation->uuid), 0);

                if ($latest > $lastId) {
                    echo "id: {$latest}\n";
                    echo "event: message\n";
                    echo "data: {\"ok\":true}\n\n";
                    @ob_flush();
                    @flush();
                    return;
                }

                echo "event: ping\n";
                echo "data: {}\n\n";
                @ob_flush();
                @flush();

                sleep($sleep);
            }
        }, 200, [
            'Content-Type' => 'text/event-stream',
            'Cache-Control' => 'no-cache',
            'Connection' => 'keep-alive',
            'X-Accel-Buffering' => 'no',
        ]);
    }

    private function cacheKey(string $uuid): string
    {
        return "conv:{$uuid}:last_msg_id";
    }

    private function joinAiAndNotify(Conversation $conversation): bool
    {
        Log::info('AI_JOIN_ATTEMPT', [
            'conversation_id' => $conversation->id,
            'company_id' => $conversation->company_id,
            'site_id' => $conversation->company_site_id,
        ]);

        $joined = false;

        try {
            DB::transaction(function () use ($conversation, &$joined) {
                $lockedConversation = Conversation::whereKey($conversation->id)
                    ->lockForUpdate()
                    ->first();

                if (! $lockedConversation) {
                    Log::warning('AI_JOIN_SKIPPED_CONVERSATION_MISSING', [
                        'conversation_id' => $conversation->id,
                    ]);
                    return;
                }

                if (! empty($lockedConversation->assigned_agent_id)) {
                    Log::info('AI_JOIN_SKIPPED_HUMAN_ASSIGNED', [
                        'conversation_id' => $lockedConversation->id,
                        'assigned_agent_id' => $lockedConversation->assigned_agent_id,
                    ]);
                    return;
                }

                if ($lockedConversation->handled_by === 'ai') {
                    $joined = true;
                    return;
                }

                $lockedConversation->update([
                    'handled_by' => 'ai',
                    'ai_started_at' => now(),
                    'assigned_at' => now(),
                    // Do not hard-code user ID 1. This field has a foreign key
                    // and can make the transaction fail when that user is absent.
                    'assigned_user_id' => null,
                ]);

                Message::create([
                    'conversation_id' => $lockedConversation->id,
                    'sender_type' => 'system',
                    'sender_id' => null,
                    'message' => 'AI assistant joined the chat.',
                ]);

                $configuredSenderId = config('app.ai_agent_id');

                Message::create([
                    'conversation_id' => $lockedConversation->id,
                    'sender_type' => 'ai',
                    'sender_id' => $configuredSenderId ? (int) $configuredSenderId : null,
                    'message' => "👋 Hi! I'm your AI assistant. All human agents are busy right now, but I can help. What can I assist you with?",
                ]);

                Message::create([
                    'conversation_id' => $lockedConversation->id,
                    'sender_type' => 'system',
                    'sender_id' => null,
                    'message' => 'We have notified our support staff, they will join shortly.',
                ]);

                $joined = true;
            });

            if ($joined) {
                Log::info('AI_JOINED_CONVERSATION', [
                    'conversation_id' => $conversation->id,
                ]);

                $this->notifyCompanyAgentsByEmail($conversation);
            }

            return $joined;
        } catch (Throwable $e) {
            Log::error('AI_JOIN_FAILED', [
                'conversation_id' => $conversation->id,
                'company_id' => $conversation->company_id,
                'site_id' => $conversation->company_site_id,
                'exception' => get_class($e),
                'message' => $e->getMessage(),
                'code' => $e->getCode(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
            ]);

            return false;
        }
    }

    private function notifyCompanyAgentsByEmail(Conversation $conversation): void
    {
        $key = "conv:{$conversation->uuid}:agents_emailed";

        if (! Cache::add($key, 1, now()->addMinutes(10))) {
            return;
        }

        $agents = Agent::where('company_id', $conversation->company_id)
            ->where('is_active', true)
            ->get();

        foreach ($agents as $agent) {
            try {
                Mail::to($agent->email)->send(new ChatWaitingMail($conversation));
            } catch (Throwable $e) {
                Log::error('CHAT_WAITING_EMAIL_FAILED', [
                    'conversation_id' => $conversation->id,
                    'agent_id' => $agent->id,
                    'exception' => get_class($e),
                    'message' => $e->getMessage(),
                ]);
            }
        }
    }

    private function mapMessage($message): array
    {
        $from = $message->sender_type === 'visitor'
            ? 'user'
            : (in_array($message->sender_type, ['agent', 'ai'], true) ? 'agent' : 'system');

        $senderName = $from === 'user'
            ? 'You'
            : ($message->sender_type === 'ai'
                ? 'AI Assistant'
                : ($from === 'agent' ? 'Agent' : 'System'));

        return [
            'id' => $message->id,
            'from' => $from,
            'sender_type' => $message->sender_type,
            'sender_name' => $senderName,
            'text' => $message->message,
            'created_at' => optional($message->created_at)->toIso8601String(),
        ];
    }
}
