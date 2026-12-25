import { Award, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from './SketchAccents';

export function AchievementsSection() {
  const { t } = useLanguage();
  const visibleAchievements = t.achievements.items.filter((item) => !item.isPlaceholder);

  if (visibleAchievements.length === 0) return null;

  return (
    <section id="achievements" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
        <SectionHeading
          prefix={t.achievements.titlePrefix}
          accent={t.achievements.titleAccent}
          subtitle={t.achievements.subtitle}
        />

        <div
          className={`grid grid-cols-1 ${
            visibleAchievements.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          } gap-3 sm:gap-3.5 lg:gap-4`}
        >
          {visibleAchievements.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card-interactive rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center">
                {index === 0 ? (
                  <Trophy className="w-5 h-5 text-amber-300" aria-hidden="true" />
                ) : (
                  <Award className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
                )}
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-medium text-[var(--accent-text)]">
                  {item.context}
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-main)] leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
