# Website Profile & Birthday Countdown — Nizma Putri Wangsa Wijaya (Laravel 12 + React)

Implementasi desain PDF **Nizma Putri Wangsa Wijaya** menggunakan **Laravel 12 + Inertia.js + React + Tailwind CSS v4**.

## Fitur Utama
1. **Home, The Birthday, Gallery, Contact Me** dalam satu halaman responsif dengan menu navigasi melayang (*floating nav*).
2. **Countdown Ulang Tahun Otomatis (Siklus 1 Tahun)**:
   - Menghitung mundur menuju tanggal ulang tahun berikutnya sesuai `BIRTHDAY_MONTH` dan `BIRTHDAY_DAY` di `.env`.
3. **Kartu Ucapan Selama Seminggu (Auto-Reset)**:
   - Tepat saat countdown mencapai `00:00:00`, tampilan otomatis berubah menjadi tombol **"Berikan Ucapan"** selama **7 hari** (`BIRTHDAY_GREETING_DAYS=7`).
   - Pengunjung dapat mengirim nama & ucapan melalui modal **"Kartu Ucapan Selama Seminggu"** yang juga menampilkan sisa waktu tenggat 1 minggu.
   - Setelah 1 minggu berakhir, ucapan pada siklus tersebut otomatis dibersihkan (`BirthdayCycleService::pruneExpired` + command `birthday:prune-expired`), modal tertutup, dan countdown otomatis ter-refresh menghitung ulang ke ulang tahun tahun berikutnya.

## Cara Instalasi
1. Buat project Laravel 12 baru:
   ```bash
   composer create-project laravel/laravel nizma-profile
   cd nizma-profile
   composer require inertiajs/inertia-laravel
   ```
2. Salin seluruh isi folder arsip ini ke dalam root project `nizma-profile/` (timpa file yang sama jika diminta).
3. Salin `.env.example` menjadi `.env`, atur tanggal ulang tahun:
   ```env
   BIRTHDAY_MONTH=12
   BIRTHDAY_DAY=12
   BIRTHDAY_TIMEZONE="Asia/Jakarta"
   BIRTHDAY_GREETING_DAYS=7
   ```
4. Pastikan `HandleInertiaRequests` middleware aktif di `bootstrap/app.php` (membagikan `flash.contact_success`), lalu jalankan:
   ```bash
   php artisan key:generate
   php artisan migrate
   npm install
   npm run build
   ```
5. Letakkan foto pribadi pada folder `public/images/`:
   - `public/images/hero-sunset.jpg`
   - `public/images/family-vignette.png`
   - `public/images/collage-1.jpg`, `collage-2.jpg`, `collage-3.jpg`
   - `public/images/gallery-hero.jpg`
   - `public/images/gallery/photo-1.jpg` s/d `photo-10.jpg`
6. Jalankan server lokal & scheduler:
   ```bash
   php artisan serve
   php artisan schedule:work
   ```
