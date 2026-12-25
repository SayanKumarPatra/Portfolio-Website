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
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { TechBrandIcon } from './TechBrandIcon';

const FOCUS_ICONS = {
  'web-dev': Code2,
  'full-stack': Database,
  'ai-vibe': Cpu,
  'graphic-design': Palette,
  content: PlaySquare,
  'problem-solving': Lightbulb,
} as const;

export function FocusShowcase() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<string>('web-dev');

  return (
    <section
      aria-label="What I Do and Tech Stack"
      className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-4 sm:gap-5">
        {/* What I Do Strip — Reference-Inspired Neon Icon Tiles */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#8B5CF6]/70"
            />
            <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-white whitespace-nowrap">
              {t.focusShowcase.whatIDoPrefix}{' '}
              <span className="text-purple-accent">{t.focusShowcase.whatIDoAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#3B82F6]/70"
            />
          </div>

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

        {/* Tech Stack Strip — Official Brand Icons of Verified Existing Skills */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#3B82F6]/70"
            />
            <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-white whitespace-nowrap">
              {t.focusShowcase.techStackPrefix}{' '}
              <span className="text-purple-accent">{t.focusShowcase.techStackAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#8B5CF6]/70"
            />
          </div>

          <div className="flex overflow-x-auto no-scrollbar gap-2.5 pb-1 md:flex-wrap md:justify-center md:overflow-visible md:gap-3">
            {PORTFOLIO_DATA.technicalSkills.map((skill, idx) => (
              <motion.a
                key={skill.name}
                href="#skills"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.25) }}
                className="shrink-0 w-[74px] sm:w-[82px] rounded-2xl bg-[rgba(14,12,48,0.78)] border border-[rgba(96,165,250,0.28)] hover:border-[rgba(192,132,252,0.68)] hover:-translate-y-0.5 transition-all duration-150 px-2 py-2 sm:py-2.5 flex flex-col items-center justify-center gap-1 shadow-[0_6px_18px_-8px_rgba(37,99,235,0.28)]"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[rgba(24,18,74,0.85)] border border-white/10 flex items-center justify-center">
                  <TechBrandIcon name={skill.iconKey} className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-[10.5px] sm:text-[11px] font-medium text-[var(--text-muted)] text-center leading-tight truncate max-w-full">
                  {skill.name}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
