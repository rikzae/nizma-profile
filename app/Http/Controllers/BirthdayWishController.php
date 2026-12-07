<?php

namespace App\Http\Controllers;

use App\Models\BirthdayWish;
use App\Services\BirthdayCycleService;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class BirthdayWishController extends Controller
{
    public function store(Request $request, BirthdayCycleService $birthdayService): RedirectResponse
    {
        $state = $birthdayService->getState();

        if (!($state['is_birthday_window'] ?? false)) {
            return back()->withErrors([
                'window' => 'Kartu ucapan hanya dibuka selama 1 minggu sejak hari ulang tahun.',
            ]);
        }

        $validated = $request->validate([
            'sender_name' => ['required', 'string', 'max:100'],
            'message' => ['required', 'string', 'max:500'],
        ], [
            'sender_name.required' => 'Nama pengirim wajib diisi.',
            'message.required' => 'Pesan ucapan wajib diisi.',
        ]);

        BirthdayWish::create([
            'sender_name' => $validated['sender_name'],
            'message' => $validated['message'],
            'cycle_year' => $state['active_cycle_year'],
            'expires_at' => Carbon::parse($state['window_ends_at_iso']),
        ]);

        return back()->with('success', 'Ucapan ulang tahun berhasil dikirim!');
    }
}
