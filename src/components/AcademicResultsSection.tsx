import { FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function AcademicResultsSection() {
  const { t } = useLanguage();

  return (
    <section id="results" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-primary)]/60"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)]">
              {t.results.titlePrefix}{' '}
              <span className="text-purple-accent">{t.results.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-primary)]/60"
            />
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">{t.results.subtitle}</p>
        </div>

        {/* 3 Result Cards (Honest Slots, Zero Fabricated Marks) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5">
          {t.results.items.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-main)] leading-snug">
                    {result.level}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-snug">
                    {result.institution}
                  </p>
                  {result.stream && (
                    <p className="text-[11px] font-medium text-[var(--accent-text)] mt-1">
                      {result.stream}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2 border-t border-[var(--border-subtle)]">
                {result.rows.map((row) => (
                  <div
                    key={row.label}
                    className="surface-subtle rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-medium text-[var(--text-main)]">{row.label}</span>
                    <span
                      className={`text-right ${
                        row.isOngoing
                          ? 'text-emerald-700 dark:text-emerald-300 font-semibold'
                          : 'text-[var(--text-subtle)]'
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
