import { BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { LeftSectionHeading } from './SketchAccents';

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
  const prefersReducedMotion = useReducedMotion();
  const labels = EXTRA_LABELS[language].educationAndResults;

  const visibleResults = t.results.items
    .map((item) => ({
      ...item,
      rows: item.rows.filter((row) => !isPlaceholderResultValue(row.value, row.isOngoing)),
    }))
    .filter((item) => item.rows.length > 0);

  return (
    <section id="education" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        <LeftSectionHeading
          prefix={labels.titlePrefix}
          accent={labels.titleAccent}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start">
          {/* Compact Education Timeline with subtle dashed rail */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-7 flex flex-col border-t border-white/10 lg:border-t-0">
            <div
              aria-hidden="true"
              className="sketch-rail absolute left-[7px] sm:left-[9px] top-3.5 bottom-3.5"
            />

            {t.education.timeline.map((edu, index) => {
              const isCurrent = Boolean(edu.status);
              const iconType = PORTFOLIO_DATA.educationTimeline[index]?.icon ?? 'book';
              const isLast = index === t.education.timeline.length - 1;
              return (
                <motion.div
                  key={edu.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                    delay: prefersReducedMotion ? 0 : index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative py-2.5 sm:py-3 flex items-start gap-2.5 ${
                    isLast ? '' : 'border-b border-white/10'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[24px] top-3.5 w-3.5 h-3.5 rounded-full border-2 ${
                      isCurrent
                        ? 'bg-[var(--accent-primary)] border-white'
                        : 'bg-[var(--canvas-bg)] border-[var(--accent-primary)]/65'
                    }`}
                  />

                  <div className="pt-0.5 shrink-0">
                    {iconType === 'graduation' ? (
                      <GraduationCap className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />
                    ) : (
                      <BookOpen className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />
                    )}
                  </div>

                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="font-display font-semibold text-sm sm:text-[15px] text-[var(--text-main)] leading-snug">
                      {edu.institution}
                    </h3>
                    <p className="text-xs font-medium text-[#C084FC]">{edu.level}</p>
                    <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-snug">{edu.details}</p>
                    {edu.status && (
                      <p className="text-xs font-semibold text-emerald-300 pt-0.5">{edu.status}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Current College Journey & Verified Academic Status (#results anchor kept) */}
          <motion.div
            id="results"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-6 flex flex-col gap-2.5 scroll-mt-24"
          >
            <div className="flex flex-col gap-0.5 pb-2 border-b border-white/10">
              <span className="text-[11px] font-semibold text-[#C084FC]">
                {t.education.collegeHubKicker}
              </span>
              <h3 className="font-display font-semibold text-[15px] sm:text-base text-[var(--text-main)] leading-snug">
                {t.common.collegeName}
              </h3>
              <p className="text-xs text-[var(--text-muted)]">{t.education.collegeHubMeta}</p>
            </div>

            {visibleResults.length > 0 && (
              <div className="flex flex-col gap-2">
                <p className="text-[11px] font-semibold text-[#C084FC]">{labels.resultsHeading}</p>
                {visibleResults.map((result) => (
                  <div key={result.id} className="flex flex-col gap-1.5">
                    <div>
                      <p className="text-xs sm:text-[13px] font-semibold text-[var(--text-main)]">
                        {result.level}
                      </p>
                      {result.stream && (
                        <p className="text-[11px] text-[var(--text-muted)]">{result.stream}</p>
                      )}
                    </div>
                    <div className="flex flex-col divide-y divide-white/10 border-t border-white/10">
                      {result.rows.map((row) => (
                        <div
                          key={row.label}
                          className="py-1.5 flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="inline-flex items-center gap-1.5 text-[var(--text-main)] font-medium min-w-0">
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-300 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="truncate">{row.label}</span>
                          </span>
                          <span
                            className={`text-right shrink-0 ${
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
