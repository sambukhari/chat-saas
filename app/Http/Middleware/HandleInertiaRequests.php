<?php

namespace App\Http\Middleware;

use App\Models\CompanySite;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function share(Request $request): array
    {
        // Resolve the guard for this portal, even if another portal is logged in.
        $role = $request->segment(1);
        $user = in_array($role, ['admin', 'company', 'agent'], true)
            ? Auth::guard($role)->user()
            : null;

        return [
            ...parent::share($request),
            'auth' => fn () => $user ? [
                'role' => $role,
                'user' => $user->only('id', 'name', 'email'),
                'companyName' => match ($role) {
                    'admin' => 'Platform management',
                    'company' => $user->name,
                    'agent' => $user->company->name,
                },
                'companyId' => $role === 'agent' ? $user->company_id : ($role === 'company' ? $user->id : null),
            ] : null,
            'agentSites' => function () use ($role, $user) {
                if ($role !== 'agent' || ! $user) {
                    return [];
                }

                $unread = Message::query()
                    ->join('conversations', 'messages.conversation_id', '=', 'conversations.id')
                    ->where('conversations.company_id', $user->company_id)
                    ->where('messages.sender_type', 'visitor')
                    ->where('messages.is_read', false)
                    ->selectRaw('conversations.company_site_id, COUNT(*) as total')
                    ->groupBy('conversations.company_site_id')
                    ->pluck('total', 'company_site_id');

                return CompanySite::where('company_id', $user->company_id)
                    ->get(['id', 'domain'])
                    ->map(fn ($site) => [
                        'id' => $site->id,
                        'domain' => $site->domain,
                        'unread_count' => (int) ($unread[$site->id] ?? 0),
                    ]);
            },
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ];
    }
}
