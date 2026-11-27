import { useRef, useState, MouseEvent, ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';

interface TiltGlassCardProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  asButton?: boolean;
  tiltMax?: number;
}

export function TiltGlassCard({
  children,
  onClick,
  className = '',
  asButton = false,
  tiltMax = 4,
}: TiltGlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothX = useSpring(normX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(normY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [tiltMax, -tiltMax]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-tiltMax, tiltMax]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    normX.set(px - 0.5);
    normY.set(py - 0.5);
    setGlowPos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    normX.set(0);
    normY.set(0);
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  const innerContent = (
    <>
      {/* Subtle glass specular reflection tracking pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glowPos.active && !prefersReduced ? 1 : 0,
          background: `radial-gradient(240px circle at ${glowPos.x}% ${glowPos.y}%, rgba(255,255,255,0.065), transparent 70%)`,
        }}
      />
      {children}
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReduced
          ? undefined
          : {
              perspective: 900,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative ${className}`}
    >
      {asButton ? (
        <button
          type="button"
          onClick={onClick}
          className="relative w-full h-full text-left cursor-pointer focus-visible:outline-1 focus-visible:outline-[#1716FF]"
        >
          {innerContent}
        </button>
      ) : (
        innerContent
      )}
    </motion.div>
  );
}
