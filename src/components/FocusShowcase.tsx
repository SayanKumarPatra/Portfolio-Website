import {
  Code2,
  Cpu,
  Database,
  Lightbulb,
  Palette,
  PlaySquare,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from './SketchAccents';

const FOCUS_ICONS = {
  'web-dev': Code2,
  'full-stack': Database,
  'ai-vibe': Cpu,
  'graphic-design': Palette,
  content: PlaySquare,
  'problem-solving': Lightbulb,
} as const;

/**
 * What I Do section (#4).
 * Tech Stack was merged into the unified Skills section (#5) to avoid duplication.
 */
export function FocusShowcase() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<string>('web-dev');

  return (
    <section
      id="what-i-do"
      aria-label="What I Do"
      className="pt-2.5 pb-4 sm:pt-3 sm:pb-5 lg:pt-4 lg:pb-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-3.5 sm:gap-4">
        <SectionHeading
          prefix={t.focusShowcase.whatIDoPrefix}
          accent={t.focusShowcase.whatIDoAccent}
        />

        <div className="flex overflow-x-auto no-scrollbar gap-2.5 pb-1 md:grid md:grid-cols-6 md:overflow-visible md:gap-3">
          {t.focusShowcase.items.map((item, idx) => {
            const IconComponent =
              FOCUS_ICONS[item.id as keyof typeof FOCUS_ICONS] ?? Code2;
            const isActive = activeId === item.id;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                className={`shrink-0 w-[92px] sm:w-[108px] md:w-auto min-h-[78px] sm:min-h-[84px] rounded-2xl px-2 py-2.5 flex flex-col items-center justify-center text-center gap-1.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
                  isActive
                    ? 'focus-tile-active text-white -translate-y-0.5'
                    : 'bg-[rgba(18,14,56,0.72)] border border-[rgba(139,92,246,0.28)] text-[var(--text-muted)] hover:border-[rgba(192,132,252,0.62)] hover:text-white'
                }`}
              >
                <IconComponent
                  className={`w-6 h-6 shrink-0 ${
                    isActive ? 'text-white' : 'text-[#C4B5FD]'
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[11px] sm:text-xs font-semibold leading-tight">
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
