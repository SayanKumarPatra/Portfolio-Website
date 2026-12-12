import { ChevronDown, Code2, GraduationCap, Layers } from 'lucide-react';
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
      className="relative z-20 -mt-8 sm:-mt-10 px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-5"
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
              className="px-2.5 py-4 sm:px-6 sm:py-5 flex flex-col items-center justify-center text-center gap-1"
            >
              <IconComponent
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#D18BFF] mb-0.5"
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

      {/* Clickable 6-Platform Social Row + Scroll Cue matching Reference Screen 1 */}
      <div className="flex flex-col items-center gap-3">
        <SocialIconsRow size="sm" colored />
        <a
          href="#about"
          aria-label="Scroll to About Me section"
          className="p-1.5 rounded-full text-[#C9C5E8]/80 hover:text-[#D18BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
        >
          <ChevronDown className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
