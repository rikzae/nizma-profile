import { useEffect, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import FloatingNav from '../Components/FloatingNav';
import HomeSection from '../Components/HomeSection';
import BirthdaySection from '../Components/BirthdaySection';
import GreetingModal from '../Components/GreetingModal';
import GallerySection from '../Components/GallerySection';
import GalleryModal from '../Components/GalleryModal';
import ContactSection from '../Components/ContactSection';

function formatCountdown(targetIso, nowMs) {
    if (!targetIso) return { days: 0, hours: '00', minutes: '00', seconds: '00', totalMs: 0 };
    const diff = Math.max(0, new Date(targetIso).getTime() - nowMs);
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');

    return { days, hours, minutes, seconds, totalMs: diff };
}

export default function Home({ birthdayState, wishes, galleryPhotos, contactInfo }) {
    const [activeSection, setActiveSection] = useState('home');
    const [isGreetingOpen, setIsGreetingOpen] = useState(false);
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);

    const [serverOffsetMs] = useState(() => new Date(birthdayState.server_now_iso).getTime() - Date.now());
    const [nowMs, setNowMs] = useState(() => Date.now() + serverOffsetMs);

    useEffect(() => {
        const timer = setInterval(() => {
            const current = Date.now() + serverOffsetMs;
            setNowMs(current);

            if (!birthdayState.is_birthday_window && birthdayState.next_birthday_at_iso) {
                if (current >= new Date(birthdayState.next_birthday_at_iso).getTime()) {
                    router.reload({ only: ['birthdayState', 'wishes'] });
                }
            }

            if (birthdayState.is_birthday_window && birthdayState.window_ends_at_iso) {
                if (current >= new Date(birthdayState.window_ends_at_iso).getTime()) {
                    setIsGreetingOpen(false);
                    router.reload({ only: ['birthdayState', 'wishes'] });
                }
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [birthdayState, serverOffsetMs]);

    useEffect(() => {
        const sections = ['home', 'birthday', 'gallery', 'contact'];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.45 }
        );

        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const birthdayCountdown = formatCountdown(birthdayState.next_birthday_at_iso, nowMs);
    const windowCountdown = formatCountdown(birthdayState.window_ends_at_iso, nowMs);

    return (
        <>
            <Head title="Web" />

            <FloatingNav activeSection={activeSection} />

            <main className="w-full overflow-x-hidden">
                <HomeSection name={birthdayState.name} />

                <BirthdaySection
                    isBirthdayWindow={birthdayState.is_birthday_window}
                    countdown={birthdayCountdown}
                    onOpenGreeting={() => setIsGreetingOpen(true)}
                />

                <GallerySection onOpenGallery={() => setIsGalleryOpen(true)} />

                <ContactSection contactInfo={contactInfo} />
            </main>

            <GreetingModal
                isOpen={isGreetingOpen && birthdayState.is_birthday_window}
                onClose={() => setIsGreetingOpen(false)}
                wishes={wishes}
                windowCountdown={windowCountdown}
            />

            <GalleryModal
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                photos={galleryPhotos}
            />
        </>
    );
}
