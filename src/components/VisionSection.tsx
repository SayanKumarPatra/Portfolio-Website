import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { LeftSectionHeading } from './SketchAccents';

const AUTO_SLIDE_INTERVAL_MS = 8000;
const MANUAL_PAUSE_DURATION_MS = 16000;

const STAGE_LABELS = {
  en: ['Past', 'Present', 'Future'],
  bn: ['অতীত', 'বর্তমান', 'ভবিষ্যৎ'],
  hi: ['अतीत', 'वर्तमान', 'भविष्य'],
} as const;

export function VisionSection() {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const pillars = t.vision.pillars;
  const total = pillars.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimerRef = useRef<number | null>(null);

  const labels = STAGE_LABELS[language] ?? STAGE_LABELS.en;

  const clearPauseTimer = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }, []);

  // Auto-advance every 8 seconds unless temporarily paused after manual selection
  useEffect(() => {
    if (isPaused || total <= 1) return undefined;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isPaused, total]);

  useEffect(() => clearPauseTimer, [clearPauseTimer]);

  const handleSelect = useCallback(
    (index: number) => {
      setActiveIndex(index);
      setIsPaused(true);
      clearPauseTimer();
      pauseTimerRef.current = window.setTimeout(() => {
        setIsPaused(false);
        pauseTimerRef.current = null;
      }, MANUAL_PAUSE_DURATION_MS);
    },
    [clearPauseTimer]
  );

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleSelect((index + 1) % total);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handleSelect((index - 1 + total) % total);
    }
  };

  const activePillar = pillars[activeIndex] ?? pillars[0];
  if (!activePillar) return null;

  return (
    <section id="vision" className="py-2 sm:py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-2 sm:gap-2.5">
        <LeftSectionHeading
          prefix={t.vision.titlePrefix}
          accent={t.vision.titleAccent}
        />

        {/* Realistic Ultra-Slim LED TV */}
        <div className="w-full relative">
          {/* Outer TV Bezel */}
          <div className="relative rounded-[4px] sm:rounded-[5px] bg-gradient-to-b from-[#343742] via-[#121319] to-[#0a0b0f] p-[2.5px] sm:p-[3px] pb-[8px] sm:pb-[10px] border-t border-x border-[#595d6b]/45 border-b border-b-[#9a9ea8]/45 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.85)]">
            {/* Inner OLED Screen */}
            <div className="relative overflow-hidden rounded-[2px] bg-gradient-to-br from-[#170c32] via-[#0e0721] to-[#080412] border border-black/80 flex flex-col">
              {/* Subtle glass sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.032)_0%,transparent_36%,rgba(168,85,247,0.02)_100%)]"
              />

              {/* Vision Content Area */}
              <div
                role="tabpanel"
                id={`vision-tv-panel-${activeIndex}`}
                aria-labelledby={`vision-tv-tab-${activeIndex}`}
                aria-live="polite"
                className="relative z-10 px-4 sm:px-8 md:px-10 pt-3.5 sm:pt-6 pb-3 sm:pb-5 min-h-[122px] sm:min-h-[154px] md:min-h-[168px] flex flex-col justify-center"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${language}-${activeIndex}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-col gap-1 sm:gap-1.5"
                  >
                    <span className="text-[11px] sm:text-[13px] md:text-sm font-semibold text-[#C084FC] tracking-[0.01em] leading-snug">
                      {activePillar.step}
                    </span>

                    <h3 className="font-display font-bold text-[15.5px] sm:text-[22px] md:text-[26px] text-white leading-tight tracking-[-0.01em]">
                      {activePillar.title}
                    </h3>

                    <p className="text-[12.5px] sm:text-[15px] md:text-[16.5px] text-white/85 leading-[1.45] sm:leading-[1.5] max-w-[58ch]">
                      {activePillar.text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Integrated Bottom Control Bar INSIDE TV Screen */}
              <div
                role="tablist"
                aria-label="Vision timeline"
                className="relative z-10 border-t border-white/[0.08] bg-black/20 px-3 sm:px-6 py-2 sm:py-2.5 flex items-center justify-center gap-4 sm:gap-8"
              >
                {pillars.map((pillar, index) => {
                  const isActive = index === activeIndex;
                  const label = labels[index] ?? pillar.step;
                  return (
                    <div key={pillar.step} className="flex items-center gap-4 sm:gap-8">
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="h-3 sm:h-3.5 w-px bg-white/25 shrink-0"
                        />
                      )}
                      <button
                        type="button"
                        role="tab"
                        id={`vision-tv-tab-${index}`}
                        aria-selected={isActive}
                        aria-controls={`vision-tv-panel-${index}`}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => handleSelect(index)}
                        onKeyDown={(e) => handleTabKeyDown(e, index)}
                        className={`relative pb-1 text-xs sm:text-[14px] md:text-[15px] leading-none tracking-[0.01em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A855F7] rounded-sm whitespace-nowrap ${
                          isActive
                            ? 'text-[#D8B4FE] font-semibold'
                            : 'text-white/70 hover:text-white font-medium'
                        }`}
                      >
                        <span>{label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="vision-tv-active-underline"
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.22,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            aria-hidden="true"
                            className="absolute left-0 right-0 -bottom-[2px] h-[2px] sm:h-[2.5px] rounded-full bg-gradient-to-r from-[#A855F7] to-[#C084FC]"
                          />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tiny Centered Power Indicator LED inside TV Chin */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 bottom-[3px] sm:bottom-[3.5px] w-[5px] h-[2px] rounded-full bg-white/85"
            />
          </div>

          {/* Realistic Low-Profile Angled LED TV Stand Feet */}
          <div
            aria-hidden="true"
            className="flex items-start justify-between px-[7%] sm:px-[7.5%] pointer-events-none select-none"
          >
            <svg
              viewBox="0 0 28 14"
              className="w-5 sm:w-7 h-2.5 sm:h-3.5 text-[#3b3e48] -mt-[1px]"
              fill="none"
            >
              <defs>
                <linearGradient id="tv-leg-left" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1b1c22" />
                  <stop offset="55%" stopColor="#585b66" />
                  <stop offset="100%" stopColor="#262830" />
                </linearGradient>
              </defs>
              <path d="M18 0 L24 0 L8 13 L1 12.5 Z" fill="url(#tv-leg-left)" />
              <ellipse cx="5" cy="13.2" rx="4.5" ry="0.8" fill="rgba(0,0,0,0.55)" />
            </svg>

            <svg
              viewBox="0 0 28 14"
              className="w-5 sm:w-7 h-2.5 sm:h-3.5 text-[#3b3e48] -mt-[1px]"
              fill="none"
            >
              <defs>
                <linearGradient id="tv-leg-right" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1b1c22" />
                  <stop offset="55%" stopColor="#585b66" />
                  <stop offset="100%" stopColor="#262830" />
                </linearGradient>
              </defs>
              <path d="M10 0 L4 0 L20 13 L27 12.5 Z" fill="url(#tv-leg-right)" />
              <ellipse cx="23" cy="13.2" rx="4.5" ry="0.8" fill="rgba(0,0,0,0.55)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
