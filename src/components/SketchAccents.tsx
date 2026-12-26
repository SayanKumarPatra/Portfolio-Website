import { motion, useReducedMotion } from 'motion/react';

interface SketchDividerProps {
  className?: string;
}

/**
 * Subtle hand-sketched underline accent honoring the "From Kanchichak to Code" identity
 * without adding clutter over the dark purple-blue neon palette.
 */
export function SketchUnderline({ className = 'w-20 h-2' }: SketchDividerProps) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 8.5C28 3.5 64 10.5 117 4.5"
        stroke="url(#sketchStrokeGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 0"
      />
      <path
        d="M14 10.5C45 6.8 82 11.2 108 7.5"
        stroke="rgba(192,132,252,0.42)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="sketchStrokeGrad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#C084FC" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.35" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Centered section heading with subtle hand-sketch rail accents.
 */
export function SectionHeading({
  prefix,
  accent,
  subtitle,
}: {
  prefix: string;
  accent: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col items-center text-center gap-1">
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <span
          aria-hidden="true"
          className="w-8 sm:w-16 h-[1px] border-b border-dashed border-[#A855F7]/55"
        />
        <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)] text-balance">
          {prefix} <span className="text-purple-accent">{accent}</span>
        </h2>
        <span
          aria-hidden="true"
          className="w-8 sm:w-16 h-[1px] border-b border-dashed border-[#60A5FA]/55"
        />
      </div>
      <SketchUnderline className="w-24 h-2.5 opacity-80" />
      {subtitle && (
        <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-2xl">{subtitle}</p>
      )}
    </div>
  );
}

/**
 * Compact left-aligned section heading (20–24px mobile) with a short horizontal accent line
 * and subtle reduced-motion-safe fade-up reveal.
 */
export function LeftSectionHeading({
  prefix,
  accent,
  rightSlot,
}: {
  prefix: string;
  accent: string;
  rightSlot?: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <h2 className="font-display font-bold text-[20px] sm:text-2xl text-[var(--text-main)] leading-tight truncate">
          {prefix} <span className="text-purple-accent">{accent}</span>
        </h2>
        <span
          aria-hidden="true"
          className="h-[2px] w-8 sm:w-12 rounded-full bg-gradient-to-r from-[#A855F7] to-[#60A5FA]/50 shrink-0"
        />
      </div>
      {rightSlot}
    </motion.div>
  );
}
