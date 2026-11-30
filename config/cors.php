<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_origins' => [env('SANCTUM_STATEFUL_DOMAINS', 'localhost:5180')],
    'supports_credentials' => true,
];
