import {
  Award,
  Code2,
  Lightbulb,
  Megaphone,
  MessageSquare,
  Mic,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { TechBrandIcon } from './TechBrandIcon';

function ProSkillIcon({
  icon,
}: {
  icon: 'megaphone' | 'message' | 'users' | 'award' | 'mic' | 'lightbulb';
}) {
  const cls = 'w-5 h-5 text-[var(--accent-text)] shrink-0';
  switch (icon) {
    case 'megaphone':
      return <Megaphone className={cls} aria-hidden="true" />;
    case 'message':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'mic':
      return <Mic className={cls} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-primary)]/60"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)]">
              {t.skills.titlePrefix}{' '}
              <span className="text-purple-accent">{t.skills.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-primary)]/60"
            />
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">{t.skills.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Technical Skills Panel with Official SVG Technology Brand Icons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--border-subtle)]">
              <Code2 className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
              <h3 className="font-display font-bold text-lg text-[var(--text-main)]">
                {t.skills.technicalPrefix}{' '}
                <span className="text-purple-accent">{t.skills.technicalAccent}</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3">
              {PORTFOLIO_DATA.technicalSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="surface-subtle rounded-xl hover:border-[var(--border-strong)] transition-colors p-3 flex flex-col items-center justify-center text-center gap-2"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--surface-elevated-bg)] border border-[var(--border-subtle)] flex items-center justify-center shadow-xs">
                    <TechBrandIcon name={skill.iconKey} className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold text-[var(--text-main)] leading-tight">
                    {skill.name}
                  </span>
                  <span className="text-[10px] text-[var(--text-subtle)] leading-tight">
                    {t.skills.techCategories[skill.categoryKey]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Professional Skills Panel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--border-subtle)]">
              <Users className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
              <h3 className="font-display font-bold text-lg text-[var(--text-main)]">
                {t.skills.professionalPrefix}{' '}
                <span className="text-purple-accent">{t.skills.professionalAccent}</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5 sm:gap-3">
              {t.skills.professionalItems.map((skill) => (
                <div
                  key={skill.name}
                  className="surface-subtle rounded-xl hover:border-[var(--border-strong)] transition-colors p-3.5 flex flex-col items-center justify-center text-center gap-1.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center">
                    <ProSkillIcon icon={skill.icon} />
                  </div>
                  <span className="text-xs font-semibold text-[var(--text-main)] leading-tight">
                    {skill.name}
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)] leading-snug">
                    {skill.detail}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
