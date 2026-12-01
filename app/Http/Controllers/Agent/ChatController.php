<?php

namespace App\Http\Controllers\Agent;

use App\Http\Controllers\Controller;
use App\Models\CompanySite;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ChatController extends Controller
{
    public function index(Request $request)
    {
        $agent = Auth::guard('agent')->user();
        $status = $request->get('status', 'open');
        $siteId = $request->get('site');

        $site = $siteId
            ? CompanySite::where('company_id', $agent->company_id)->find($siteId)
            : null;

        if ($siteId && ! $site) {
            abort(404);
        }

        $query = Conversation::where('company_id', $agent->company_id)
            ->where('status', $status);

        if ($siteId) {
            $query->where('company_site_id', $siteId);
        }

        $conversations = $query
            ->with(['messages', 'site:id,domain', 'agent:id,name'])
            ->withCount([
                'messages as unread_count' => function ($q) {
                    $q->where('sender_type', 'visitor')
                        ->where('is_read', false);
                },
            ])
            ->latest()
            ->get();

        $unreadQuery = Conversation::where('company_id', $agent->company_id)
            ->where('status', 'open');

        if ($siteId) {
            $unreadQuery->where('company_site_id', $siteId);
        }

        $totalUnread = $unreadQuery
            ->withCount([
                'messages as unread_count' => function ($q) {
                    $q->where('sender_type', 'visitor')
                        ->where('is_read', false);
                },
            ])
            ->get()
            ->sum('unread_count');

        return Inertia::render('Agent/Chats/Index', compact(
            'conversations',
            'status',
            'totalUnread',
            'siteId',
            'site'
        ));
    }

    public function leave(Conversation $conversation)
    {
        $agent = Auth::guard('agent')->user();
        $this->ensureSameCompany($conversation, $agent->company_id);

        if ((int) $conversation->assigned_agent_id === (int) $agent->id) {
            $conversation->update([
                'assigned_agent_id' => null,
            ]);
        }

        return response()->json(['success' => true]);
    }

    public function fetchNew(Conversation $conversation)
    {
        $agent = Auth::guard('agent')->user();
        $this->ensureSameCompany($conversation, $agent->company_id);

        $afterId = (int) request('after_id', 0);

        $messages = $conversation->messages()
            ->where('id', '>', $afterId)
            ->orderBy('id')
            ->get();

        $visitorMessageIds = $messages
            ->where('sender_type', 'visitor')
            ->where('is_read', false)
            ->pluck('id');

        if ($visitorMessageIds->isNotEmpty()) {
            Message::whereIn('id', $visitorMessageIds)
                ->update(['is_read' => true]);
        }

        return response()->json([
            'messages' => $messages->map(fn (Message $message) => $this->mapMessage($message))->values(),
        ]);
    }

    public function show(Conversation $conversation)
    {
        $agent = Auth::guard('agent')->user();
        $this->ensureSameCompany($conversation, $agent->company_id);

        $conversation->messages()
            ->where('sender_type', 'visitor')
            ->where('is_read', false)
            ->update(['is_read' => true]);

        $conversation->load([
            'messages' => fn ($query) => $query->orderBy('id'),
            'site:id,domain',
            'agent:id,name',
        ]);

        return Inertia::render('Agent/Chats/Show', compact('conversation'));
    }

    public function join(Request $request, Conversation $conversation)
    {
        $agent = Auth::guard('agent')->user();
        $this->ensureSameCompany($conversation, $agent->company_id);

        if (
            ! empty($conversation->assigned_agent_id) &&
            (int) $conversation->assigned_agent_id !== (int) $agent->id
        ) {
            return response()->json([
                'success' => false,
                'error' => 'This chat is already assigned to another agent.',
            ], 409);
        }

        $conversation->update([
            'assigned_agent_id' => $agent->id,
            'handled_by' => 'human',
            'assigned_at' => now(),
            'assigned_user_id' => null,
            'ai_started_at' => null,
        ]);

        $systemMessage = Message::create([
            'conversation_id' => $conversation->id,
            'sender_type' => 'system',
            'sender_id' => null,
            'message' => 'A human support agent joined the chat.',
        ]);

        if ($request->expectsJson()) {
            return response()->json([
                'success' => true,
                'message' => $this->mapMessage($systemMessage),
            ]);
        }

        return back();
    }

    public function reply(Request $request, Conversation $conversation)
    {
        $agent = Auth::guard('agent')->user();
        $this->ensureSameCompany($conversation, $agent->company_id);

        $validated = $request->validate([
            'message' => 'required|string|max:3000',
        ]);

        if ((int) $conversation->assigned_agent_id !== (int) $agent->id) {
            return response()->json(['error' => 'Join first'], 403);
        }

        $message = Message::create([
            'conversation_id' => $conversation->id,
            'sender_type' => 'agent',
            'sender_id' => $agent->id,
            'message' => $validated['message'],
        ]);

        return response()->json([
            'success' => true,
            'message' => $this->mapMessage($message),
        ]);
    }

    public function close(Request $request, Conversation $conversation)
    {
        $agent = Auth::guard('agent')->user();
        $this->ensureSameCompany($conversation, $agent->company_id);

        $conversation->update(['status' => 'closed']);

        if ($request->expectsJson()) {
            return response()->json(['success' => true]);
        }

        return back();
    }

    private function ensureSameCompany(Conversation $conversation, int $companyId): void
    {
        if ((int) $conversation->company_id !== (int) $companyId) {
            abort(403);
        }
    }

    private function mapMessage(Message $message): array
    {
        return [
            'id' => (int) $message->id,
            'sender_type' => (string) $message->sender_type,
            'message' => (string) $message->message,
            'created_at' => optional($message->created_at)->toIso8601String(),
        ];
    }
}
