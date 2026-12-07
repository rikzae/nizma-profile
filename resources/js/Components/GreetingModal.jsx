import { useForm } from '@inertiajs/react';
import { User, X } from 'lucide-react';

export default function GreetingModal({ isOpen, onClose, wishes, windowCountdown }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        sender_name: '',
        message: '',
    });

    if (!isOpen) return null;

    const remainingText =
        windowCountdown.days > 0
            ? `${windowCountdown.days}h ${windowCountdown.hours}:${windowCountdown.minutes}:${windowCountdown.seconds}`
            : `${windowCountdown.hours}:${windowCountdown.minutes}:${windowCountdown.seconds}`;

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/wishes', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-3 sm:p-4">
            <div className="relative w-full max-w-3xl rounded-3xl sm:rounded-[2rem] bg-[#F5F3EE] border-2 border-[#1E1B18] shadow-2xl p-4 sm:p-8 flex flex-col max-h-[92svh]">
                {/* Header responsif untuk HP & Desktop */}
                <div className="flex flex-col gap-2 mb-3 sm:mb-4">
                    <div className="flex items-center justify-between gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Tutup Kartu Ucapan"
                            className="w-9 h-9 rounded-full border border-black/30 flex items-center justify-center hover:bg-black/10 cursor-pointer shrink-0"
                        >
                            <X className="w-4 h-4" />
                        </button>

                        <h3 className="hidden sm:block font-serif italic text-2xl md:text-3xl text-center text-[#1E1B18]">
                            Kartu Ucapan Selama Seminggu
                        </h3>

                        <span className="font-mono text-xs sm:text-sm tabular-nums text-[#1E1B18] bg-white px-3 py-1 rounded-full border border-black/15 shrink-0">
                            {remainingText}
                        </span>
                    </div>

                    <h3 className="sm:hidden font-serif italic text-xl text-center text-[#1E1B18]">
                        Kartu Ucapan Selama Seminggu
                    </h3>
                </div>

                {/* Daftar Ucapan */}
                <div className="flex-1 overflow-y-auto space-y-2.5 sm:space-y-3 pr-1 my-1 sm:my-2">
                    {wishes.length === 0 ? (
                        <div className="text-center py-10 text-sm text-[#57534E] font-serif italic">
                            Belum ada ucapan. Jadilah yang pertama memberikan ucapan ulang tahun!
                        </div>
                    ) : (
                        wishes.map((wish) => (
                            <div
                                key={wish.id}
                                className="rounded-2xl sm:rounded-3xl bg-[#F48FB1] border border-[#1E1B18] px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-start gap-2.5 sm:gap-3 shadow-sm"
                            >
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-[#1E1B18] flex items-center justify-center shrink-0 bg-white/40 mt-0.5">
                                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-[#1E1B18]" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-2">
                                        <span className="font-semibold text-xs sm:text-sm text-[#1E1B18]">
                                            {wish.sender_name}
                                        </span>
                                        <span className="text-[11px] sm:text-xs text-[#1E1B18]/80 font-mono">
                                            {wish.formatted_date}
                                        </span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-[#1E1B18] mt-1 break-words">
                                        {wish.message}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Form Input Ucapan */}
                <form onSubmit={handleSubmit} className="pt-3 sm:pt-4 border-t border-black/10 mt-2">
                    <div className="flex flex-col sm:flex-row gap-2">
                        <input
                            type="text"
                            placeholder="Input Nama"
                            value={data.sender_name}
                            onChange={(e) => setData('sender_name', e.target.value)}
                            className="w-full sm:w-44 rounded-full border-2 border-[#1E1B18] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                        <input
                            type="text"
                            placeholder="Input pesan disini..."
                            value={data.message}
                            onChange={(e) => setData('message', e.target.value)}
                            className="w-full flex-1 rounded-full border-2 border-[#1E1B18] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full sm:w-auto rounded-full border-2 border-[#1E1B18] bg-[#F48FB1] hover:bg-[#EC407A] active:scale-95 hover:text-white px-6 py-2.5 text-sm font-semibold transition cursor-pointer disabled:opacity-50"
                        >
                            {processing ? 'Mengirim...' : 'Kirim'}
                        </button>
                    </div>
                    {(errors.sender_name || errors.message || errors.window) && (
                        <p className="text-xs text-red-600 mt-2">
                            {errors.sender_name || errors.message || errors.window}
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}
