import { Code2, Cpu, Palette, PlaySquare } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';

const FOCUS_ICONS = {
  'web-dev': Code2,
  'ai-vibe': Cpu,
  'graphic-design': Palette,
  content: PlaySquare,
} as const;

/**
 * What I Do section (#4): compact left-aligned 4-item list.
 * Each item has a small icon on the left and a subtle underline strictly beneath the text column.
 */
export function FocusShowcase() {
  const { language, t } = useLanguage();
  const items = EXTRA_LABELS[language].whatIDoList;

  return (
    <section
      id="what-i-do"
      aria-label="What I Do"
      className="pt-2 pb-2 sm:pt-3 sm:pb-3 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-2 sm:gap-2.5">
        <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-[var(--text-main)] text-left leading-tight">
          {t.focusShowcase.whatIDoPrefix}{' '}
          <span className="text-purple-accent">{t.focusShowcase.whatIDoAccent}</span>
        </h2>

        <ul className="flex flex-col">
          {items.map((item, idx) => {
            const IconComponent = FOCUS_ICONS[item.id];
            const isLast = idx === items.length - 1;

            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="flex items-start gap-3 sm:gap-3.5"
              >
                <div className="pt-2.5 sm:pt-3 shrink-0">
                  <IconComponent
                    className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#C084FC]"
                    aria-hidden="true"
                  />
                </div>

                {/* Underline starts strictly beneath the text, leaving the icon column clean */}
                <div
                  className={`flex-1 py-2 sm:py-2.5 ${
                    isLast ? '' : 'border-b border-purple-300/18'
                  }`}
                >
                  <h3 className="text-[13.5px] sm:text-[15px] font-semibold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11.5px] sm:text-[13px] text-[var(--text-muted)] leading-snug mt-0.5">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
