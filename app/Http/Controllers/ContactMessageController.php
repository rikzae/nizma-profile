<?php

namespace App\Http\Controllers;

use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactMessageController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:150'],
            'message' => ['required', 'string', 'max:2000'],
        ], [
            'name.required' => 'Nama wajib diisi.',
            'email.required' => 'Alamat email wajib diisi.',
            'email.email' => 'Format alamat email tidak valid.',
            'message.required' => 'Pesan wajib diisi.',
        ]);

        $contact = ContactMessage::create($validated);

        try {
            Mail::to('mrikza17@gmail.com')->send(new ContactMessageReceived($contact));
        } catch (\Throwable $e) {
            Log::warning('Gagal mengirim email kontak (periksa konfigurasi MAIL_* di .env): ' . $e->getMessage());
        }

        return back()->with('contact_success', 'Pesan Anda berhasil terkirim. Terima kasih!');
    }
}
