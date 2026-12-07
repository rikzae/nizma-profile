import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';

const PER_PAGE = 8;

export default function GalleryModal({ isOpen, onClose, photos }) {
    const [page, setPage] = useState(0);
    const [selectedIndex, setSelectedIndex] = useState(null);

    useEffect(() => {
        if (!isOpen) {
            setSelectedIndex(null);
            return;
        }

        const handleKeyDown = (e) => {
            if (selectedIndex === null) return;
            if (e.key === 'Escape') setSelectedIndex(null);
            if (e.key === 'ArrowRight') setSelectedIndex((i) => (i + 1) % photos.length);
            if (e.key === 'ArrowLeft') setSelectedIndex((i) => (i - 1 + photos.length) % photos.length);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, selectedIndex, photos.length]);

    if (!isOpen) return null;

    const totalPages = Math.max(1, Math.ceil(photos.length / PER_PAGE));
    const startIndex = page * PER_PAGE;
    const currentPhotos = photos.slice(startIndex, startIndex + PER_PAGE);
    const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-4">
                <div className="relative w-full max-w-5xl max-h-[90svh] overflow-y-auto rounded-3xl sm:rounded-[2rem] bg-[#F48FB1] border-2 border-[#1E1B18] p-4 sm:p-8 shadow-2xl">
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <span className="font-serif italic text-lg sm:text-xl text-[#1E1B18]">
                            Galeri Foto
                        </span>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Tutup Galeri"
                            className="w-9 h-9 rounded-full bg-white border-2 border-[#1E1B18] flex items-center justify-center hover:bg-neutral-100 cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
                        {currentPhotos.map((photo, idx) => (
                            <button
                                key={photo.id}
                                type="button"
                                onClick={() => setSelectedIndex(startIndex + idx)}
                                className="group aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#1E1B18] bg-white/60 shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-black"
                            >
                                <img
                                    src={photo.src}
                                    alt={photo.caption}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                />
                            </button>
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex items-center justify-between sm:justify-end gap-2 mt-4">
                            <span className="sm:hidden text-xs font-medium text-[#1E1B18]">
                                Halaman {page + 1} / {totalPages}
                            </span>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
                                    aria-label="Sebelumnya"
                                    className="w-10 h-10 rounded-full bg-white border-2 border-[#1E1B18] flex items-center justify-center hover:bg-neutral-100 active:scale-95 cursor-pointer"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPage((p) => (p + 1) % totalPages)}
                                    aria-label="Berikutnya"
                                    className="w-10 h-10 rounded-full bg-white border-2 border-[#1E1B18] flex items-center justify-center hover:bg-neutral-100 active:scale-95 cursor-pointer"
                                >
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Lightbox / Preview Gambar Jelas Saat Diklik */}
            {selectedPhoto && (
                <div
                    onClick={() => setSelectedIndex(null)}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
                >
                    <button
                        type="button"
                        onClick={() => setSelectedIndex(null)}
                        aria-label="Tutup Preview Gambar"
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#1E1B18] flex items-center justify-center shadow-lg hover:scale-105 cursor-pointer z-10"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {photos.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedIndex((i) => (i - 1 + photos.length) % photos.length);
                                }}
                                aria-label="Foto Sebelumnya"
                                className="absolute left-2 sm:left-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 text-[#1E1B18] flex items-center justify-center shadow-lg hover:bg-white active:scale-95 cursor-pointer z-10"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>

                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedIndex((i) => (i + 1) % photos.length);
                                }}
                                aria-label="Foto Berikutnya"
                                className="absolute right-2 sm:right-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 text-[#1E1B18] flex items-center justify-center shadow-lg hover:bg-white active:scale-95 cursor-pointer z-10"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </>
                    )}

                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex flex-col items-center max-w-4xl w-full"
                    >
                        <img
                            src={selectedPhoto.src}
                            alt={selectedPhoto.caption}
                            className="max-h-[78svh] max-w-full w-auto object-contain rounded-2xl border-2 border-white/30 shadow-2xl"
                        />
                        <div className="mt-3 text-center text-white">
                            <p className="font-serif text-sm sm:text-base">{selectedPhoto.caption}</p>
                            <p className="text-xs text-white/70 mt-0.5">
                                {selectedIndex + 1} / {photos.length}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
