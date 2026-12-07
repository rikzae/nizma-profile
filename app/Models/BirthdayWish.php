<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BirthdayWish extends Model
{
    protected $fillable = [
        'sender_name',
        'message',
        'cycle_year',
        'expires_at',
    ];

    protected function casts(): array
    {
        return [
            'cycle_year' => 'integer',
            'expires_at' => 'datetime',
        ];
    }
}
