import { Github, GraduationCap, Layers, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { SocialIconsRow } from './SocialIconsRow';

interface StatsBarProps {
  repoCount: number;
  loadingRepos: boolean;
}

export function StatsBar({ repoCount, loadingRepos }: StatsBarProps) {
  const { t } = useLanguage();
  const totalSkillsCount =
    PORTFOLIO_DATA.technicalSkills.length + PORTFOLIO_DATA.professionalSkills.length;
  const featuredCount = PORTFOLIO_DATA.featuredProjects.length;

  const stats = [
    {
      icon: Github,
      value: loadingRepos
        ? `${featuredCount}+`
        : repoCount > 0
          ? `${repoCount}`
          : `${featuredCount}+`,
      label: repoCount > 0 ? t.stats.githubRepos : t.stats.projects,
    },
    {
      icon: Layers,
      value: `${totalSkillsCount}`,
      label: t.stats.skills,
    },
    {
      icon: GraduationCap,
      value: t.stats.degreeShort,
      label: t.stats.semester,
    },
    {
      icon: Trophy,
      value: `${featuredCount}`,
      label: t.stats.featuredProjects,
    },
  ];

  return (
    <section
      aria-label="Quick Profile Overview"
      className="relative z-20 -mt-4 sm:-mt-5 pb-1.5 sm:pb-2 px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-2.5 sm:gap-3"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-5xl mx-auto rounded-2xl bg-[linear-gradient(135deg,rgba(32,20,88,0.82)_0%,rgba(16,14,56,0.9)_50%,rgba(20,28,84,0.82)_100%)] border border-[rgba(139,92,246,0.38)] shadow-[0_12px_34px_-12px_rgba(4,3,22,0.85),0_0_24px_-10px_rgba(59,130,246,0.35)] backdrop-blur-xl grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[rgba(168,85,247,0.2)] overflow-hidden"
      >
        {stats.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.label}
              className="px-2.5 py-2.5 sm:px-4 sm:py-3 flex flex-col items-center justify-center text-center gap-0.5"
            >
              <IconComponent
                className="w-4 h-4 sm:w-5 sm:h-5 text-[#C4B5FD] mb-0.5"
                aria-hidden="true"
              />
              <span className="font-display font-bold text-lg sm:text-2xl text-white tabular-nums leading-tight">
                {item.value}
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-[var(--text-muted)] leading-snug">
                {item.label}
              </span>
            </div>
          );
        })}
      </motion.div>

      <SocialIconsRow size="sm" colored />
    </section>
  );
}
