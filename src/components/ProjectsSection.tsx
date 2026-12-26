import { ArrowDown, ArrowUp, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { PORTFOLIO_DATA, type FeaturedProject } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import type { GitHubRepository } from '../hooks/useGitHubRepos';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { resolveTechIconKey, TechBrandIcon } from './TechBrandIcon';

interface ProjectsSectionProps {
  repos: GitHubRepository[];
  onSelectProject: (project: FeaturedProject) => void;
}

const INITIAL_VISIBLE_COUNT = 6;

function getProjectInitials(name: string): string {
  const words = name
    .trim()
    .split(/[\s\-_]+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function getMonogramTone(previewType: FeaturedProject['previewType']): string {
  if (previewType === 'bca') return 'bg-sky-500/12 text-sky-300 border-sky-400/25';
  if (previewType === 'giftkart') return 'bg-pink-500/12 text-pink-300 border-pink-400/25';
  if (previewType === 'portfolio') return 'bg-purple-500/15 text-purple-200 border-purple-400/30';
  return 'bg-indigo-500/12 text-indigo-200 border-indigo-400/22';
}

export function ProjectLogo({
  project,
  size = 'row',
}: {
  project: FeaturedProject;
  size?: 'row' | 'modal';
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const dimensionClass =
    size === 'modal' ? 'w-11 h-11 rounded-xl text-sm' : 'w-9 h-9 sm:w-10 sm:h-10 rounded-lg text-xs';

  if (project.logoUrl && !imgFailed) {
    return (
      <div
        className={`${dimensionClass} shrink-0 overflow-hidden bg-white/[0.04] border border-white/10 flex items-center justify-center p-1`}
      >
        <img
          src={project.logoUrl}
          alt={`${project.name} logo`}
          onError={() => setImgFailed(true)}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${dimensionClass} shrink-0 border font-display font-bold tracking-tight flex items-center justify-center select-none ${getMonogramTone(project.previewType)}`}
    >
      {getProjectInitials(project.name)}
    </div>
  );
}

export function ProjectsSection({ repos, onSelectProject }: ProjectsSectionProps) {
  const { language, t } = useLanguage();
  const labels = EXTRA_LABELS[language].projects;
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  const combinedProjects = useMemo<FeaturedProject[]>(() => {
    const matchedRepoIds = new Set<number>();

    const enrichedFeatured = PORTFOLIO_DATA.featuredProjects.map((project) => {
      const localized = t.projects.featured[project.id];
      const match = project.repoMatchKey
        ? repos.find((r) => r.name.toLowerCase().includes(project.repoMatchKey!))
        : undefined;

      if (match) {
        matchedRepoIds.add(match.id);
      }

      return {
        ...project,
        name: localized?.name ?? project.name,
        description: localized?.description ?? (match?.description || project.description),
        highlights: localized?.highlights ?? project.highlights,
        githubUrl: match ? match.html_url : project.githubUrl,
        liveUrl:
          project.liveUrl || (match?.homepage?.startsWith('http') ? match.homepage : undefined),
      };
    });

    // Append all remaining public non-fork GitHub repositories
    const extraRepos: FeaturedProject[] = repos
      .filter((repo) => !matchedRepoIds.has(repo.id))
      .map((repo) => ({
        id: `gh-${repo.id}`,
        name: repo.name.replace(/[-_]+/g, ' '),
        category: 'Open Source',
        description: repo.description || t.projects.openSourceFallbackDesc,
        technologies: repo.language ? [repo.language] : [],
        liveUrl: repo.homepage && repo.homepage.startsWith('http') ? repo.homepage : undefined,
        githubUrl: repo.html_url,
        previewType: 'github',
      }));

    return [...enrichedFeatured, ...extraRepos];
  }, [repos, t]);

  const hasMore = combinedProjects.length > INITIAL_VISIBLE_COUNT;
  const visibleProjects = expanded
    ? combinedProjects
    : combinedProjects.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section id="projects" className="pt-2 pb-4 sm:pt-3 sm:pb-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-1.5 sm:gap-2">
        {/* Minimal Section Heading with short horizontal accent line */}
        <div className="flex items-center gap-3 pb-1">
          <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-[var(--text-main)] leading-tight whitespace-nowrap">
            {t.projects.titlePrefix}{' '}
            <span className="text-purple-accent">{t.projects.titleAccent}</span>
          </h2>
          <span
            aria-hidden="true"
            className="h-[2px] w-10 sm:w-14 rounded-full bg-gradient-to-r from-[#A855F7] to-[#60A5FA]/50 shrink-0"
          />
        </div>

        {/* Ultra-Compact Borderless List Layout */}
        <ul className="flex flex-col border-t border-white/10">
          {visibleProjects.map((project, index) => {
            const matchedTechIcons = project.technologies
              .map((tech) => ({ name: tech, iconKey: resolveTechIconKey(tech) }))
              .filter(
                (
                  item
                ): item is { name: string; iconKey: NonNullable<typeof item.iconKey> } =>
                  item.iconKey !== null
              )
              .slice(0, 5);

            return (
              <motion.li
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.2,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.025, 0.12),
                }}
                className="border-b border-white/10"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group w-full min-h-[64px] py-2.5 sm:py-3 px-1 sm:px-2 flex items-center gap-3 sm:gap-3.5 text-left hover:bg-white/[0.03] active:opacity-70 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
                >
                  {/* Real Project Logo (36–40px) or Clean Monogram */}
                  <ProjectLogo project={project} size="row" />

                  {/* Name + Tech Icons + One-line Short Description */}
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-semibold text-[15px] sm:text-base text-white truncate leading-tight">
                        {project.name}
                      </span>

                      {matchedTechIcons.length > 0 && (
                        <span
                          className="flex items-center gap-1.5 sm:gap-2 shrink-0"
                          aria-label={matchedTechIcons.map((item) => item.name).join(', ')}
                        >
                          {matchedTechIcons.map((item) => (
                            <span
                              key={item.name}
                              title={item.name}
                              className="inline-flex items-center justify-center"
                            >
                              <TechBrandIcon
                                name={item.iconKey}
                                className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                              />
                            </span>
                          ))}
                        </span>
                      )}
                    </div>

                    <p className="text-[12px] sm:text-[13px] text-[var(--text-muted)] truncate leading-snug">
                      {project.description}
                    </p>
                  </div>

                  {/* Right Arrow Affordance */}
                  <ChevronRight
                    className="w-4 h-4 text-white/40 group-hover:text-[#C084FC] group-hover:translate-x-0.5 transition-all duration-150 shrink-0"
                    aria-hidden="true"
                  />
                </button>
              </motion.li>
            );
          })}
        </ul>

        {/* Minimal Purple Accent Text Toggle for View More / Show Less */}
        {hasMore && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#C084FC] hover:text-[#D8B4FE] active:opacity-70 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]/70 rounded"
            >
              <span>{expanded ? labels.showLess : labels.viewMore}</span>
              {expanded ? (
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
