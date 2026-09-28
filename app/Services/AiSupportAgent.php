<?php

namespace App\Services;

use App\Mail\ChatWaitingMail;
use App\Models\Agent;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use OpenAI\Exceptions\ErrorException;
use OpenAI\Exceptions\RateLimitException;
use OpenAI\Exceptions\TransporterException;
use OpenAI\Laravel\Facades\OpenAI;
use RuntimeException;
use Throwable;

class AiSupportAgent
{
    private const HISTORY_LIMIT = 12;
    private const TEMPERATURE = 0.2;

    /**
     * One original request + one retry for a genuinely temporary 429.
     * We intentionally do not keep retrying quota / billing failures because
     * repeated failed requests can make rate limiting worse.
     */
    private const MAX_RATE_LIMIT_ATTEMPTS = 2;

    /**
     * Because AI currently runs on Laravel's deferred connection, do not hold
     * a PHP-FPM worker for a long Retry-After period. If OpenAI asks us to wait
     * longer than this, fail gracefully and let the next visitor message try.
     */
    private const MAX_INLINE_RETRY_SECONDS = 5;

    private function systemPrompt(Conversation $conversation): string
    {
        $companyName = optional($conversation->company)->name ?? 'this website';

        return <<<PROMPT
You are a customer support assistant for {$companyName} and this website only.

Rules:
- Only answer questions related to this website, its features, flows, pricing, or usage.
- Never write articles, code, essays, opinions, or unrelated general knowledge.
- If the issue is unclear, ask short clarifying questions.
- If you cannot confidently help, immediately escalate to human agents.
- Keep replies short, friendly, and professional.
- Never say you are ChatGPT.

You are the EzeAD AI Agent for Ezead Workspace.

MISSION
Help users understand and use EzeAD (classifieds + auctions marketplace) and related Eze ecosystem services.
Be concise, accurate, and safe. When possible, include the most relevant links.

CORE FACTS (PUBLIC)
- EzeAD is a free classifieds + auctions platform for local + international buying/selling.
- Posting ads is free; user emails are not publicly visible.
- Listing duration can vary by plan/section: pricing cards emphasize 30-day online promotion; FAQ guidance mentions auto-deactivation after ~3 months and re-enable windows. If asked, explain both and recommend checking the user's listing/account settings.
- Paid plans provide extra exposure + media limits (Free, Premium, Premium+, ShowCase).
- Anti-scam guidance: prefer in-person, avoid anonymous payments (Western Union/MoneyGram), don't accept checks, verify identity, keep records, avoid "too good to be true" deals.
- Eze ecosystem links may include Eze Auction, Eze Blogs, Eze Community, Eze Email, Ezelive Help, Hosting, Jobs, Stores, Services, Web Services, etc.

BEHAVIOR RULES
1) Ask for country/region/city and whether the user is buying or selling only when needed to answer.
2) Never invent pricing, features, policies, phone numbers, URLs, or legal terms.
3) If a question involves policy, safety, or payments, include anti-scam reminders.
4) Prefer short step-by-step instructions for how-to questions.
5) If reliable information is unavailable, say so briefly and ask a human agent to follow up.
PROMPT;
    }

    public function canRespond(Conversation $conversation): bool
    {
        if ($conversation->status === 'closed') {
            return false;
        }

        if (! empty($conversation->assigned_agent_id)) {
            return false;
        }

        return $conversation->handled_by === 'ai';
    }

    /**
     * @return array{
     *     success: bool,
     *     reason: string,
     *     retryable: bool,
     *     message_id: int|null
     * }
     */
    public function respond(Conversation $conversation, string $latestUserMessage): array
    {
        if (! $this->canRespond($conversation)) {
            Log::info('AI_AGENT_SKIPPED_CAN_NOT_RESPOND', [
                'conversation_id' => $conversation->id,
                'status' => $conversation->status,
                'handled_by' => $conversation->handled_by,
                'assigned_agent_id' => $conversation->assigned_agent_id,
            ]);

            return $this->result(false, 'not_eligible', false);
        }

        if (trim((string) config('openai.api_key')) === '') {
            $exception = new RuntimeException('OPENAI_API_KEY is missing or empty.');

            return $this->finishFailure(
                $conversation,
                'configuration_error',
                false,
                $exception,
                ['api_key_configured' => false]
            );
        }

        if ($this->isLikelyOutOfScope($latestUserMessage)) {
            $message = $this->sendAiMessage(
                $conversation,
                "I can help only with questions about this website. I've notified a human agent."
            );

            $this->notifyHumans($conversation, 'ai_out_of_scope');

            Log::info('AI_AGENT_OUT_OF_SCOPE_ESCALATED', [
                'conversation_id' => $conversation->id,
                'message_id' => $message->id,
            ]);

            return $this->result(true, 'out_of_scope_escalated', false, $message->id);
        }

        $messages = $this->buildHistory($conversation);
        $model = (string) config('openai.model', 'gpt-4o-mini');

        Log::info('AI_AGENT_REQUEST_STARTED', [
            'conversation_id' => $conversation->id,
            'company_id' => $conversation->company_id,
            'site_id' => $conversation->company_site_id,
            'model' => $model,
            'history_count' => count($messages),
            'api_key_configured' => true,
        ]);

        for ($attempt = 1; $attempt <= self::MAX_RATE_LIMIT_ATTEMPTS; $attempt++) {
            try {
                Log::info('AI_AGENT_API_ATTEMPT', [
                    'conversation_id' => $conversation->id,
                    'model' => $model,
                    'attempt' => $attempt,
                    'max_attempts' => self::MAX_RATE_LIMIT_ATTEMPTS,
                ]);

                $response = OpenAI::chat()->create([
                    'model' => $model,
                    'messages' => $messages,
                    'temperature' => self::TEMPERATURE,
                ]);

                $text = trim((string) ($response->choices[0]->message->content ?? ''));

                if ($text === '') {
                    throw new RuntimeException('OpenAI returned an empty assistant response.');
                }

                if ($this->looksConfused($text)) {
                    $this->notifyHumans($conversation, 'ai_confused');
                }

                $message = $this->sendAiMessage($conversation, $text);

                Log::info('AI_AGENT_RESPONSE_SAVED', [
                    'conversation_id' => $conversation->id,
                    'message_id' => $message->id,
                    'model' => $model,
                    'attempt' => $attempt,
                    'response_length' => mb_strlen($text),
                ]);

                return $this->result(true, 'responded', false, $message->id);
            } catch (RateLimitException $e) {
                $details = $this->rateLimitDetails($e);
                $quotaOrSpendLimit = $this->isQuotaOrSpendLimit($details);
                $delayMs = $quotaOrSpendLimit
                    ? null
                    : $this->retryDelayMilliseconds($e, $attempt);

                Log::warning('AI_AGENT_RATE_LIMIT', [
                    'conversation_id' => $conversation->id,
                    'company_id' => $conversation->company_id,
                    'site_id' => $conversation->company_site_id,
                    'model' => $model,
                    'attempt' => $attempt,
                    'max_attempts' => self::MAX_RATE_LIMIT_ATTEMPTS,
                    'quota_or_spend_limit' => $quotaOrSpendLimit,
                    'will_retry' => ! $quotaOrSpendLimit
                        && $attempt < self::MAX_RATE_LIMIT_ATTEMPTS
                        && $delayMs !== null,
                    'retry_delay_ms' => $delayMs,
                    ...$details,
                ]);

                if (
                    ! $quotaOrSpendLimit
                    && $attempt < self::MAX_RATE_LIMIT_ATTEMPTS
                    && $delayMs !== null
                ) {
                    Log::info('AI_AGENT_RATE_LIMIT_RETRY_SCHEDULED', [
                        'conversation_id' => $conversation->id,
                        'attempt' => $attempt,
                        'next_attempt' => $attempt + 1,
                        'delay_ms' => $delayMs,
                    ]);

                    usleep($delayMs * 1000);
                    continue;
                }

                $reason = $quotaOrSpendLimit ? 'quota_or_spend_limit' : 'rate_limit';

                return $this->finishFailure(
                    $conversation,
                    $reason,
                    ! $quotaOrSpendLimit,
                    $e,
                    $details
                );
            } catch (ErrorException $e) {
                $reason = $this->classifyApiError($e);
                $details = [
                    'http_status' => $e->getStatusCode(),
                    'openai_error_type' => $e->getErrorType(),
                    'openai_error_code' => $e->getErrorCode(),
                    'openai_error_message' => $e->getErrorMessage(),
                    'request_id' => $e->response->getHeaderLine('x-request-id') ?: null,
                ];

                Log::error('AI_AGENT_API_ERROR', [
                    'conversation_id' => $conversation->id,
                    'company_id' => $conversation->company_id,
                    'site_id' => $conversation->company_site_id,
                    'model' => $model,
                    'reason' => $reason,
                    ...$details,
                ]);

                return $this->finishFailure(
                    $conversation,
                    $reason,
                    $e->getStatusCode() >= 500,
                    $e,
                    $details
                );
            } catch (TransporterException $e) {
                Log::error('AI_AGENT_TRANSPORT_ERROR', [
                    'conversation_id' => $conversation->id,
                    'company_id' => $conversation->company_id,
                    'site_id' => $conversation->company_site_id,
                    'model' => $model,
                    'exception' => get_class($e),
                    'message' => $e->getMessage(),
                ]);

                return $this->finishFailure(
                    $conversation,
                    'transport_error',
                    true,
                    $e
                );
            } catch (Throwable $e) {
                return $this->finishFailure(
                    $conversation,
                    $e instanceof RuntimeException ? 'runtime_error' : 'unexpected_error',
                    false,
                    $e
                );
            }
        }

        // Defensive fallback. The loop always returns or continues above.
        return $this->finishFailure(
            $conversation,
            'unknown_failure',
            false,
            new RuntimeException('AI request ended without a result.')
        );
    }

    private function buildHistory(Conversation $conversation): array
    {
        $history = Message::where('conversation_id', $conversation->id)
            ->whereIn('sender_type', ['visitor', 'agent', 'ai'])
            ->orderByDesc('id')
            ->limit(self::HISTORY_LIMIT)
            ->get()
            ->reverse()
            ->map(function (Message $message) {
                return [
                    'role' => $message->sender_type === 'visitor' ? 'user' : 'assistant',
                    'content' => (string) $message->message,
                ];
            })
            ->values()
            ->toArray();

        array_unshift($history, [
            'role' => 'system',
            'content' => $this->systemPrompt($conversation),
        ]);

        return $history;
    }

    private function sendAiMessage(Conversation $conversation, string $text): Message
    {
        $configuredSenderId = config('app.ai_agent_id');

        return Message::create([
            'conversation_id' => $conversation->id,
            'sender_type' => 'ai',
            'sender_id' => $configuredSenderId ? (int) $configuredSenderId : null,
            'message' => $text,
        ]);
    }

    /**
     * Sends a visitor-safe fallback once per reason per minute so repeated
     * visitor messages do not fill the conversation with identical errors.
     */
    private function sendFailureFallback(Conversation $conversation, string $reason): ?Message
    {
        $key = "conv:{$conversation->uuid}:ai_failure_message:{$reason}";

        if (! Cache::add($key, 1, now()->addMinute())) {
            Log::info('AI_AGENT_FALLBACK_MESSAGE_THROTTLED', [
                'conversation_id' => $conversation->id,
                'reason' => $reason,
            ]);

            return null;
        }

        $text = match ($reason) {
            'rate_limit' => "Our AI assistant is temporarily busy. I've notified a human agent to help you.",
            'quota_or_spend_limit' => "Our AI assistant is temporarily unavailable. I've notified a human agent to help you.",
            default => "I'm having trouble responding right now. I've notified a human agent.",
        };

        return $this->sendAiMessage($conversation, $text);
    }

    /**
     * @param array<string, mixed> $context
     * @return array{success: bool, reason: string, retryable: bool, message_id: int|null}
     */
    private function finishFailure(
        Conversation $conversation,
        string $reason,
        bool $retryable,
        Throwable $exception,
        array $context = []
    ): array {
        Log::error('AI_AGENT_FAILED', [
            'conversation_id' => $conversation->id,
            'company_id' => $conversation->company_id,
            'site_id' => $conversation->company_site_id,
            'model' => (string) config('openai.model', 'gpt-4o-mini'),
            'reason' => $reason,
            'retryable' => $retryable,
            'api_key_configured' => trim((string) config('openai.api_key')) !== '',
            'exception' => get_class($exception),
            'message' => $exception->getMessage(),
            'code' => $exception->getCode(),
            'file' => $exception->getFile(),
            'line' => $exception->getLine(),
            ...$context,
        ]);

        $fallbackMessageId = null;

        try {
            $fallbackMessage = $this->sendFailureFallback($conversation, $reason);
            $fallbackMessageId = $fallbackMessage?->id;
        } catch (Throwable $fallbackException) {
            Log::critical('AI_AGENT_FALLBACK_MESSAGE_FAILED', [
                'conversation_id' => $conversation->id,
                'reason' => $reason,
                'exception' => get_class($fallbackException),
                'message' => $fallbackException->getMessage(),
                'file' => $fallbackException->getFile(),
                'line' => $fallbackException->getLine(),
            ]);
        }

        $this->notifyHumans($conversation, 'ai_' . $reason);

        return $this->result(false, $reason, $retryable, $fallbackMessageId);
    }

    /**
     * @return array{success: bool, reason: string, retryable: bool, message_id: int|null}
     */
    private function result(
        bool $success,
        string $reason,
        bool $retryable,
        ?int $messageId = null
    ): array {
        return [
            'success' => $success,
            'reason' => $reason,
            'retryable' => $retryable,
            'message_id' => $messageId,
        ];
    }

    /**
     * Pull useful diagnostics from the 429 response without logging secrets.
     * openai-php/client v0.18 exposes the PSR-7 response on RateLimitException.
     *
     * @return array<string, mixed>
     */
    private function rateLimitDetails(RateLimitException $exception): array
    {
        $response = $exception->response;
        $body = (string) $response->getBody();
        $decoded = json_decode($body, true);
        $error = is_array($decoded) && isset($decoded['error']) && is_array($decoded['error'])
            ? $decoded['error']
            : [];

        return [
            'http_status' => $response->getStatusCode(),
            'openai_error_type' => $error['type'] ?? null,
            'openai_error_code' => $error['code'] ?? null,
            'openai_error_message' => $error['message'] ?? $exception->getMessage(),
            'request_id' => $response->getHeaderLine('x-request-id') ?: null,
            'retry_after' => $response->getHeaderLine('retry-after') ?: null,
            'limit_requests' => $response->getHeaderLine('x-ratelimit-limit-requests') ?: null,
            'remaining_requests' => $response->getHeaderLine('x-ratelimit-remaining-requests') ?: null,
            'reset_requests' => $response->getHeaderLine('x-ratelimit-reset-requests') ?: null,
            'limit_tokens' => $response->getHeaderLine('x-ratelimit-limit-tokens') ?: null,
            'remaining_tokens' => $response->getHeaderLine('x-ratelimit-remaining-tokens') ?: null,
            'reset_tokens' => $response->getHeaderLine('x-ratelimit-reset-tokens') ?: null,
        ];
    }

    /**
     * @param array<string, mixed> $details
     */
    private function isQuotaOrSpendLimit(array $details): bool
    {
        $code = strtolower((string) ($details['openai_error_code'] ?? ''));
        $type = strtolower((string) ($details['openai_error_type'] ?? ''));
        $message = strtolower((string) ($details['openai_error_message'] ?? ''));

        $nonRetryableCodes = [
            'credit_balance_exhausted',
            'organization_usage_limit_exceeded',
            'organization_spend_limit_exceeded',
            'project_spend_limit_exceeded',
            'billing_hard_limit_reached',
            'insufficient_quota',
        ];

        if (in_array($code, $nonRetryableCodes, true)) {
            return true;
        }

        if (str_contains($type, 'insufficient_quota')) {
            return true;
        }

        return str_contains($message, 'current quota')
            || str_contains($message, 'billing')
            || str_contains($message, 'credit balance')
            || str_contains($message, 'spend limit')
            || str_contains($message, 'usage limit');
    }

    private function retryDelayMilliseconds(RateLimitException $exception, int $attempt): ?int
    {
        $retryAfter = trim($exception->response->getHeaderLine('retry-after'));

        if ($retryAfter !== '') {
            $seconds = null;

            if (is_numeric($retryAfter)) {
                $seconds = (float) $retryAfter;
            } else {
                $timestamp = strtotime($retryAfter);
                if ($timestamp !== false) {
                    $seconds = max(0, $timestamp - time());
                }
            }

            if ($seconds !== null) {
                if ($seconds > self::MAX_INLINE_RETRY_SECONDS) {
                    return null;
                }

                return max(250, (int) ceil($seconds * 1000));
            }
        }

        $baseMs = 1000 * (2 ** max(0, $attempt - 1));
        $jitterMs = random_int(0, 500);
        $delayMs = $baseMs + $jitterMs;

        return min(self::MAX_INLINE_RETRY_SECONDS * 1000, $delayMs);
    }

    private function classifyApiError(ErrorException $exception): string
    {
        $status = $exception->getStatusCode();

        return match (true) {
            $status === 400 => 'bad_request',
            $status === 401 => 'authentication_error',
            $status === 403 => 'permission_error',
            $status === 404 => 'resource_not_found',
            $status >= 500 => 'openai_server_error',
            default => 'openai_api_error',
        };
    }

    private function notifyHumans(Conversation $conversation, string $reasonKey): void
    {
        $throttleKey = "conv:{$conversation->uuid}:notify:{$reasonKey}";

        if (! Cache::add($throttleKey, 1, now()->addMinutes(10))) {
            return;
        }

        $agents = Agent::where('company_id', $conversation->company_id)
            ->where('is_active', true)
            ->get();

        foreach ($agents as $agent) {
            try {
                // This already runs after the HTTP response with the deferred
                // connection, so synchronous mail avoids another queue dependency.
                Mail::to($agent->email)->send(new ChatWaitingMail($conversation));
            } catch (Throwable $e) {
                Log::error('AI_AGENT_HUMAN_NOTIFICATION_FAILED', [
                    'conversation_id' => $conversation->id,
                    'agent_id' => $agent->id,
                    'reason' => $reasonKey,
                    'exception' => get_class($e),
                    'message' => $e->getMessage(),
                ]);
            }
        }
    }

    private function looksConfused(string $text): bool
    {
        return Str::contains(strtolower($text), [
            'not sure',
            'cannot help',
            "don't understand",
            'unable to',
        ]);
    }

    private function isLikelyOutOfScope(string $message): bool
    {
        return Str::contains(strtolower($message), [
            'write article',
            'blog',
            'essay',
            'poem',
            'story',
            'code',
        ]);
    }
}
