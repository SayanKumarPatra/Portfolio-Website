import { Award, BookOpen, Camera, FileSpreadsheet, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';

const SLOT_ICONS = [Camera, FileSpreadsheet, Award] as const;

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section id="education" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-primary)]/60"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)]">
              {t.education.titlePrefix}{' '}
              <span className="text-purple-accent">{t.education.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-primary)]/60"
            />
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">{t.education.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* Vertical Education Timeline */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-9 flex flex-col gap-3">
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-primary)]/60 to-[var(--border-subtle)]"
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
                        ? 'bg-[var(--accent-primary)] border-white dark:border-white shadow-sm'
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
                        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 pt-0.5">
                          {edu.status}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Dedicated College Journey Showcase Space (EIILM BCA) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-4"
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

            <div className="flex flex-col gap-2.5">
              {t.education.slots.map((slot, idx) => {
                const IconComponent = SLOT_ICONS[idx] ?? Award;
                return (
                  <div
                    key={slot.title}
                    className="surface-subtle rounded-xl p-3.5 flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0">
                      <IconComponent className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                        {slot.title}
                      </p>
                      <p className="text-[11px] sm:text-xs text-[var(--text-subtle)]">{slot.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
