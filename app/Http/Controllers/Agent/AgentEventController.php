<?php

namespace App\Http\Controllers\Agent;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class AgentEventController extends Controller
{
    public function events(Request $request)
    {
        $agent = Auth::guard('agent')->user();
        $companyId = (int) $agent->company_id;
        $lastId = (int) $request->query('last_id', 0);

        return response()->stream(function () use ($companyId, $lastId) {
            $start = time();
            $timeout = 25;
            $sleep = 2;

            while (time() - $start < $timeout) {
                $latest = (int) Cache::get("company:{$companyId}:last_event_id", 0);

                if ($latest > $lastId) {
                    $payload = [
                        'ok' => true,
                        'message_id' => $latest,
                    ];

                    $message = Message::with('conversation:id,company_id,company_site_id')
                        ->find($latest);

                    if (
                        $message &&
                        $message->conversation &&
                        (int) $message->conversation->company_id === $companyId
                    ) {
                        $payload['conversation_id'] = (int) $message->conversation_id;
                        $payload['site_id'] = (int) $message->conversation->company_site_id;
                        $payload['sender_type'] = (string) $message->sender_type;
                    } else {
                        Log::warning('AGENT_SSE_EVENT_MESSAGE_MISSING', [
                            'company_id' => $companyId,
                            'message_id' => $latest,
                            'last_id' => $lastId,
                        ]);
                    }

                    echo "id: {$latest}\n";
                    echo "event: company_message\n";
                    echo 'data: ' . json_encode(
                        $payload,
                        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
                    ) . "\n\n";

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
}
