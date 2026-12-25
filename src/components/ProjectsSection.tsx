import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Gift,
  Github,
  Globe,
  GraduationCap,
  Layers,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  PORTFOLIO_DATA,
  type FeaturedProject,
  type ProjectCategory,
} from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import type { GitHubRepository } from '../hooks/useGitHubRepos';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { SectionHeading } from './SketchAccents';

interface ProjectsSectionProps {
  repos: GitHubRepository[];
  onSelectProject: (project: FeaturedProject) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Educational Platform',
  'Web Application',
  'E-Commerce',
  'Open Source',
];

const CARD_THEMES = ['project-card-blue', 'project-card-pink', 'project-card-violet'] as const;

function getProjectCardTheme(project: FeaturedProject, index: number): string {
  if (project.previewType === 'giftkart') return 'project-card-pink';
  if (project.previewType === 'bca') return 'project-card-blue';
  if (project.previewType === 'portfolio') return 'project-card-violet';
  return CARD_THEMES[index % CARD_THEMES.length];
}

function ProjectCornerIcon({ previewType }: { previewType: FeaturedProject['previewType'] }) {
  if (previewType === 'giftkart') return <Gift className="w-4 h-4 text-pink-200" aria-hidden="true" />;
  if (previewType === 'bca')
    return <GraduationCap className="w-4 h-4 text-sky-200" aria-hidden="true" />;
  if (previewType === 'portfolio') return <User className="w-4 h-4 text-purple-200" aria-hidden="true" />;
  return <Github className="w-4 h-4 text-indigo-200" aria-hidden="true" />;
}

export function ProjectsSection({ repos, onSelectProject }: ProjectsSectionProps) {
  const { language, t } = useLanguage();
  const labels = EXTRA_LABELS[language].projects;
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [showAll, setShowAll] = useState(false);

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

    // Include ALL non-matched public GitHub repositories (no arbitrary cap)
    const extraRepos: FeaturedProject[] = repos
      .filter((repo) => !matchedRepoIds.has(repo.id))
      .map((repo) => ({
        id: `gh-${repo.id}`,
        name: repo.name.replace(/[-_]+/g, ' '),
        category: 'Open Source',
        description: repo.description || t.projects.openSourceFallbackDesc,
        technologies: repo.language ? [repo.language] : ['GitHub'],
        liveUrl: repo.homepage && repo.homepage.startsWith('http') ? repo.homepage : undefined,
        githubUrl: repo.html_url,
        previewType: 'github',
      }));

    return [...enrichedFeatured, ...extraRepos];
  }, [repos, t]);

  const featuredCount = PORTFOLIO_DATA.featuredProjects.length;
  const hasExtraProjects = combinedProjects.length > featuredCount;

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return showAll ? combinedProjects : combinedProjects.slice(0, featuredCount);
    }
    return combinedProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, combinedProjects, featuredCount, showAll]);

  return (
    <section id="projects" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-3 sm:gap-3.5">
        <SectionHeading
          prefix={t.projects.titlePrefix}
          accent={t.projects.titleAccent}
          subtitle={t.projects.subtitle}
        />

        {/* Compact Filter Tabs + GitHub link */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[32px] px-3 py-1 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                      : 'surface-subtle text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {t.projects.categories[category]}
                </button>
              );
            })}
          </div>

          <a
            href={PORTFOLIO_DATA.owner.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[var(--accent-text)] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] rounded"
          >
            <span>{t.projects.allOnGithub}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card rounded-2xl p-6 text-center flex flex-col items-center gap-2.5">
            <Layers className="w-6 h-6 text-[var(--accent-text)]" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">{t.projects.emptyPrefix}</p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="btn-secondary text-xs"
            >
              {t.projects.showAll}
            </button>
          </div>
        ) : (
          <>
            {/* Compact Responsive Grid across Mobile, Tablet, and Desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
              {filteredProjects.map((project, index) => {
                const isFeatured = PORTFOLIO_DATA.featuredProjects.some((fp) => fp.id === project.id);
                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{
                      duration: 0.24,
                      delay: Math.min(index * 0.03, 0.18),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`rounded-xl p-3 sm:p-3.5 flex flex-col justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5 ${getProjectCardTheme(project, index)}`}
                  >
                    <div className="flex flex-col gap-2">
                      {/* Header Row */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-white/12 border border-white/20 flex items-center justify-center shrink-0">
                            <ProjectCornerIcon previewType={project.previewType} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-medium text-white/75 truncate">
                                {t.projects.categories[project.category]}
                              </span>
                              {isFeatured && (
                                <span className="text-[9.5px] font-semibold text-purple-200 bg-white/12 px-1.5 py-[1px] rounded shrink-0">
                                  {labels.featuredBadge}
                                </span>
                              )}
                            </div>
                            <h3 className="font-display font-bold text-sm sm:text-[15px] text-white leading-tight truncate flex items-center gap-1">
                              <span className="truncate">{project.name}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-75 shrink-0" aria-hidden="true" />
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={project.name}
                          className="btn-icon !w-7 !h-7 !rounded-lg !bg-white/10 !border-white/20 shrink-0"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Concise Description */}
                      <p className="text-[11.5px] sm:text-xs text-white/85 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>

                      {/* Compact Tech Labels */}
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/10 border border-white/15 text-white/95"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Compact Action Buttons */}
                    <div className="flex items-center gap-2 pt-2 border-t border-white/12">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary flex-1 !min-h-[32px] !py-1 !px-2.5 text-[11px] gap-1"
                        >
                          <Globe className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{t.projects.liveDemo}</span>
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline flex-1 !min-h-[32px] !py-1 !px-2.5 text-[11px] gap-1"
                      >
                        <Github className="w-3 h-3 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                        <span>{t.projects.sourceCode}</span>
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* View All / Show Featured toggle showing exact total project count */}
            {activeCategory === 'All' && hasExtraProjects && (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="btn-outline text-xs min-h-[36px] px-4 py-1.5"
                >
                  <span>
                    {showAll
                      ? labels.showFeatured
                      : `${labels.viewAll} (${combinedProjects.length})`}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 text-[var(--accent-text)] transition-transform ${
                      showAll ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
