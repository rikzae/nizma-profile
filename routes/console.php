<?php

use Illuminate\Support\Facades\Schedule;

// Jalankan pembersihan otomatis setiap jam untuk memastikan ucapan kadaluarsa terhapus tepat waktu
Schedule::command('birthday:prune-expired')->hourly();
