import { Images } from 'lucide-react';

export default function GallerySection({ onOpenGallery }) {
    return (
        <section
            id="gallery"
            className="relative min-h-[100svh] w-full flex flex-col justify-between px-5 sm:px-8 md:px-16 py-14 sm:py-16 bg-cover bg-center"
            style={{
                backgroundImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.18), rgba(0,0,0,0.32)), url('/images/gallery-hero.jpg'), linear-gradient(135deg, #d6d3d1 0%, #a8a29e 100%)",
            }}
        >
            <div className="my-auto max-w-md z-10 pt-70">
                <div className="inline-block bg-pink-400/80 backdrop-blur-sm rounded-3xl px-5 sm:px-6 py-3.5 sm:py-4 mb-3">
                    <h2 className="font-serif text-3xl sm:text-5xl text-[#1E1B18] leading-none">
                        My
                        <br />
                        Gallery!
                    </h2>
                </div>

                <p className="bg-pink-300/80 backdrop-blur-sm rounded-2xl px-4 py-3 text-xs sm:text-base text-[#1E1B18] leading-relaxed">
                    Beberapa tangkapan kamera yang menjadi bukti bahwa waktu akan terus berjalan kedepan..
                </p>
            </div>

            <div className="flex justify-center z-10 pb-2 sm:pb-4">
                <button
                    type="button"
                    onClick={onOpenGallery}
                    aria-label="Buka Galeri Foto"
                    className="px-7 sm:px-8 py-3 rounded-full bg-[#F48FB1] hover:bg-[#EC407A] active:scale-95 hover:text-white border-2 border-[#1E1B18] shadow-lg transition hover:scale-105 cursor-pointer flex items-center gap-2"
                >
                    <Images className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="font-medium text-sm">Lihat Galeri</span>
                </button>
            </div>
        </section>
    );
}
