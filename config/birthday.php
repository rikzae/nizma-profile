<?php

return [
    'name' => env('BIRTHDAY_NAME', 'Nizma Putri Wangsa Wijaya'),
    'month' => (int) env('BIRTHDAY_MONTH', 12),
    'day' => (int) env('BIRTHDAY_DAY', 12),
    'timezone' => env('BIRTHDAY_TIMEZONE', 'Asia/Jakarta'),
    'greeting_days' => (int) env('BIRTHDAY_GREETING_DAYS', 7),
];
