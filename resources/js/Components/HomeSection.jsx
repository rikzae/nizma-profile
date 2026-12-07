export default function HomeSection({ name }) {
    return (
        <section
            id="home"
            className="relative min-h-[100svh] w-full flex items-center justify-start px-5 sm:px-10 md:px-20 bg-cover bg-center"
            style={{
                backgroundImage:
                    "linear-gradient(to right, rgba(20, 12, 8, 0.42), rgba(20, 12, 8, 0.18)), url('/images/hero-sunset.jpg'), linear-gradient(135deg, #c2410c 0%, #ea580c 45%, #7c2d12 100%)",
            }}
        >
            <div className="max-w-2xl text-left z-10 py-16 sm:py-20">
                <div className="inline-block bg-[#F5EFE6] text-[#1E1B18] font-serif italic text-xs sm:text-sm md:text-base px-5 sm:px-6 py-1.5 rounded-full shadow mb-5 sm:mb-6">
                    {name}
                </div>

                <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl leading-[1.08] text-[#F5EFE6] sm:text-[#f5f5f5] drop-shadow-md sm:drop-shadow-sm mb-5 sm:mb-6">
                    Kenali Diri,
                    <br />
                    Your Diary
                </h1>

                <p className="text-white/95 text-sm sm:text-base md:text-lg max-w-md leading-relaxed drop-shadow">
                    Begitu indah dan terang, seperti bintang di langit malam yang tak pernah beristirahat
                </p>
            </div>
        </section>
    );
}
