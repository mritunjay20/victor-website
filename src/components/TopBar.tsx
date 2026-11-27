import { motion } from 'motion/react';
import { Globe } from 'lucide-react';
import { Language, NavId, SectionId, StudioCopy } from '../types/studio';

interface TopBarProps {
  activeSection: SectionId;
  onSelectNav: (nav: NavId) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  copy: StudioCopy['nav'];
}

const NAV_ITEMS: NavId[] = ['home', 'about', 'works', 'services', 'contacts'];

export function TopBar({
  activeSection,
  onSelectNav,
  language,
  onToggleLanguage,
  isMenuOpen,
  onToggleMenu,
  copy,
}: TopBarProps) {
  const isNavActive = (item: NavId) => {
    if (isMenuOpen) return false;
    if (item === 'services') {
      return activeSection === 'technology' || activeSection === 'innovation';
    }
    return activeSection === item;
  };

  return (
    <header className="relative z-30 flex items-center justify-between h-[58px] md:h-[66px] w-full shrink-0 select-none bg-[#08090D]/55 backdrop-blur-md border-b border-[#292A34]/35">
      {/* Zone 1: Brand Wordmark inside Column 1 */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="pl-5 md:pl-[4.2%] flex items-center shrink-0"
      >
        <button
          type="button"
          onClick={() => {
            onSelectNav('home');
            if (isMenuOpen) onToggleMenu();
          }}
          className="text-[13.5px] md:text-[14.5px] font-light tracking-[0.28em] text-[#F4F4F5] hover:opacity-80 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#1716FF]"
          aria-label="N:EV Home"
        >
          N:EV
        </button>
      </motion.div>

      {/* Zone 2: Staggered Navigation links anchored to the 24.5% vertical grid line */}
      <nav
        aria-label="Primary Navigation"
        className="hidden lg:flex items-center gap-7 xl:gap-9 lg:absolute lg:left-[24.5%] lg:top-1/2 lg:-translate-y-1/2"
      >
        {NAV_ITEMS.map((item, idx) => {
          const active = isNavActive(item);
          return (
            <motion.button
              key={item}
              type="button"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectNav(item)}
              className={`relative py-2 text-[9px] lg:text-[9.5px] font-medium tracking-[0.19em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#1716FF] ${
                active ? 'text-[#F4F4F5]' : 'text-[#7F818E] hover:text-[#D4D5DE]'
              }`}
            >
              {copy[item]}
              {active && (
                <motion.span
                  layoutId="top-nav-indicator"
                  aria-hidden="true"
                  className="absolute bottom-0.5 left-0 right-0 h-px bg-[#F4F4F5]/75"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Zone 3: Language Switcher + Top-Right Grid Menu Square */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.18 }}
        className="flex items-center h-full shrink-0"
      >
        <div className="hidden sm:flex items-center gap-2.5 mr-6 md:mr-10 lg:mr-14">
          <Globe className="w-3 h-3 text-[#7F818E]" strokeWidth={1.5} aria-hidden="true" />
          <div className="flex items-center gap-2">
            {(['ENG', 'RUS'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onToggleLanguage(lang)}
                className={`text-[9px] font-medium tracking-[0.17em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#1716FF] ${
                  language === lang
                    ? 'text-[#F4F4F5]'
                    : 'text-[#525461] hover:text-[#9EA0AC]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Dedicated dark top-right square button with 3x3 minimal grid */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          className="group w-[58px] md:w-[66px] h-full bg-[#06070B] border-l border-[#292A34]/75 hover:bg-[#111219] transition-colors duration-150 flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#1716FF]"
        >
          {isMenuOpen ? (
            <div className="relative w-3.5 h-3.5 flex items-center justify-center">
              <span className="absolute w-3.5 h-[1.25px] bg-[#F4F4F5] rotate-45" />
              <span className="absolute w-3.5 h-[1.25px] bg-[#F4F4F5] -rotate-45" />
            </div>
          ) : (
            <div
              className="grid grid-cols-3 gap-[3.5px] group-hover:scale-105 transition-transform duration-150"
              aria-hidden="true"
            >
              {Array.from({ length: 9 }).map((_, idx) => (
                <span key={idx} className="w-[2px] h-[2px] bg-[#E2E3EA]" />
              ))}
            </div>
          )}
        </button>
      </motion.div>
    </header>
  );
}
