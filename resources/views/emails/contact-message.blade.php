<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Pesan Baru</title>
</head>
<body style="font-family: sans-serif; color: #1E1B18; line-height: 1.6;">
    <h2>Pesan Baru dari Form Hubungi Saya</h2>
    <p><strong>Nama:</strong> {{ $contactMessage->name }}</p>
    <p><strong>Email Pengirim:</strong> {{ $contactMessage->email }}</p>
    <p><strong>Pesan:</strong></p>
    <blockquote style="border-left: 3px solid #EC4899; padding-left: 12px; margin-left: 0;">
        {{ $contactMessage->message }}
    </blockquote>
</body>
</html>
