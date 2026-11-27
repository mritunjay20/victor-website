import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Language, SectionId } from '../types/studio';

interface GridMenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
}

const MENU_ITEMS: { id: SectionId; num: string; eng: string; rus: string }[] = [
  { id: 'home', num: '00', eng: 'HOME', rus: 'ГЛАВНАЯ' },
  { id: 'about', num: '01', eng: 'ABOUT', rus: 'О СТУДИИ' },
  { id: 'technology', num: '02', eng: 'TECHNOLOGY', rus: 'ТЕХНОЛОГИИ' },
  { id: 'innovation', num: '03', eng: 'INNOVATION', rus: 'ИННОВАЦИИ' },
  { id: 'works', num: '04', eng: 'PROJECTS', rus: 'ПРОЕКТЫ' },
  { id: 'contacts', num: '05', eng: 'CONTACT', rus: 'КОНТАКТЫ' },
];

export function GridMenuOverlay({
  isOpen,
  onClose,
  activeSection,
  onSelectSection,
  language,
  onToggleLanguage,
}: GridMenuOverlayProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-25 bg-[#08090D]/95 backdrop-blur-xl pt-[66px] flex flex-col justify-between px-6 md:px-[24.5%] pb-8 overflow-y-auto panel-scroll"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
        >
          <div className="my-auto py-4">
            <p className="text-[9.5px] font-mono tracking-[0.22em] uppercase text-[#888A96] mb-4">
              {language === 'ENG' ? 'ARCHITECTURE INDEX' : 'ИНДЕКС РАЗДЕЛОВ'}
            </p>

            <nav className="flex flex-col gap-2 sm:gap-2.5">
              {MENU_ITEMS.map(({ id, num, eng, rus }, idx) => {
                const isActive = activeSection === id;
                return (
                  <motion.button
                    key={id}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.035 }}
                    onClick={() => {
                      onSelectSection(id);
                      onClose();
                    }}
                    className="group flex items-center justify-between py-2 border-b border-[#292A34]/60 text-left cursor-pointer focus-visible:outline-1 focus-visible:outline-[#1716FF]"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-[10px] text-[#585A68] tabular-nums">
                        {num}
                      </span>
                      <span
                        className={`font-tech text-xl sm:text-2xl lg:text-3xl tracking-[0.14em] uppercase transition-colors duration-150 ${
                          isActive
                            ? 'text-[#F4F4F5]'
                            : 'text-[#888A96] group-hover:text-[#F4F4F5]'
                        }`}
                      >
                        {language === 'ENG' ? eng : rus}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      {isActive && (
                        <span className="w-4 h-[2px] bg-[#1716FF]" aria-hidden="true" />
                      )}
                      <ArrowUpRight
                        className="w-4 h-4 text-[#585A68] group-hover:text-[#F4F4F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                        strokeWidth={1.5}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#292A34]/60">
            <div className="flex items-center gap-4">
              <span className="text-[9.5px] font-mono tracking-[0.18em] uppercase text-[#585A68]">
                {language === 'ENG' ? 'LANGUAGE' : 'ЯЗЫК'}
              </span>
              <div className="flex items-center gap-3">
                {(['ENG', 'RUS'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onToggleLanguage(lang)}
                    className={`text-[10px] tracking-[0.18em] uppercase cursor-pointer ${
                      language === lang ? 'text-[#F4F4F5]' : 'text-[#585A68] hover:text-[#9EA0AC]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <span className="text-[10px] font-mono tracking-[0.16em] text-[#6E707D]">
              ZURICH · TOKYO · studio@nev.future
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
