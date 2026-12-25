import { BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { SectionHeading } from './SketchAccents';

/**
 * Checks whether an academic result row contains placeholder text rather than real marks or ongoing status.
 */
function isPlaceholderResultValue(value: string, isOngoing?: boolean): boolean {
  if (isOngoing) return false;
  const normalized = value.trim().toLowerCase();
  return (
    !normalized ||
    normalized.includes('to be added') ||
    normalized.includes('slot ready') ||
    normalized.includes('ready to add') ||
    normalized.includes('যুক্ত করা হবে') ||
    normalized.includes('আপলোডের জন্য') ||
    normalized.includes('जोड़ा जाएगा') ||
    normalized.includes('अपलोड के लिए')
  );
}

export function EducationSection() {
  const { language, t } = useLanguage();
  const labels = EXTRA_LABELS[language].educationAndResults;

  // Keep only results with at least one verified mark or ongoing status (zero empty placeholders).
  const visibleResults = t.results.items
    .map((item) => ({
      ...item,
      rows: item.rows.filter((row) => !isPlaceholderResultValue(row.value, row.isOngoing)),
    }))
    .filter((item) => item.rows.length > 0);

  return (
    <section id="education" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
        <SectionHeading
          prefix={labels.titlePrefix}
          accent={labels.titleAccent}
          subtitle={labels.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
          {/* Vertical Education Timeline with subtle dashed sketch rail */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-9 flex flex-col gap-3">
            <div
              aria-hidden="true"
              className="sketch-rail absolute left-[11px] sm:left-[15px] top-4 bottom-4"
            />

            {t.education.timeline.map((edu, index) => {
              const isCurrent = Boolean(edu.status);
              const iconType = PORTFOLIO_DATA.educationTimeline[index]?.icon ?? 'book';
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[29px] top-6 w-4 h-4 rounded-full border-2 ${
                      isCurrent
                        ? 'bg-[var(--accent-primary)] border-white shadow-sm'
                        : 'bg-[var(--canvas-bg)] border-[var(--accent-primary)]/60'
                    }`}
                  />

                  <div
                    className={`rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4 ${
                      isCurrent
                        ? 'glass-card border-[var(--border-strong)]'
                        : 'glass-card-interactive'
                    }`}
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[var(--accent-primary)] flex items-center justify-center shrink-0">
                      {iconType === 'graduation' ? (
                        <GraduationCap className="w-5 h-5 text-white" aria-hidden="true" />
                      ) : (
                        <BookOpen className="w-5 h-5 text-white" aria-hidden="true" />
                      )}
                    </div>

                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-display font-bold text-sm sm:text-base text-[var(--text-main)] leading-snug">
                        {edu.institution}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[var(--accent-text)]">
                        {edu.level}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        {edu.details}
                      </p>
                      {edu.status && (
                        <p className="text-xs font-semibold text-emerald-300 pt-0.5">
                          {edu.status}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: EIILM Hub + Verified Academic Results (keeps #results anchor alive) */}
          <motion.div
            id="results"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-4 scroll-mt-24"
          >
            <div className="flex flex-col gap-1 pb-3 border-b border-[var(--border-subtle)]">
              <span className="text-xs font-semibold text-[var(--accent-text)]">
                {t.education.collegeHubKicker}
              </span>
              <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-main)] leading-snug">
                {t.common.collegeName}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                {t.education.collegeHubMeta}
              </p>
            </div>

            {visibleResults.length > 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold text-[var(--accent-text)]">
                  {labels.resultsHeading}
                </p>
                {visibleResults.map((result) => (
                  <div
                    key={result.id}
                    className="surface-subtle rounded-xl p-3.5 flex flex-col gap-2"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                        {result.level}
                      </p>
                      {result.stream && (
                        <p className="text-[11px] text-[var(--text-muted)]">{result.stream}</p>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {result.rows.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-2 text-xs pt-1.5 border-t border-[var(--border-subtle)]"
                        >
                          <span className="inline-flex items-center gap-1.5 text-[var(--text-main)] font-medium">
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-300 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{row.label}</span>
                          </span>
                          <span
                            className={`text-right ${
                              row.isOngoing
                                ? 'text-emerald-300 font-semibold'
                                : 'text-[var(--text-main)] font-semibold'
                            }`}
                          >
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
