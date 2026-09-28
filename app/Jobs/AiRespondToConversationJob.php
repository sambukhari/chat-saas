<?php

namespace App\Jobs;

use App\Models\Conversation;
use App\Models\Message;
use App\Services\AiSupportAgent;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Throwable;

class AiRespondToConversationJob implements ShouldQueue, ShouldBeUnique
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    private const DEBOUNCE_MICROSECONDS = 2_000_000;

    public int $conversationId;
    public int $uniqueFor = 120;
    public int $tries = 3;
    public int $timeout = 60;

    public function __construct(int $conversationId)
    {
        $this->conversationId = $conversationId;
    }

    public function uniqueId(): string
    {
        return "ai:conv:{$this->conversationId}";
    }

    /**
     * Used if you later switch AI_QUEUE_CONNECTION from deferred to a real
     * asynchronous queue connection such as database or redis.
     *
     * @return array<int, int>
     */
    public function backoff(): array
    {
        return [5, 15, 30];
    }

    public function handle(AiSupportAgent $ai): void
    {
        Log::info('AI_JOB_STARTED', [
            'conversation_id' => $this->conversationId,
            'attempt' => $this->attempts(),
        ]);

        $lock = Cache::lock("lock:ai:conv:{$this->conversationId}", 90);

        if (! $lock->get()) {
            Log::warning('AI_JOB_SKIPPED_LOCKED', [
                'conversation_id' => $this->conversationId,
            ]);
            return;
        }

        try {
            // Debounce rapid visitor messages. With the deferred connection this
            // runs after the HTTP response and does not delay the visitor reply.
            usleep(self::DEBOUNCE_MICROSECONDS);

            $conversation = Conversation::find($this->conversationId);

            if (! $conversation) {
                Log::warning('AI_JOB_SKIPPED_CONVERSATION_MISSING', [
                    'conversation_id' => $this->conversationId,
                ]);
                return;
            }

            if (! $ai->canRespond($conversation)) {
                Log::info('AI_JOB_SKIPPED_NOT_AI_HANDLED', [
                    'conversation_id' => $conversation->id,
                    'status' => $conversation->status,
                    'handled_by' => $conversation->handled_by,
                    'assigned_agent_id' => $conversation->assigned_agent_id,
                ]);
                return;
            }

            $latestVisitor = Message::where('conversation_id', $conversation->id)
                ->where('sender_type', 'visitor')
                ->orderByDesc('id')
                ->first();

            if (! $latestVisitor) {
                Log::info('AI_JOB_SKIPPED_NO_VISITOR_MESSAGE', [
                    'conversation_id' => $conversation->id,
                ]);
                return;
            }

            $latestAiId = (int) Message::where('conversation_id', $conversation->id)
                ->where('sender_type', 'ai')
                ->max('id');

            if ($latestAiId > (int) $latestVisitor->id) {
                Log::info('AI_JOB_SKIPPED_ALREADY_RESPONDED', [
                    'conversation_id' => $conversation->id,
                    'latest_visitor_id' => (int) $latestVisitor->id,
                    'latest_ai_id' => $latestAiId,
                ]);
                return;
            }

            Log::info('AI_JOB_CALLING_AGENT', [
                'conversation_id' => $conversation->id,
                'visitor_message_id' => (int) $latestVisitor->id,
            ]);

            $result = $ai->respond($conversation, (string) $latestVisitor->message);

            $context = [
                'conversation_id' => $conversation->id,
                'visitor_message_id' => (int) $latestVisitor->id,
                'success' => (bool) ($result['success'] ?? false),
                'reason' => (string) ($result['reason'] ?? 'unknown'),
                'retryable' => (bool) ($result['retryable'] ?? false),
                'message_id' => isset($result['message_id']) ? (int) $result['message_id'] : null,
            ];

            if ($context['success']) {
                Log::info('AI_JOB_FINISHED', $context);
            } else {
                Log::warning('AI_JOB_FINISHED_WITH_FAILURE', $context);
            }
        } catch (Throwable $e) {
            Log::error('AI_JOB_EXCEPTION', [
                'conversation_id' => $this->conversationId,
                'attempt' => $this->attempts(),
                'exception' => get_class($e),
                'message' => $e->getMessage(),
                'code' => $e->getCode(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
            ]);

            throw $e;
        } finally {
            $lock->release();
        }
    }

    public function failed(?Throwable $exception): void
    {
        Log::critical('AI_JOB_FAILED_PERMANENTLY', [
            'conversation_id' => $this->conversationId,
            'exception' => $exception ? get_class($exception) : null,
            'message' => $exception?->getMessage(),
            'code' => $exception?->getCode(),
            'file' => $exception?->getFile(),
            'line' => $exception?->getLine(),
        ]);
    }
}
