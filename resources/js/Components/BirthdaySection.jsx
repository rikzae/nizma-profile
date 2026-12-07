export default function BirthdaySection({ isBirthdayWindow, countdown, onOpenGreeting }) {
    const countdownText =
        countdown.days > 0
            ? `${countdown.days}h ${countdown.hours}:${countdown.minutes}:${countdown.seconds}`
            : `${countdown.hours}:${countdown.minutes}:${countdown.seconds}`;

    return (
        <section
            id="birthday"
            className="min-h-[100svh] w-full overflow-x-hidden py-14 sm:py-20 px-5 sm:px-8 md:px-16 flex items-center"
            style={{
                background:
                    'linear-gradient(180deg, #f472d0 0%, #f5efe6 12%, #f5efe6 88%, #f472d0 100%)',
            }}
        >
            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Kolom Kiri: Judul & Puisi */}
                <div className="lg:col-span-6 space-y-4 sm:space-y-5 min-w-0">
                    <div className="flex items-center sm:items-end gap-3 sm:gap-4 min-w-0">
                        <img
                            src="/images/family-vignette.png"
                            alt="Keluarga"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                            }}
                            className="w-16 h-16 sm:w-24 sm:h-24 object-cover rounded-2xl shadow-sm shrink-0"
                        />
                        <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl leading-tight text-[#1E1B18] min-w-0 break-words">
                            Kenapa kita
                            <br />
                            <span className="italic">Menyayangimu</span>
                        </h2>
                    </div>

                    <p className="font-serif text-base sm:text-lg md:text-xl text-[#1E1B18] leading-snug max-w-md">
                        Jadilah perempuan yang berbakti, berhati baik, cerdas, dan berani.
                    </p>

                    <blockquote className="font-serif italic text-xs sm:text-sm md:text-base text-[#2E2A26] leading-relaxed space-y-1 max-w-md">
                        <p>“I know you’ll be kind.. and clever.. and bold.</p>
                        <p>And the bigger your heart, the more it will hold.</p>
                        <p>When nights are black and days are gray.</p>
                        <p>You’ll be brave and be bright, so no shadows can be stay.</p>
                        <p>Then you will discover all there is to see..</p>
                        <p>And become anybody that you’d like to be.</p>
                        <p>And then I’ll look at you, and you’ll look at me.</p>
                        <p>And I’ll love you, whoever you’ve grown up to be.”</p>
                        <footer className="not-italic text-xs text-right pt-2 text-[#57534E]">
                            Emily Winfield Martin.
                        </footer>
                    </blockquote>
                </div>

                {/* Kolom Kanan: Kolase 3 Foto (Responsif HP & Desktop) + Countdown / Tombol Ucapan */}
                <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
                    <div className="relative w-full max-w-[310px] sm:max-w-md h-[300px] sm:h-[420px]">
                        {/* Foto 3 */}
                        <div className="absolute right-0 top-0 w-48 h-56 sm:w-72 sm:h-80 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-4 border-white/75 bg-sky-100">
                            <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-lime-300 text-[11px] sm:text-xs font-bold flex items-center justify-center">
                                3
                            </span>
                            <img
                                src="/images/collage-3.jpg"
                                alt="Kenangan 3"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Foto 2 */}
                        <div className="absolute left-6 sm:left-12 top-20 sm:top-24 w-36 h-40 sm:w-48 sm:h-52 -rotate-6 rounded-2xl overflow-hidden shadow-xl border-4 border-white/85 bg-lime-100 z-10">
                            <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-lime-300 text-[11px] sm:text-xs font-bold flex items-center justify-center">
                                2
                            </span>
                            <img
                                src="/images/collage-2.jpg"
                                alt="Kenangan 2"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Foto 1 */}
                        <div className="absolute left-0 bottom-2 w-28 h-28 sm:w-40 sm:h-40 rotate-3 rounded-2xl overflow-hidden shadow-xl border-4 border-white/95 bg-teal-100 z-20">
                            <span className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-10 w-5 h-5 rounded-full bg-lime-300 text-[10px] sm:text-[11px] font-bold flex items-center justify-center">
                                1
                            </span>
                            <img
                                src="/images/collage-1.jpg"
                                alt="Kenangan 1"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-end gap-3 sm:gap-4">
                        <span
                            className="text-3xl sm:text-5xl text-[#1E1B18]"
                            style={{ fontFamily: 'var(--font-script)' }}
                        >
                            Birthday
                        </span>

                        {isBirthdayWindow ? (
                            <button
                                type="button"
                                onClick={onOpenGreeting}
                                className="px-6 sm:px-7 py-2.5 rounded-full bg-[#F48FB1] hover:bg-[#EC407A] active:scale-95 hover:text-white text-[#1E1B18] font-medium text-sm sm:text-base shadow-md transition cursor-pointer"
                            >
                                Berikan Ucapan
                            </button>
                        ) : (
                            <div className="font-mono text-xl sm:text-3xl tracking-wider text-[#1E1B18] tabular-nums bg-white/65 px-3.5 sm:px-4 py-1.5 rounded-2xl border border-black/10">
                                {countdownText}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
