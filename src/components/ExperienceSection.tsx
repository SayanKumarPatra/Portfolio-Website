import { Briefcase, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from './SketchAccents';

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
        <SectionHeading
          prefix={t.experience.titlePrefix}
          accent={t.experience.titleAccent}
          subtitle={t.experience.subtitle}
        />

        <div className="flex flex-col gap-3">
          {t.experience.items.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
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

        </div>
      </div>
    </section>
  );
}
