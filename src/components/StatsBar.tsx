import { Code2, GraduationCap, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { SocialIconsRow } from './SocialIconsRow';

interface StatsBarProps {
  repoCount: number;
  loadingRepos: boolean;
}

export function StatsBar({ repoCount, loadingRepos }: StatsBarProps) {
  const totalSkillsCount =
    PORTFOLIO_DATA.technicalSkills.length + PORTFOLIO_DATA.professionalSkills.length;

  const stats = [
    {
      icon: Code2,
      value: loadingRepos
        ? `${PORTFOLIO_DATA.featuredProjects.length}+`
        : repoCount > 0
          ? `${repoCount}`
          : `${PORTFOLIO_DATA.featuredProjects.length}+`,
      label: repoCount > 0 ? 'GitHub Repos' : 'Projects',
    },
    {
      icon: Layers,
      value: `${totalSkillsCount}`,
      label: 'Skills',
    },
    {
      icon: GraduationCap,
      value: 'BCA',
      label: PORTFOLIO_DATA.owner.semester,
    },
  ];

  return (
    <section
      aria-label="Quick Profile Overview"
      className="relative z-20 -mt-5 sm:-mt-6 pb-3 sm:pb-5 px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-3.5"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-4xl mx-auto glass-card rounded-2xl grid grid-cols-3 divide-x divide-[#B44CFF]/25"
      >
        {stats.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.label}
              className="px-2 py-3 sm:px-5 sm:py-4 flex flex-col items-center justify-center text-center gap-0.5 sm:gap-1"
            >
              <IconComponent
                className="w-4 h-4 sm:w-5 sm:h-5 text-[#D18BFF] mb-0.5"
                aria-hidden="true"
              />
              <span className="font-display font-bold text-base sm:text-2xl text-white tabular-nums leading-tight">
                {item.value}
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-[#C9C5E8] leading-snug">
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
