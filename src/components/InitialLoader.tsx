import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface InitialLoaderProps {
  assetUrls: string[];
  onComplete: () => void;
}

/**
 * Real asset-backed initial loader: waits for document.fonts.ready and preloads
 * primary hero media without artificial delays, smoothly transitioning into the frame.
 */
export function InitialLoader({ assetUrls, onComplete }: InitialLoaderProps) {
  const [progress, setProgress] = useState(12);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const totalTasks = assetUrls.length + 1;
    let completed = 0;

    const tick = () => {
      completed += 1;
      const pct = Math.min(100, Math.round((completed / totalTasks) * 100));
      if (!cancelled) {
        setProgress(pct);
        if (completed >= totalTasks) {
          window.setTimeout(() => {
            if (!cancelled) {
              setIsDone(true);
              window.setTimeout(() => {
                if (!cancelled) onComplete();
              }, 420);
            }
          }, 140);
        }
      }
    };

    // Task 1: Fonts
    if (document.fonts?.ready) {
      document.fonts.ready.then(tick).catch(tick);
    } else {
      tick();
    }

    // Task 2..N: Critical images
    assetUrls.forEach((src) => {
      const img = new Image();
      img.onload = tick;
      img.onerror = tick;
      img.src = src;
    });

    // Safety cap in case of slow network font stall
    const safety = window.setTimeout(() => {
      if (!cancelled && !isDone) {
        setProgress(100);
        setIsDone(true);
        window.setTimeout(() => {
          if (!cancelled) onComplete();
        }, 380);
      }
    }, 1800);

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
    };
  }, [assetUrls, onComplete, isDone]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="nev-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#08090D] flex flex-col items-center justify-center px-6 select-none"
          aria-live="polite"
          aria-label="Loading studio assets"
        >
          <div className="w-full max-w-[260px] flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-[16px] font-light tracking-[0.34em] text-[#F4F4F5] mb-6"
            >
              N:EV
            </motion.div>

            {/* Minimal animated horizontal progress line */}
            <div className="relative w-full h-px bg-[#242530] overflow-hidden mb-3">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[#1716FF]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
            </div>

            <div className="w-full flex items-center justify-between font-mono text-[9px] tracking-[0.22em] text-[#6E707D] tabular-nums">
              <span>INITIALIZING</span>
              <span>{String(progress).padStart(2, '0')}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
