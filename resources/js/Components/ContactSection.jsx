import { useForm, usePage } from '@inertiajs/react';

function InstagramIcon({ className = 'w-8 h-8' }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <defs>
                <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F58529" />
                    <stop offset="35%" stopColor="#DD2A7B" />
                    <stop offset="70%" stopColor="#8134AF" />
                    <stop offset="100%" stopColor="#515BD4" />
                </linearGradient>
            </defs>
            <rect x="2" y="2" width="20" height="20" rx="5.5" fill="none" stroke="url(#ig-grad)" strokeWidth="2.2" />
            <circle cx="12" cy="12" r="4.2" fill="none" stroke="url(#ig-grad)" strokeWidth="2.2" />
            <circle cx="17.5" cy="6.5" r="1.2" fill="url(#ig-grad)" />
        </svg>
    );
}

function TikTokIcon({ className = 'w-7 h-7' }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
                fill="#000000"
            />
            <path
                d="M15.54 3h-.6v.1a4.28 4.28 0 0 0 1.66 2.72c1.1 1.17 2.6 1.48 3.24 1.48v-.6c-.75-.08-2.2-.46-3.24-1.56A4.2 4.2 0 0 1 15.54 3z"
                fill="#FE2C55"
            />
            <path
                d="M12.45 3v12.4a2.59 2.59 0 0 1-2.59 2.5c-.55 0-1.06-.17-1.48-.47.48.55 1.18.9 1.98.9a2.59 2.59 0 0 0 2.59-2.5V3h-.5z"
                fill="#25F4EE"
            />
        </svg>
    );
}

export default function ContactSection({ contactInfo }) {
    const { flash } = usePage().props;
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        email: '',
        message: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/contact', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <section
            id="contact"
            className="min-h-[100svh] w-full flex flex-col justify-between"
            style={{
                background: 'linear-gradient(180deg, #F5EFE6 0%, #F3B8F2 100%)',
            }}
        >
            <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 md:px-16 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
                <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                    <h2 className="text-3xl sm:text-5xl font-bold text-[#1E1B18]">Hubungi Saya</h2>

                    <div className="text-sm sm:text-base text-[#2E2A26] leading-relaxed space-y-2 max-w-md">
                        <p>
                            Jika anda memerlukan bantuan atau hanya ingin sekedar berkenalan, bisa menghubungi beberapa
                            kontak media sosial saya berikut.
                        </p>
                        <p>
                            Atau jika anda tertarik bergabung dengan sanggar{' '}
                            <strong className="font-semibold">Dewa Motekar Pro</strong>, bisa menghubungi beberapa
                            kontak terkait.
                        </p>
                        <p>Terimakasih..</p>
                    </div>

                    {/* Ikon Media Sosial (ubah link di app/Http/Controllers/ProfileController.php) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                        <div>
                            <h3 className="font-semibold text-sm text-[#1E1B18] mb-3">Media sosial</h3>
                            <div className="flex items-center gap-5">
                                <a
                                    href={contactInfo.personal_instagram}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram Pribadi"
                                    title="Instagram"
                                    className="hover:scale-110 active:scale-95 transition"
                                >
                                    <InstagramIcon className="w-9 h-9" />
                                </a>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold text-sm text-[#1E1B18] mb-3">
                                Media sosial (Dewa Motekar Pro)
                            </h3>
                            <div className="flex items-center gap-5">
                                <a
                                    href={contactInfo.sanggar_instagram}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram Dewa Motekar Pro"
                                    title="Instagram Dewa Motekar Pro"
                                    className="hover:scale-110 active:scale-95 transition"
                                >
                                    <InstagramIcon className="w-9 h-9" />
                                </a>
                                <a
                                    href={contactInfo.sanggar_tiktok}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="TikTok Dewa Motekar Pro"
                                    title="TikTok Dewa Motekar Pro"
                                    className="flex flex-col items-center hover:scale-110 active:scale-95 transition"
                                >
                                    <TikTokIcon className="w-7 h-7" />
                                    <span className="text-[10px] font-bold leading-none mt-0.5 text-[#1E1B18]">
                                        TikTok
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="pt-1">
                        <h3 className="font-semibold text-sm text-[#1E1B18]">Email Developer</h3>
                        <a
                            href={`mailto:${contactInfo.developer_email}`}
                            className="text-sm text-[#2E2A26] hover:underline"
                        >
                            {contactInfo.developer_email}
                        </a>
                    </div>
                </div>

                <div className="lg:col-span-6">
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-3xl bg-[#EE9AEF]/75 backdrop-blur-sm p-5 sm:p-8 shadow-lg space-y-4"
                    >
                        <div>
                            <label className="block text-xs font-medium text-[#1E1B18] mb-1">Nama</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full rounded-xl border border-black/25 bg-white/45 px-4 py-2.5 text-sm focus:outline-none focus:bg-white/85"
                            />
                            {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-[#1E1B18] mb-1">Alamat email anda</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full rounded-xl border border-black/25 bg-white/45 px-4 py-2.5 text-sm focus:outline-none focus:bg-white/85"
                            />
                            {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-[#1E1B18] mb-1">
                                Tinggalkan pesan...
                            </label>
                            <textarea
                                rows={4}
                                value={data.message}
                                onChange={(e) => setData('message', e.target.value)}
                                className="w-full rounded-xl border border-black/25 bg-white/45 px-4 py-2.5 text-sm focus:outline-none focus:bg-white/85"
                            />
                            {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-xl bg-black hover:bg-neutral-800 active:scale-[0.99] text-white font-medium py-3 text-sm transition cursor-pointer disabled:opacity-50"
                        >
                            {processing ? 'Mengirim...' : 'Kirim'}
                        </button>

                        {flash?.contact_success && (
                            <p className="text-xs text-emerald-900 bg-emerald-200/80 rounded-lg px-3 py-2 text-center">
                                {flash.contact_success}
                            </p>
                        )}

                        <p className="text-[11px] text-center text-[#1E1B18]/80 bg-white/30 rounded-xl px-3 py-2">
                            Jika tertarik untuk memiliki website serupa tentang anda, bisa langsung menghubungi email
                            developer yang tercantum.
                        </p>
                    </form>
                </div>
            </div>

            <footer className="w-full bg-white py-3 px-4 text-center text-xs text-[#1E1B18]">
                © 2026 M Rikza Wangsa Wijaya. All Rights Reserved.
            </footer>
        </section>
    );
}
