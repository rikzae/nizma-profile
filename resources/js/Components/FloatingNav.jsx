import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'birthday', label: 'The Birthday' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact Me' },
];

export default function FloatingNav({ activeSection }) {
    // Tertutup secara default di layar HP agar tidak menutupi konten utama
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (window.innerWidth >= 768) {
            setOpen(true);
        }
    }, []);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        if (window.innerWidth < 768) {
            setOpen(false);
        }
    };

    return (
        <div className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 flex flex-col items-end gap-2">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                className="w-11 h-11 rounded-full border-2 border-[#1E1B18] bg-white/85 backdrop-blur-md flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition cursor-pointer"
            >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {open && (
                <nav className="w-48 sm:w-52 rounded-2xl bg-white/75 backdrop-blur-md p-2.5 sm:p-3 shadow-xl border border-white/50 flex flex-col gap-2">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => scrollTo(item.id)}
                                className={`w-full py-2.5 px-4 rounded-full font-serif text-sm transition cursor-pointer ${
                                    isActive
                                        ? 'bg-[#262422] text-white shadow'
                                        : 'bg-[#F5F3EE]/95 text-[#1E1B18] hover:bg-white'
                                }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </nav>
            )}
        </div>
    );
}
