import { Briefcase, CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { LeftSectionHeading } from './SketchAccents';

export function ExperienceSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        <LeftSectionHeading
          prefix={t.experience.titlePrefix}
          accent={t.experience.titleAccent}
        />

        <div className="flex flex-col border-t border-white/10">
          {t.experience.items.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                delay: prefersReducedMotion ? 0 : index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-3 border-b border-white/10 flex flex-col gap-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Briefcase className="w-4 h-4 text-[#C084FC] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-[15px] sm:text-base text-[var(--text-main)] leading-snug">
                      {exp.organization}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">{exp.role}</p>
                  </div>
                </div>

                <span className="self-start sm:self-auto pl-6.5 sm:pl-0 text-xs font-medium text-[#C084FC] whitespace-nowrap">
                  {exp.duration}
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 pl-6.5 sm:pl-7">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--text-main)] leading-snug"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#C084FC] shrink-0 mt-0.5"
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
