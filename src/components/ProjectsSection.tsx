import { ArrowDown, ArrowUp, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  PORTFOLIO_DATA,
  resolveProjectLiveUrl,
  type FeaturedProject,
} from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import type { GitHubRepository } from '../hooks/useGitHubRepos';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { resolveTechIconKey, TechBrandIcon } from './TechBrandIcon';

interface ProjectsSectionProps {
  repos: GitHubRepository[];
  onSelectProject: (project: FeaturedProject) => void;
}

const INITIAL_VISIBLE_COUNT = 3;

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
    size === 'modal' ? 'w-10 h-10 rounded-xl text-sm' : 'w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-[11px]';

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

    const enrichedFeatured = PORTFOLIO_DATA.featuredProjects.map((project, orderIndex) => {
      const localized = t.projects.featured[project.id];
      const match = project.repoMatchKey
        ? repos.find((r) => r.name.toLowerCase().includes(project.repoMatchKey!))
        : undefined;

      if (match) {
        matchedRepoIds.add(match.id);
      }

      const parsedTime = match?.updated_at ? Date.parse(match.updated_at) : 0;

      return {
        orderIndex,
        updatedAtMs: Number.isFinite(parsedTime) ? parsedTime : 0,
        project: {
          ...project,
          name: localized?.name ?? project.name,
          description: localized?.description ?? (match?.description || project.description),
          highlights: localized?.highlights ?? project.highlights,
          githubUrl: match ? match.html_url : project.githubUrl,
          liveUrl: resolveProjectLiveUrl({
            candidates: [project.id, project.name, project.repoMatchKey, match?.name],
            manualLiveUrl: project.liveUrl,
            githubHomepage: match?.homepage,
          }),
        } satisfies FeaturedProject,
      };
    });

    const extraRepos = repos
      .filter((repo) => !matchedRepoIds.has(repo.id))
      .map((repo, idx) => {
        const parsedTime = repo.updated_at ? Date.parse(repo.updated_at) : 0;
        return {
          orderIndex: enrichedFeatured.length + idx,
          updatedAtMs: Number.isFinite(parsedTime) ? parsedTime : 0,
          project: {
            id: `gh-${repo.id}`,
            name: repo.name.replace(/[-_]+/g, ' '),
            category: 'Open Source',
            description: repo.description || t.projects.openSourceFallbackDesc,
            technologies: repo.language ? [repo.language] : [],
            liveUrl: resolveProjectLiveUrl({
              candidates: [repo.name, repo.name.replace(/[-_]+/g, ' ')],
              githubHomepage: repo.homepage,
            }),
            githubUrl: repo.html_url,
            previewType: 'github',
          } satisfies FeaturedProject,
        };
      });

    return [...enrichedFeatured, ...extraRepos]
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs || a.orderIndex - b.orderIndex)
      .map((entry) => entry.project);
  }, [repos, t]);

  const hasMore = combinedProjects.length > INITIAL_VISIBLE_COUNT;
  const visibleProjects = expanded
    ? combinedProjects
    : combinedProjects.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section id="projects" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        {/* Heading: subtle fade-up reveal, 20–24px mobile */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2.5"
        >
          <h2 className="font-display font-bold text-[20px] sm:text-2xl text-[var(--text-main)] leading-tight whitespace-nowrap">
            {t.projects.titlePrefix}{' '}
            <span className="text-purple-accent">{t.projects.titleAccent}</span>
          </h2>
          <span
            aria-hidden="true"
            className="h-[2px] w-8 sm:w-12 rounded-full bg-gradient-to-r from-[#A855F7] to-[#60A5FA]/50 shrink-0"
          />
        </motion.div>

        {/* Ultra-Compact Borderless List Layout (32–36px logo, 60–72px row height) */}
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
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.26,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.045, 0.22),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-b border-white/10"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group w-full min-h-[60px] py-2.5 px-1 sm:px-2 flex items-center gap-3 text-left hover:bg-white/[0.03] active:opacity-70 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
                >
                  <ProjectLogo project={project} size="row" />

                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-semibold text-[14px] sm:text-[15px] text-white truncate leading-tight">
                        {project.name}
                      </span>

                      {matchedTechIcons.length > 0 && (
                        <span
                          className="flex items-center gap-1.5 shrink-0"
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

                  <ChevronRight
                    className="w-4 h-4 text-white/40 group-hover:text-[#C084FC] group-hover:translate-x-0.5 transition-all duration-150 shrink-0"
                    aria-hidden="true"
                  />
                </button>
              </motion.li>
            );
          })}
        </ul>

        {/* Minimal Purple Accent Text Toggle (44px touch target) */}
        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="self-start min-h-[44px] inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#C084FC] hover:text-[#D8B4FE] active:opacity-70 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]/70 rounded"
          >
            <span>{expanded ? labels.showLess : labels.viewMore}</span>
            {expanded ? (
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}
