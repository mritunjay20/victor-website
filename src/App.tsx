import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Language, NavId, SectionId, STUDIO_COPY } from './types/studio';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { ScrollSections } from './components/ScrollSections';
import { GridMenuOverlay } from './components/GridMenuOverlay';
import { CustomCursor } from './components/CustomCursor';
import { InitialLoader } from './components/InitialLoader';

const PAGINATION_SECTIONS: SectionId[] = [
  'home',
  'about',
  'technology',
  'innovation',
  'works',
  'contacts',
];

const SOCIAL_ITEMS = [
  { label: 'Vk', network: 'VKontakte', handle: 'vk.com/nev_studio' },
  { label: 'Tw', network: 'X / Twitter', handle: '@nev_future' },
  { label: 'Fb', network: 'Facebook', handle: 'fb.com/nev.digital' },
  { label: 'In', network: 'Instagram', handle: '@nev.future' },
  { label: 'Be', network: 'Behance', handle: 'behance.net/nev_studio' },
];

const CRITICAL_ASSETS = ['/src/assets/images/futuristic_android_helmet_1795700611161.jpg'];

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [language, setLanguage] = useState<Language>('ENG');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSocial, setActiveSocial] = useState<(typeof SOCIAL_ITEMS)[number] | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const copy = STUDIO_COPY[language];

  // Scroll-linked subtle depth parallax on background studio glow inside the panel
  const { scrollYProgress } = useScroll({ container: scrollContainerRef });
  const bgGlowY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgGlowOpacity = useTransform(scrollYProgress, [0, 0.3, 1], [0.5, 0.35, 0.25]);

  useEffect(() => {
    if (!activeSocial) return;
    const timer = window.setTimeout(() => setActiveSocial(null), 3200);
    return () => window.clearTimeout(timer);
  }, [activeSocial]);

  // Real scroll-spy across all 6 sections (Hero + Sections 01–05)
  useEffect(() => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl) return;

    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace('section-', '') as SectionId;
            if (PAGINATION_SECTIONS.includes(id)) {
              setActiveSection(id);
            }
          }
        });
      },
      {
        root: isDesktop ? rootEl : null,
        threshold: 0.35,
      }
    );

    PAGINATION_SECTIONS.forEach((sec) => {
      const el = document.getElementById(`section-${sec}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isLoaded]);

  const scrollToSection = useCallback((section: SectionId) => {
    setIsMenuOpen(false);
    setActiveSection(section);
    const el = document.getElementById(`section-${section}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectNav = useCallback(
    (nav: NavId) => {
      const target: SectionId = nav === 'services' ? 'technology' : nav;
      scrollToSection(target);
    },
    [scrollToSection]
  );

  return (
    <>
      {!isLoaded && (
        <InitialLoader assetUrls={CRITICAL_ASSETS} onComplete={() => setIsLoaded(true)} />
      )}

      <div
        className="min-h-screen w-full flex items-center justify-center md:p-6 lg:p-10 xl:p-12 relative overflow-x-hidden"
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 50% 44%, #61607A 0%, #54536B 52%, #454458 100%)',
        }}
      >
        <CustomCursor />

        {/* Centered Floating Website Frame — tall rounded panel on tablet, exact 16:9 on desktop */}
        <motion.main
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full min-h-screen md:min-h-0 md:w-[92vw] lg:w-[86vw] max-w-[1260px] xl:max-w-[1340px] md:h-[88vh] lg:h-auto lg:aspect-[16/9] lg:max-h-[82vh] md:rounded-[12px] overflow-hidden flex flex-col border-0 md:border md:border-[#262734]"
          style={{
            background:
              'radial-gradient(circle at 73% 46%, #14151E 0%, #0B0C12 50%, #07080C 100%)',
            boxShadow:
              '0 48px 96px -18px rgba(8, 9, 20, 0.86), 0 18px 36px -10px rgba(8, 9, 16, 0.65)',
          }}
        >
          {/* Subtle atmospheric film grain */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 studio-grain z-0" />

          {/* Depth-based parallax studio lighting */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReduced
                ? undefined
                : {
                    y: bgGlowY,
                    opacity: bgGlowOpacity,
                    background:
                      'radial-gradient(circle at 50% 45%, rgba(56, 58, 82, 0.3) 0%, rgba(17, 18, 25, 0.1) 52%, transparent 76%)',
                  }
            }
            className="pointer-events-none absolute right-[10%] top-[6%] w-[560px] h-[560px] rounded-full z-0"
          />

          {/* Continuous 4-Column Structural Hairline Vertical Grid Lines (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-0 z-10"
          >
            <div className="absolute top-0 bottom-0 left-[24.5%] w-px bg-[#292A34]/75" />
            <div className="absolute top-0 bottom-0 left-[50%] w-px bg-[#292A34]/75" />
            <div className="absolute top-0 bottom-0 left-[75%] w-px bg-[#292A34]/75" />
          </div>

          {/* Pinned Top Navigation Bar */}
          <TopBar
            activeSection={activeSection}
            onSelectNav={handleSelectNav}
            language={language}
            onToggleLanguage={setLanguage}
            isMenuOpen={isMenuOpen}
            onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
            copy={copy.nav}
          />

          {/* Left-Edge Vertical Section Pagination Indicator with Electric Blue Active Bar */}
          <aside
            aria-label="Section Indicator"
            className="hidden lg:flex flex-col items-center gap-3 absolute left-[2.3%] top-1/2 -translate-y-1/2 z-30"
          >
            {PAGINATION_SECTIONS.map((sec) => {
              const isActive = activeSection === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => scrollToSection(sec)}
                  aria-label={`Scroll to ${sec}`}
                  className="relative w-5 h-3 flex items-center justify-center cursor-pointer group focus-visible:outline-1 focus-visible:outline-[#1716FF]"
                >
                  {isActive && (
                    <motion.span
                      layoutId="left-pagination-tick"
                      className="absolute -right-2.5 w-3.5 h-[1.5px] bg-[#1716FF]"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                  <span
                    className={`w-[2.5px] h-[2.5px] rounded-full transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#F4F4F5]'
                        : 'bg-[#545664] group-hover:bg-[#A6A8B4]'
                    }`}
                  />
                </button>
              );
            })}
          </aside>

          {/* Quiet Bottom-Left Architectural Coordinates */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center gap-2.5 absolute left-[4.2%] bottom-[22px] z-20 pointer-events-none select-none"
          >
            <span className="w-2 h-px bg-[#4E505E]" />
            <span className="font-mono text-[8px] tracking-[0.22em] text-[#4E505E] tabular-nums">
              47.37° N · 8.54° E
            </span>
          </div>

          {/* Right-Edge Minimal Vertical Social Links */}
          <aside
            aria-label="Social Links"
            className="hidden lg:flex flex-col items-center gap-5 absolute right-[3.1%] top-1/2 -translate-y-1/2 z-30"
          >
            {SOCIAL_ITEMS.map((item, idx) => (
              <motion.button
                key={item.label}
                type="button"
                initial={prefersReduced ? false : { opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.35 + idx * 0.05 }}
                onClick={() => setActiveSocial(item)}
                aria-label={item.network}
                className="text-[10px] font-medium tracking-[0.06em] text-[#D4D5DE] hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#1716FF]"
              >
                {item.label}
              </motion.button>
            ))}
          </aside>

          {/* Active Social Handle Notification inside Panel */}
          <AnimatePresence>
            {activeSocial && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="hidden md:flex items-center gap-3 absolute right-[6.2%] top-[54%] z-40 px-3.5 py-2 bg-[#111218]/95 border border-[#292A34] backdrop-blur-md"
              >
                <span className="w-1.5 h-3 bg-[#1716FF]" aria-hidden="true" />
                <div className="text-[10px] font-mono tracking-[0.12em] text-[#F4F4F5]">
                  {activeSocial.network}:{' '}
                  <span className="text-[#888A96]">{activeSocial.handle}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scrollable Multi-Section Experience Inside Floating Frame */}
          <div
            ref={scrollContainerRef}
            className="relative flex-1 w-full md:overflow-y-auto overflow-x-hidden scroll-smooth panel-scroll"
          >
            <HeroSection copy={copy.hero} onNavigate={scrollToSection} />
            <ScrollSections copy={copy} onNavigate={scrollToSection} />
          </div>

          {/* Full-Panel Architectural Menu Overlay (Desktop Grid Trigger & Mobile Menu) */}
          <GridMenuOverlay
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            activeSection={activeSection}
            onSelectSection={scrollToSection}
            language={language}
            onToggleLanguage={setLanguage}
          />
        </motion.main>
      </div>
    </>
  );
}
