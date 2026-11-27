import { motion, useReducedMotion } from 'motion/react';

interface FutureWordmarkProps {
  className?: string;
}

/**
 * Signature geometric stencil-cut vector wordmark with character-by-character entrance,
 * masked vertical reveals, and subtle animated baseline hairline.
 */
export function FutureWordmark({ className = '' }: FutureWordmarkProps) {
  const prefersReduced = useReducedMotion();

  const glyphTransition = (idx: number) =>
    prefersReduced
      ? { duration: 0 }
      : {
          duration: 0.65,
          delay: 0.12 + idx * 0.055,
          ease: [0.16, 1, 0.3, 1] as const,
        };

  return (
    <div className={`relative select-none ${className}`}>
      <h1 className="sr-only">FUTURE</h1>
      <svg
        viewBox="0 0 612 86"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full h-auto overflow-visible"
      >
        <defs>
          <clipPath id="future-mask">
            <rect x="0" y="0" width="612" height="78" />
          </clipPath>
        </defs>

        <g clipPath="url(#future-mask)">
          {/* F */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={glyphTransition(0)}
          >
            <path d="M4 72V8H61V13.6H9.8V72H4ZM25 37.2H55V42.8H25V37.2Z" fill="#F4F4F5" />
          </motion.g>

          {/* U (first) */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={glyphTransition(1)}
          >
            <rect x="108" y="8" width="5.8" height="40" fill="#F4F4F5" />
            <path
              d="M110.5 55.8C115 67.2 124.5 73.2 137 73.2C154.8 73.2 166.2 62 166.2 44.8V8H160.4V44.8C160.4 58.9 151.4 67.6 137 67.6C127.4 67.6 120.2 63 116.4 53.5L110.5 55.8Z"
              fill="#F4F4F5"
            />
          </motion.g>

          {/* T */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={glyphTransition(2)}
          >
            <rect x="208" y="8" width="60" height="5.6" fill="#F4F4F5" />
            <rect x="235.1" y="21.5" width="5.8" height="50.5" fill="#F4F4F5" />
          </motion.g>

          {/* U (second) */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={glyphTransition(3)}
          >
            <rect x="313" y="8" width="5.8" height="40" fill="#F4F4F5" />
            <path
              d="M315.5 55.8C320 67.2 329.5 73.2 342 73.2C359.8 73.2 371.2 62 371.2 44.8V8H365.4V44.8C365.4 58.9 356.4 67.6 342 67.6C332.4 67.6 325.2 63 321.4 53.5L315.5 55.8Z"
              fill="#F4F4F5"
            />
          </motion.g>

          {/* R */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={glyphTransition(4)}
          >
            <rect x="421" y="8" width="5.8" height="64" fill="#F4F4F5" />
            <path
              d="M435 8H457.5C470.5 8 479 15.8 479 27C479 38.2 470.5 46 457.5 46H435V40.4H457C467 40.4 473.2 35.1 473.2 27C473.2 18.9 467 13.6 457 13.6H435V8Z"
              fill="#F4F4F5"
            />
            <path d="M454.5 48.2L480.5 72H471.5L446.5 49L454.5 48.2Z" fill="#F4F4F5" />
          </motion.g>

          {/* E — three detached horizontal bars */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={glyphTransition(5)}
          >
            <rect x="534" y="8" width="56" height="5.6" fill="#F4F4F5" />
            <rect x="534" y="37.2" width="56" height="5.6" fill="#F4F4F5" />
            <rect x="534" y="66.4" width="56" height="5.6" fill="#F4F4F5" />
          </motion.g>
        </g>

        {/* Subtle precision baseline hairline sweeping cleanly underneath */}
        <motion.line
          x1="4"
          y1="84"
          x2="590"
          y2="84"
          stroke="rgba(244,244,245,0.12)"
          strokeWidth="0.75"
          initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.05, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}
