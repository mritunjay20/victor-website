import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const prefersReduced = useReducedMotion();

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  const springX = useSpring(cursorX, { stiffness: 460, damping: 32 });
  const springY = useSpring(cursorY, { stiffness: 460, damping: 32 });

  const glowX = useSpring(cursorX, { stiffness: 120, damping: 28 });
  const glowY = useSpring(cursorY, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setIsPointerFine(media.matches);
    if (!media.matches || prefersReduced) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('button, a, input, textarea, select, [role="button"]')
      );
      setIsInteractive(interactive);
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, [cursorX, cursorY, prefersReduced]);

  if (!isPointerFine || prefersReduced || !visible) return null;

  return (
    <>
      {/* Cursor-following ultra-subtle studio ambient light */}
      <motion.div
        aria-hidden="true"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(23, 22, 255, 0.08) 0%, rgba(160, 165, 200, 0.04) 38%, transparent 70%)',
        }}
        className="fixed top-0 left-0 z-10 pointer-events-none w-[340px] h-[340px] rounded-full"
      />

      {/* Minimal precision cursor ring + core dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isInteractive ? 1.85 : 1,
          opacity: isInteractive ? 0.9 : 0.5,
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 z-50 pointer-events-none w-5 h-5 rounded-full border border-[#F4F4F5]/65 flex items-center justify-center mix-blend-difference"
      >
        <span className="w-[2.5px] h-[2.5px] rounded-full bg-[#F4F4F5]" />
      </motion.div>
    </>
  );
}
