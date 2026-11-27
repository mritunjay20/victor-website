import { useState, useRef, MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { Cpu } from 'lucide-react';
import { SectionId, StudioCopy } from '../types/studio';
import { FutureWordmark } from './FutureWordmark';
import { MagneticButton } from './MagneticButton';
import { TiltGlassCard } from './TiltGlassCard';

interface HeroSectionProps {
  copy: StudioCopy['hero'];
  onNavigate: (section: SectionId) => void;
}

const ANDROID_IMAGE_SRC = '/src/assets/images/futuristic_android_helmet_1795700611161.jpg';

export function HeroSection({ copy, onNavigate }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  // Mouse-driven 3D perspective + parallax for the android centerpiece
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 24 });

  const robotTranslateX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const robotTranslateY = useTransform(smoothY, [-0.5, 0.5], [-9, 9]);
  const robotRotateY = useTransform(smoothX, [-0.5, 0.5], [-6.5, 6.5]);
  const robotRotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);

  const annotationTranslateX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const annotationTranslateY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

  // Dynamic visor specular highlight tracking mouse
  const visorLightX = useTransform(smoothX, [-0.5, 0.5], ['38%', '64%']);
  const visorLightY = useTransform(smoothY, [-0.5, 0.5], ['26%', '46%']);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="section-home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[600px] lg:min-h-full lg:h-full overflow-hidden flex flex-col justify-between lg:block shrink-0"
      style={{ perspective: 1100 }}
    >
      {/* Dramatic dark studio radial backlight behind the android helmet & neck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[2%] w-[540px] h-[540px] rounded-full opacity-80"
        style={{
          background:
            'radial-gradient(circle at 52% 45%, rgba(52, 54, 74, 0.44) 0%, rgba(20, 21, 30, 0.16) 44%, rgba(7, 8, 12, 0) 72%)',
        }}
      />

      {/* RIGHT / CENTER FOCAL VISUAL — Interactive 3D-Perspective Android Bust */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                x: robotTranslateX,
                y: robotTranslateY,
                rotateY: robotRotateY,
                rotateX: robotRotateX,
                transformStyle: 'preserve-3d',
              }
        }
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative lg:absolute lg:right-[10%] xl:right-[10.5%] lg:top-[2%] lg:bottom-0 w-full lg:w-[40%] flex items-end justify-center pointer-events-none z-10 order-2 lg:order-none px-4 lg:px-0"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-full max-w-[330px] md:max-w-[380px] lg:max-w-none lg:h-full aspect-[3/4] lg:aspect-auto flex items-end justify-center"
        >
          {!imageError ? (
            <>
              <img
                src={ANDROID_IMAGE_SRC}
                alt="Futuristic humanoid android wearing a sleek black reflective sci-fi helmet"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-top select-none mix-blend-lighten contrast-[1.2] brightness-[0.94]"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 68% 76% at 52% 48%, rgba(0,0,0,1) 38%, rgba(0,0,0,0.7) 58%, rgba(0,0,0,0.14) 76%, rgba(0,0,0,0) 92%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 68% 76% at 52% 48%, rgba(0,0,0,1) 38%, rgba(0,0,0,0.7) 58%, rgba(0,0,0,0.14) 76%, rgba(0,0,0,0) 92%)',
                }}
              />
              {/* Cursor-reactive subtle optical specular reflection on helmet */}
              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 mix-blend-screen opacity-25"
                  style={{
                    background: 'radial-gradient(circle 140px at 50% 35%, rgba(255,255,255,0.22), transparent 72%)',
                    left: visorLightX,
                    top: visorLightY,
                    transform: 'translate(-50%, -50%)',
                    width: '280px',
                    height: '280px',
                  }}
                />
              )}
            </>
          ) : (
            <div className="w-full h-[300px] md:h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#171820]/60 to-[#08090D] border border-[#292A34]/50 p-6 text-center">
              <Cpu className="w-10 h-10 text-[#888A96] mb-3" strokeWidth={1.25} />
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#888A96]">
                Autonomous Neural Architecture
              </span>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* TECHNICAL ANNOTATIONS AROUND THE ROBOT — Positioned cleanly above robot (z-20) */}
      <motion.div
        style={prefersReduced ? undefined : { x: annotationTranslateX, y: annotationTranslateY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="hidden lg:block absolute inset-0 pointer-events-none z-20"
      >
        {/* 1. Upper-Left Helmet Crest: NEURAL SYSTEM */}
        <div className="hidden lg:flex items-center gap-2 absolute top-[17.5%] left-[52.5%]">
          <span className="font-mono text-[7px] tracking-[0.22em] uppercase text-[#888A96] whitespace-nowrap">
            {copy.neuralTag}
          </span>
          <svg
            width="38"
            height="16"
            viewBox="0 0 38 16"
            fill="none"
            className="text-[#888A96]/65 mt-1 overflow-visible"
            aria-hidden="true"
          >
            <motion.path
              d="M0 4H24L36 13"
              stroke="currentColor"
              strokeWidth="0.8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
            />
            <circle cx="36" cy="13" r="1.4" fill="#D8DAE6" />
          </svg>
        </div>

        {/* 2. Upper-Right Temple Node: ARTIFICIAL INTELLIGENCE */}
        <div className="absolute top-[25%] right-[5.8%] lg:right-[6.8%] flex items-center gap-2.5">
          <svg
            width="48"
            height="28"
            viewBox="0 0 48 28"
            fill="none"
            className="text-[#A8AAB8]/80 -mb-4 overflow-visible"
            aria-hidden="true"
          >
            <motion.path
              d="M2 26L16 12H48"
              stroke="currentColor"
              strokeWidth="0.9"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            />
            <circle cx="2" cy="26" r="1.75" fill="#F4F4F5" />
            {!prefersReduced && (
              <motion.circle
                cx="2"
                cy="26"
                r="4.5"
                stroke="#1716FF"
                strokeWidth="0.85"
                animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.85, 1.15, 0.85] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </svg>
          <span className="font-mono text-[8px] tracking-[0.22em] uppercase text-[#D8DAE6] whitespace-nowrap">
            {copy.aiTag}
          </span>
        </div>

        {/* 3. Mid-Right Neck/Jaw Node: DIGITAL INTELLIGENCE */}
        <div className="hidden lg:flex items-center gap-2 absolute top-[46%] right-[6.2%]">
          <svg
            width="40"
            height="14"
            viewBox="0 0 40 14"
            fill="none"
            className="text-[#888A96]/65 overflow-visible"
            aria-hidden="true"
          >
            <motion.path
              d="M2 10H24L38 4"
              stroke="currentColor"
              strokeWidth="0.8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.65 }}
            />
            <circle cx="2" cy="10" r="1.4" fill="#D8DAE6" />
          </svg>
          <span className="font-mono text-[7px] tracking-[0.22em] uppercase text-[#888A96] whitespace-nowrap">
            {copy.digitalTag}
          </span>
        </div>

        {/* 4. Lower-Left Chest Armor Node: 3D EMOTION */}
        <div className="absolute bottom-[28%] left-[52%] lg:left-[53.5%] flex items-center gap-2.5">
          <span className="font-mono text-[8px] tracking-[0.22em] uppercase text-[#D8DAE6] whitespace-nowrap">
            {copy.emotionTag}
          </span>
          <svg
            width="46"
            height="16"
            viewBox="0 0 46 16"
            fill="none"
            className="text-[#A8AAB8]/80 mt-1 overflow-visible"
            aria-hidden="true"
          >
            <motion.path
              d="M0 4H30L44 13"
              stroke="currentColor"
              strokeWidth="0.9"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
            <circle cx="44" cy="13" r="1.75" fill="#F4F4F5" />
          </svg>
        </div>

        {/* 5. Quiet System Status indicator cleanly placed in upper-right dark space */}
        <div className="hidden lg:flex items-center gap-2 absolute top-[11%] right-[6.8%]">
          <span className="w-1.5 h-1.5 bg-[#1716FF]" />
          <span className="font-mono text-[7px] tracking-[0.22em] uppercase text-[#747684] whitespace-nowrap">
            {copy.statusTag}
          </span>
        </div>
      </motion.div>

      {/* LEFT HERO EDITORIAL BLOCK — Aligned strictly to the 24.5% vertical grid line */}
      <div className="relative lg:absolute lg:left-[24.5%] lg:top-[22.5%] z-20 px-6 md:px-10 pt-6 pb-4 lg:p-0 order-1 lg:order-none">
        {/* Heading Lockup with Precision Vertical Electric Blue Accent Rectangle */}
        <div className="relative pl-[12px] sm:pl-[14px] lg:pl-[16px]">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            style={{ originY: 0 }}
            className="absolute left-0 -top-2.5 sm:-top-3.5 lg:-top-4 pointer-events-none"
          >
            <motion.div
              animate={prefersReduced ? undefined : { opacity: [0.92, 1, 0.92] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[28px] sm:w-[34px] lg:w-[38px] h-[76px] sm:h-[104px] lg:h-[124px] bg-[#1716FF] shadow-[0_0_26px_rgba(23,22,255,0.28)]"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
            className="relative font-tech text-[11px] sm:text-[12px] lg:text-[13px] font-normal tracking-[0.22em] uppercase text-[#F4F4F5] mb-2 sm:mb-2.5"
          >
            {copy.kicker}
          </motion.p>

          <FutureWordmark className="relative w-[240px] sm:w-[310px] lg:w-[365px] xl:w-[415px]" />
        </div>

        {/* Description with crisp vertical white indicator line on the 24.5% grid seam */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.34 }}
          className="mt-8 sm:mt-10 lg:mt-11 flex items-start"
        >
          <span
            aria-hidden="true"
            className="w-[1.5px] h-7 bg-[#F4F4F5] shrink-0 mt-0.5 mr-4 sm:mr-5"
          />
          <p className="text-[11px] sm:text-[11.5px] leading-[1.68] text-[#9A9CA8] max-w-[330px] font-light">
            {copy.description}
          </p>
        </motion.div>

        {/* Magnetic Outlined CTA Button: LET'S GO */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.44 }}
          className="mt-6 sm:mt-8 lg:mt-9"
        >
          <MagneticButton
            onClick={() => onNavigate('about')}
            className="w-[144px] sm:w-[154px] h-[40px] sm:h-[42px] border border-[#2C2D3A] bg-transparent hover:border-[#F4F4F5]/80 hover:bg-white/[0.04] transition-colors duration-200 flex items-center justify-center"
          >
            <span className="relative z-10 text-[9.5px] font-medium tracking-[0.22em] uppercase text-[#F4F4F5] whitespace-nowrap">
              {copy.cta}
            </span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* BOTTOM-RIGHT 3D-TILT GLASSMORPHIC INFORMATION PANEL (TECHNOLOGY & INNOVATION) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
        className="relative lg:absolute lg:bottom-0 lg:left-[55%] lg:right-[7.5%] z-20 grid grid-cols-1 sm:grid-cols-2 bg-[#161720]/58 backdrop-blur-md border-t border-l border-r border-white/[0.08] order-3 lg:order-none"
      >
        {/* Block 1: TECHNOLOGY */}
        <TiltGlassCard
          asButton
          tiltMax={3.5}
          onClick={() => onNavigate('technology')}
          className="border-b sm:border-b-0 sm:border-r border-[#292A34]/80"
        >
          <div className="px-6 py-4 md:px-6 md:py-5 lg:px-7 lg:py-5">
            <div className="flex items-center justify-between mb-1.5">
              <h2 className="text-[10px] lg:text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#F4F4F5]">
                {copy.techTitle}
              </h2>
              <span className="w-1.5 h-1.5 bg-[#1716FF]/75" aria-hidden="true" />
            </div>
            <p className="text-[10px] leading-[1.6] text-[#8E909C] font-light max-w-[205px]">
              {copy.techDesc}
            </p>
          </div>
        </TiltGlassCard>

        {/* Block 2: INNOVATION */}
        <TiltGlassCard
          asButton
          tiltMax={3.5}
          onClick={() => onNavigate('innovation')}
        >
          <div className="px-6 py-4 md:px-6 md:py-5 lg:px-7 lg:py-5">
            <div className="flex items-center justify-between mb-1.5">
              <h2 className="text-[10px] lg:text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#F4F4F5]">
                {copy.innovTitle}
              </h2>
              <span className="w-1.5 h-1.5 bg-white/30" aria-hidden="true" />
            </div>
            <p className="text-[10px] leading-[1.6] text-[#8E909C] font-light max-w-[205px]">
              {copy.innovDesc}
            </p>
          </div>
        </TiltGlassCard>
      </motion.div>
    </section>
  );
}
