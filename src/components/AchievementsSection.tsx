import { Award, Trophy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { LeftSectionHeading } from './SketchAccents';

export function AchievementsSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const visibleAchievements = t.achievements.items.filter((item) => !item.isPlaceholder);

  if (visibleAchievements.length === 0) return null;

  return (
    <section id="achievements" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        <LeftSectionHeading
          prefix={t.achievements.titlePrefix}
          accent={t.achievements.titleAccent}
        />

        <ul className="flex flex-col border-t border-white/10">
          {visibleAchievements.map((item, index) => (
            <motion.li
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                delay: prefersReducedMotion ? 0 : index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-2.5 sm:py-3 border-b border-white/10 flex items-start gap-2.5"
            >
              <div className="pt-0.5 shrink-0">
                {index === 0 ? (
                  <Trophy className="w-4 h-4 text-amber-300" aria-hidden="true" />
                ) : (
                  <Award className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />
                )}
              </div>

              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-[11px] font-medium text-[#C084FC]">{item.context}</span>
                <h3 className="font-display font-semibold text-sm sm:text-[15px] text-[var(--text-main)] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-snug">
                  {item.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
