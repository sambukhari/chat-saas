<?php

return [

    /*
    |--------------------------------------------------------------------------
    | OpenAI API Key and Organization
    |--------------------------------------------------------------------------
    */

    'api_key' => env('OPENAI_API_KEY'),
    'organization' => env('OPENAI_ORGANIZATION'),
    'project' => env('OPENAI_PROJECT'),

    /*
    |--------------------------------------------------------------------------
    | OpenAI Base URL
    |--------------------------------------------------------------------------
    */

    'base_uri' => env('OPENAI_BASE_URL'),

    /*
    |--------------------------------------------------------------------------
    | AI Model
    |--------------------------------------------------------------------------
    */

    'model' => env('OPENAI_MODEL', 'gpt-4o-mini'),

    /*
    |--------------------------------------------------------------------------
    | Request Timeout
    |--------------------------------------------------------------------------
    */

    'request_timeout' => (int) env('OPENAI_REQUEST_TIMEOUT', 30),

    /*
    |--------------------------------------------------------------------------
    | AI Job Execution
    |--------------------------------------------------------------------------
    |
    | "deferred" runs the AI job in the current PHP process after the HTTP
    | response is sent. This avoids depending on a CLI queue worker. That is
    | useful here because the existing server log shows the CLI using PHP 8.1,
    | while this Laravel application requires PHP 8.2+.
    |
    | Once your CLI/Supervisor worker is definitely using PHP 8.2+, you may
    | switch AI_QUEUE_CONNECTION to "database" and run a normal queue worker.
    */

    'queue_connection' => env('AI_QUEUE_CONNECTION', 'deferred'),
    'queue' => env('AI_QUEUE', 'default'),
];
