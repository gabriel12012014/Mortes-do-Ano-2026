import React, { useMemo, useEffect, Suspense } from 'react';
import './Header.css';

// Lazy load ShareModal
const ShareModal = React.lazy(() => import('./ShareModal'));
import { Person } from '../services/csvService';

interface HeaderProps {
    people?: Person[];
    desktopImage?: string;
    mobileImage?: string;
    title?: string;
    subtitle?: string;
    date?: string;
}

const Header: React.FC<HeaderProps> = ({
    people = [],
    title = 'As mortes que marcaram 2026',
    date = '22 de dezembro de 2026'
}) => {
    const [isShareModalOpen, setIsShareModalOpen] = React.useState(false);
    const [showScrollIndicator, setShowScrollIndicator] = React.useState(false);
    const [shareUrl] = React.useState('https://g1.globo.com/retrospectiva/2026/mortes-do-ano/');

    // Removed dynamic shareUrl logic as per request (hardcoded above)

    React.useEffect(() => {
        const timer = setTimeout(() => {
            setShowScrollIndicator(true);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    // Parallax & Opacity Logic
    useEffect(() => {
        let rafId: number;

        const handleScroll = () => {
            // Check mobile inside the handler or before adding listener?
            // If we want to completely disable it on mobile, we should check on mount.
            // But window resize might change it.
            // For simplicity and performance, let's check inside but return early if mobile.
            // Actually, user wants "Disable scroll listener entirely".

            if (window.innerWidth < 768) return;

            // Use requestAnimationFrame to throttle updates
            rafId = requestAnimationFrame(() => {
                const scrollOffset = window.scrollY;
                const windowHeight = window.innerHeight;

                // Opacity goes from 1 to 0 as we scroll down 80% of the viewport height
                const opacity = Math.max(0, 1 - (scrollOffset / (windowHeight * 0.8)));

                document.documentElement.style.setProperty('--scroll-opacity', `${opacity}`);

                // Blur goes from 0px to 10px as opacity goes from 1 to 0
                const blur = (1 - opacity) * 10;
                document.documentElement.style.setProperty('--scroll-offset', `${scrollOffset}px`);
                document.documentElement.style.setProperty('--scroll-blur', `${blur}px`);
            });
        };

        // Initial check to set default values if needed, or just let CSS handle it.
        // If mobile, we want opacity 1 always. CSS var defaults to 1.

        window.addEventListener('scroll', handleScroll, { passive: true });
        // Set initial values
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            cancelAnimationFrame(rafId);
        };
    }, []);

    // Select random images for the hero section
    const heroImages = useMemo(() => {
        if (!people || people.length === 0) return [];

        // Filter people who have a valid link AND a valid image
        const peopleWithLinks = people.filter(p =>
            p.link && p.link.trim() !== '' &&
            p.image && p.image.trim() !== '' && !p.image.includes('undefined') &&
            p.isFeatured
        );

        if (peopleWithLinks.length === 0) return [];

        // Shuffle
        let shuffled = [...peopleWithLinks].sort(() => 0.5 - Math.random());

        // Ensure we have enough items to fill the grid
        // Desktop: 6 cols x 3 rows = 18 cells.
        // Mobile: 2 cols x 5 rows = 10 cells.
        // We need a number that works for both or adapts.
        // For mobile 2x5 (10 cells): 2 Large (4 cells) + 6 Small (6 cells) = 10 cells.
        // For desktop 6x3 (18 cells): 2 Large (8 cells) + 10 Small (10 cells) = 18 cells.

        // Let's stick to 12 items for now as a base, but maybe we need to be careful.
        // Actually, if we want 5 rows on mobile, we need 10 cells filled.
        // If we have 12 items (2 large + 10 small = 14 cells), we overflow.
        // Let's try 10 items?
        // 2 Large (4 cells) + 8 Small (8 cells) = 12 cells. Still overflows mobile (10 cells).
        // 8 items?
        // 2 Large (4 cells) + 6 Small (6 cells) = 10 cells. Perfect for mobile.
        // On Desktop (18 cells): 2 Large (8 cells) + 6 Small (6 cells) = 14 cells. Underflows (4 empty cells).

        // Compromise: Use 12 items.
        // Mobile: 14 cells > 10 cells. Overflow hidden.
        // Desktop: 18 cells. 2 Large (8) + 10 Small (10) = 18 cells. Perfect.

        // Wait, user specifically complained about mobile lines.
        // Maybe the overflow is the issue.
        // Let's try to limit to 8 items if it's mobile? No, we don't want to rely on JS for responsive if possible.
        // But we can just use 12 items and ensure CSS handles it.

        // Re-reading user request: "No mobile o header n ta com 5 linhas".
        // Maybe they see 6 lines?
        // If I have 14 cells content in a 10 cell grid, it creates 7 rows (2 cells per row).
        // 2 Large (2 rows each) + 10 Small (1 row each).

        // Let's try to optimize for mobile as requested.
        // If I use 8 items:
        // Mobile: 10 cells. Perfect.
        // Desktop: 14 cells. 4 empty.

        // Let's use 12 items but rely on CSS to hide the overflow cleanly.
        // Actually, let's try 10 items.
        // Mobile: 12 cells (1 row overflow).
        // Desktop: 16 cells (2 cells empty).

        // Let's stick to 12 items but maybe the CSS needs to be stricter.

        while (shuffled.length < 12) {
            shuffled = [...shuffled, ...peopleWithLinks].sort(() => 0.5 - Math.random());
        }

        const selected = shuffled.slice(0, 12);

        // Randomly select 2 indices to be large
        // We will assign large to the first 2, then shuffle them into the first 6 positions.
        const mapped = selected.map((p, index) => ({
            src: p.image,
            size: (index === 0 || index === 1) ? 'large' : 'small',
            mobileCol: (index === 0) ? 'mobile-col-1' : (index === 1) ? 'mobile-col-2' : '',
            mobileRow: (index === 0 || index === 1) ? Math.floor(Math.random() * 3) + 1 : undefined
        }));

        const firstPart = mapped.slice(0, 6).sort(() => 0.5 - Math.random());
        const lastPart = mapped.slice(6);

        const combined = [...firstPart, ...lastPart];

        // Generate random delays
        // We want delays to fit within ~1.8s (so 1.8s + 1.2s animation = 3s total)
        // 12 items -> 11 intervals. 1.8 / 11 ~= 0.16s
        const delays = Array.from({ length: combined.length }, (_, i) => i * 0.15);
        // Shuffle the delays
        const shuffledDelays = delays.sort(() => 0.5 - Math.random());

        // Assign delays to items
        return combined.map((item, index) => ({
            ...item,
            delay: shuffledDelays[index],
            parallaxSpeed: 0.1 + Math.random() * 0.3 // Random speed between 0.1 and 0.4
        }));
    }, [people]);

    // Auto-scroll logic
    useEffect(() => {
        let hasScrolled = false;
        const handleScrollCheck = () => {
            if (window.scrollY > 10) {
                hasScrolled = true;
            }
        };

        window.addEventListener('scroll', handleScrollCheck);

        // Total animation time:
        // 12 items * 0.15s delay = 1.65s max delay
        // Animation duration = 1.2s
        // Total = ~2.85s (approx 3s)
        // User wants to wait 1s after that.
        // Total delay = 2.85s + 1s = 3.85s -> ~4000ms

        const timer = setTimeout(() => {
            // If user has already scrolled, do not auto-scroll
            if (hasScrolled) {
                window.removeEventListener('scroll', handleScrollCheck);
                return;
            }

            const start = window.scrollY;
            const isDesktop = window.innerWidth >= 768;
            const target = isDesktop ? window.innerHeight * 1.1 : window.innerHeight;
            const distance = target - start;
            const duration = 3000; // 3 seconds duration
            let startTime: number | null = null;
            let isCancelled = false;

            const cancelAnimation = () => {
                isCancelled = true;
                window.removeEventListener('wheel', cancelAnimation);
                window.removeEventListener('touchmove', cancelAnimation);
                window.removeEventListener('keydown', cancelAnimation);
                window.removeEventListener('mousedown', cancelAnimation);
            };

            window.addEventListener('wheel', cancelAnimation);
            window.addEventListener('touchmove', cancelAnimation);
            window.addEventListener('keydown', cancelAnimation);
            window.addEventListener('mousedown', cancelAnimation);

            function animation(currentTime: number) {
                if (isCancelled) return;

                if (startTime === null) startTime = currentTime;
                const timeElapsed = currentTime - startTime;
                const progress = Math.min(timeElapsed / duration, 1);

                // Ease-in-out function
                const ease = progress < 0.5
                    ? 2 * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 2) / 2;

                window.scrollTo(0, start + distance * ease);

                if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                } else {
                    cancelAnimation();
                }
            }

            requestAnimationFrame(animation);
            window.removeEventListener('scroll', handleScrollCheck);
        }, 4000);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('scroll', handleScrollCheck);
        };
    }, []);

    return (
        <header className="g1-header">
            <div className="g1-hero-wrapper">
                <div className="g1-hero-masonry">
                    {heroImages.map((item, index) => (
                        <div
                            key={index}
                            className={`g1-hero-item ${item.size} ${item.mobileCol}`}
                            style={{
                                '--mobile-row-start': item.mobileRow,
                                '--parallax-speed': item.parallaxSpeed
                            } as React.CSSProperties}
                        >
                            <div className="g1-hero-animator" style={{ animationDelay: `${item.delay}s` }}>
                                <img
                                    src={item.src}
                                    alt="Person"
                                    // Add fetchPriority to the first 2 images (likely the large ones or first in DOM)
                                    // Since we shuffle, we can't be 100% sure which is top, but index 0-3 are good candidates
                                    // However, 'fetchPriority' is not yet in all React types, so we might need to cast or ignore if TS complains.
                                    // But standard img tag supports it.
                                    {...(index < 2 ? { fetchPriority: "high" } : {})}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Scroll Indicator - kept for manual guidance if needed, or purely decorative */}
                <div className={`g1-scroll-indicator ${showScrollIndicator ? 'visible' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1z" />
                    </svg>
                </div>
            </div>

            <div className="g1-header-info">
                <div className="g1-header-content">
                    <div className="g1-title-wrapper">
                        <h1 className="g1-title">As mortes que<br />marcaram 2026</h1>
                    </div>
                    <h2 className="g1-subtitle">
                        Relembre personalidades que morreram neste ano
                    </h2>
                    <span className="g1-date">{date}</span>
                    <button className="g1-share-btn" onClick={() => {
                        const isMobile = window.innerWidth < 768;
                        if (navigator.share && isMobile) {
                            navigator.share({
                                title: title,
                                text: `Mortes de 2026: veja famosos que morreram  - Retrospectiva G1\n`,
                                url: shareUrl
                            }).catch(console.error);
                        } else {
                            setIsShareModalOpen(true);
                        }
                    }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M13.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.499 2.499 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5zm-8.5 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm11 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
                        </svg>
                        COMPARTILHAR
                    </button>
                </div>
            </div>


            <Suspense fallback={null}>
                {isShareModalOpen && (
                    <ShareModal
                        isOpen={isShareModalOpen}
                        onClose={() => setIsShareModalOpen(false)}
                        title={title}
                        url={shareUrl}
                    />
                )}
            </Suspense>
        </header >
    );
};

export default Header;
