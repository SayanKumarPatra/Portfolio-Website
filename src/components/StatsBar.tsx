import { Award, Code2, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';

interface StatsBarProps {
  repoCount: number;
  loadingRepos: boolean;
}

export function StatsBar({ repoCount, loadingRepos }: StatsBarProps) {
  const totalSkillsCount = PORTFOLIO_DATA.skillGroups.reduce(
    (sum, group) => sum + group.skills.length,
    0
  );

  // Honest stats: never show fabricated numbers; display live GitHub repo count or verified category labels
  const stats = [
    {
      icon: Code2,
      value: loadingRepos
        ? `${PORTFOLIO_DATA.featuredProjects.length} Featured`
        : repoCount > 0
          ? `${repoCount}`
          : `${PORTFOLIO_DATA.featuredProjects.length} Featured`,
      label: repoCount > 0 ? 'GitHub Repos' : 'Real Projects',
    },
    {
      icon: Layers,
      value: `${totalSkillsCount}`,
      label: 'Technologies',
    },
    {
      icon: Award,
      value: 'Web & EdTech',
      label: 'Primary Focus',
    },
  ];

  return (
    <section aria-label="Portfolio Highlights" className="relative z-20 -mt-8 sm:-mt-10 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto glass-card rounded-2xl grid grid-cols-3 divide-x divide-[#B44CFF]/25"
      >
        {stats.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.label}
              className="px-2.5 py-4 sm:px-6 sm:py-5 flex flex-col items-center justify-center text-center gap-1"
            >
              <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#D18BFF] mb-0.5" aria-hidden="true" />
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
    </section>
  );
}
