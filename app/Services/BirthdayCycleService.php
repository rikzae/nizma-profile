<?php

namespace App\Services;

use App\Models\BirthdayWish;
use Carbon\Carbon;

class BirthdayCycleService
{
    /**
     * Menghitung status siklus ulang tahun saat ini:
     * - Jika sedang dalam rentang [tanggal ultah .. +7 hari]: mode kartu ucapan aktif.
     * - Jika di luar rentang tersebut: mode countdown menuju ulang tahun berikutnya,
     *   dan ucapan dari siklus yang sudah lewat tenggat otomatis dibersihkan.
     */
    public function getState(?Carbon $now = null): array
    {
        $tz = config('birthday.timezone', 'Asia/Jakarta');
        $month = (int) config('birthday.month', 12);
        $day = (int) config('birthday.day', 12);
        $windowDays = (int) config('birthday.greeting_days', 7);

        $now = ($now ?? Carbon::now($tz))->copy()->setTimezone($tz);

        $bdayThisYear = $this->makeBirthdayDate($now->year, $month, $day, $tz);
        $windowEndThisYear = $bdayThisYear->copy()->addDays($windowDays);

        $bdayLastYear = $this->makeBirthdayDate($now->year - 1, $month, $day, $tz);
        $windowEndLastYear = $bdayLastYear->copy()->addDays($windowDays);

        $isWindowActive = false;
        $activeCycleYear = null;
        $windowEndsAt = null;
        $nextBirthdayAt = null;

        if ($now->greaterThanOrEqualTo($bdayThisYear) && $now->lessThan($windowEndThisYear)) {
            $isWindowActive = true;
            $activeCycleYear = $bdayThisYear->year;
            $windowEndsAt = $windowEndThisYear;
            $nextBirthdayAt = $this->makeBirthdayDate($now->year + 1, $month, $day, $tz);
        } elseif ($now->greaterThanOrEqualTo($bdayLastYear) && $now->lessThan($windowEndLastYear)) {
            $isWindowActive = true;
            $activeCycleYear = $bdayLastYear->year;
            $windowEndsAt = $windowEndLastYear;
            $nextBirthdayAt = $bdayThisYear;
        } elseif ($now->lessThan($bdayThisYear)) {
            $nextBirthdayAt = $bdayThisYear;
        } else {
            $nextBirthdayAt = $this->makeBirthdayDate($now->year + 1, $month, $day, $tz);
        }

        // Bersihkan ucapan yang sudah melewati tenggat 1 minggu secara otomatis
        $this->pruneExpired($now);

        return [
            'name' => config('birthday.name'),
            'timezone' => $tz,
            'server_now_iso' => $now->toIso8601String(),
            'is_birthday_window' => $isWindowActive,
            'active_cycle_year' => $activeCycleYear,
            'window_ends_at_iso' => $windowEndsAt?->toIso8601String(),
            'next_birthday_at_iso' => $nextBirthdayAt->toIso8601String(),
            'greeting_days' => $windowDays,
        ];
    }

    public function getActiveWishes(array $state): array
    {
        if (!($state['is_birthday_window'] ?? false) || empty($state['active_cycle_year'])) {
            return [];
        }

        $tz = config('birthday.timezone', 'Asia/Jakarta');

        return BirthdayWish::query()
            ->where('cycle_year', $state['active_cycle_year'])
            ->where('expires_at', '>', Carbon::now($tz))
            ->latest('created_at')
            ->get()
            ->map(fn (BirthdayWish $wish) => [
                'id' => $wish->id,
                'sender_name' => $wish->sender_name,
                'message' => $wish->message,
                'formatted_date' => $wish->created_at
                    ->copy()
                    ->setTimezone($tz)
                    ->translatedFormat('d M Y | H:i'),
            ])
            ->all();
    }

    public function pruneExpired(?Carbon $now = null): int
    {
        $tz = config('birthday.timezone', 'Asia/Jakarta');
        $now = ($now ?? Carbon::now($tz))->copy()->setTimezone($tz);

        return BirthdayWish::query()
            ->where('expires_at', '<=', $now)
            ->delete();
    }

    private function makeBirthdayDate(int $year, int $month, int $day, string $tz): Carbon
    {
        $daysInMonth = Carbon::create($year, $month, 1, 0, 0, 0, $tz)->daysInMonth;
        $safeDay = min($day, $daysInMonth);

        return Carbon::create($year, $month, $safeDay, 0, 0, 0, $tz);
    }
}
