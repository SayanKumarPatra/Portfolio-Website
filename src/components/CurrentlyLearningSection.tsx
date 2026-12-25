import { BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { SectionHeading } from './SketchAccents';

/**
 * Currently Learning section (#6).
 * Stays cleanly hidden until real learning topics are provided in PORTFOLIO_DATA.currentlyLearning.
 */
export function CurrentlyLearningSection() {
  const { language } = useLanguage();
  const labels = EXTRA_LABELS[language].currentlyLearning;
  const items = PORTFOLIO_DATA.currentlyLearning;

  if (items.length === 0) {
    return null;
  }

  return (
    <section id="learning" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
        <SectionHeading
          prefix={labels.titlePrefix}
          accent={labels.titleAccent}
          subtitle={labels.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5 lg:gap-4">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              className="glass-card-interactive rounded-2xl p-4 flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex flex-col gap-1">
                <h3 className="font-display font-bold text-base text-[var(--text-main)] leading-snug">
                  {item.name}
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.focus}</p>
                {item.status && (
                  <span className="self-start sketch-badge rounded-full px-2 py-0.5 text-[10.5px] font-medium text-[var(--accent-text)] mt-0.5">
                    {item.status}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
