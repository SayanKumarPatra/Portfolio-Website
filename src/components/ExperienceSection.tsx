import { Briefcase, CheckCircle2, FolderPlus } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-primary)]/60"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)]">
              {t.experience.titlePrefix}{' '}
              <span className="text-purple-accent">{t.experience.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-primary)]/60"
            />
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">{t.experience.subtitle}</p>
        </div>

        <div className="flex flex-col gap-3.5 sm:gap-4">
          {t.experience.items.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0">
                    <Briefcase className="w-6 h-6 text-[var(--accent-text)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-main)]">
                      {exp.organization}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)]">{exp.role}</p>
                  </div>
                </div>

                <span className="self-start sm:self-auto text-xs font-semibold text-[var(--accent-text)]">
                  {exp.duration}
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Extensible Other Experiences Card */}
          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0">
              <FolderPlus className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-base text-[var(--text-main)]">
                {t.experience.otherTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                {t.experience.otherDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
