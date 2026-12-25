import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Gift,
  Github,
  Globe,
  GraduationCap,
  Layers,
  MonitorSmartphone,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import {
  PORTFOLIO_DATA,
  type FeaturedProject,
  type ProjectCategory,
} from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import type { GitHubRepository } from '../hooks/useGitHubRepos';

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
  if (previewType === 'giftkart') return <Gift className="w-5 h-5 text-pink-200" aria-hidden="true" />;
  if (previewType === 'bca')
    return <GraduationCap className="w-5 h-5 text-sky-200" aria-hidden="true" />;
  if (previewType === 'portfolio') return <User className="w-5 h-5 text-purple-200" aria-hidden="true" />;
  return <Github className="w-5 h-5 text-indigo-200" aria-hidden="true" />;
}

function ProjectDevicePreview({
  title,
  category,
  previewType,
}: {
  title: string;
  category: string;
  previewType: FeaturedProject['previewType'];
}) {
  const accentLabel =
    previewType === 'bca'
      ? 'BCA Study Portal'
      : previewType === 'giftkart'
        ? 'GiftKart Store'
        : previewType === 'portfolio'
          ? 'sayankumarpatra.web.app'
          : 'GitHub Repository';

  return (
    <div className="relative w-full aspect-[16/10] rounded-xl bg-gradient-to-br from-[#23195C] via-[#150F40] to-[#0B0A28] border border-[var(--border-subtle)] p-3 sm:p-4 flex items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-[#9333EA]/28 blur-2xl"
      />

      {/* Responsive Laptop + Mobile Device Preview */}
      <div className="relative w-full max-w-[230px] flex items-end justify-center">
        <div className="w-[82%] rounded-lg border border-white/15 bg-[#0C0B26] shadow-xl overflow-hidden">
          <div className="h-3.5 px-2 bg-[#1B144A] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B44CFF]/70" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#812BFF]/70" />
            </div>
            <span className="text-[7px] font-mono text-[#C9C5E8]/80 truncate max-w-[100px]">
              {accentLabel}
            </span>
          </div>
          <div className="p-2.5 flex flex-col gap-1.5">
            <div className="h-10 rounded-md bg-gradient-to-r from-[#7C3AED]/40 via-[#171044] to-[#9333EA]/30 border border-[#B44CFF]/25 p-2 flex flex-col justify-center">
              <span className="text-[9px] font-semibold text-white truncate">{title}</span>
              <span className="text-[7px] text-[#D18BFF] truncate">{category}</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              <div className="h-6 rounded bg-white/5 border border-white/10" />
              <div className="h-6 rounded bg-white/5 border border-white/10" />
              <div className="h-6 rounded bg-white/5 border border-white/10" />
            </div>
          </div>
        </div>

        <div className="w-[30%] -ml-5 z-10 rounded-lg border border-[#D18BFF]/40 bg-[#120D38] shadow-2xl overflow-hidden">
          <div className="h-2.5 bg-[#1E1554] flex items-center justify-center">
            <span className="w-4 h-0.5 rounded-full bg-white/30" />
          </div>
          <div className="p-1.5 flex flex-col gap-1">
            <div className="h-7 rounded bg-gradient-to-b from-[#7C3AED]/55 to-[#171044] flex items-center justify-center">
              <MonitorSmartphone className="w-3 h-3 text-white/90" aria-hidden="true" />
            </div>
            <div className="h-2 rounded bg-white/10 w-full" />
            <div className="h-2 rounded bg-white/10 w-3/4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection({ repos, onSelectProject }: ProjectsSectionProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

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

    const extraRepos: FeaturedProject[] = repos
      .filter((repo) => !matchedRepoIds.has(repo.id))
      .slice(0, 6)
      .map((repo) => ({
        id: `gh-${repo.id}`,
        name: repo.name.replace(/[-_]+/g, ' '),
        category: 'Open Source',
        description: repo.description || t.projects.openSourceFallbackDesc,
        technologies: repo.language ? [repo.language, 'GitHub'] : ['GitHub'],
        liveUrl: repo.homepage && repo.homepage.startsWith('http') ? repo.homepage : undefined,
        githubUrl: repo.html_url,
        previewType: 'github',
      }));

    return [...enrichedFeatured, ...extraRepos];
  }, [repos, t]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return combinedProjects;
    return combinedProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, combinedProjects]);

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    setActiveSlide(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container || filteredProjects.length === 0) return;
    const cardWidth = container.clientWidth;
    if (cardWidth <= 0) return;
    const nextIndex = Math.round(container.scrollLeft / cardWidth);
    setActiveSlide(Math.max(0, Math.min(nextIndex, filteredProjects.length - 1)));
  };

  const scrollToSlide = (index: number) => {
    const container = carouselRef.current;
    if (!container) return;
    container.scrollTo({ left: index * container.clientWidth, behavior: 'smooth' });
    setActiveSlide(index);
  };

  return (
    <section id="projects" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-3.5 sm:gap-4">
        {/* Header Row */}
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)]">
              {t.projects.titlePrefix}{' '}
              <span className="text-purple-accent">{t.projects.titleAccent}</span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">{t.projects.subtitle}</p>
          </div>

          <a
            href={PORTFOLIO_DATA.owner.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--accent-text)] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] rounded"
          >
            <span>{t.projects.allOnGithub}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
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

        {filteredProjects.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-center flex flex-col items-center gap-3">
            <Layers className="w-8 h-8 text-[var(--accent-text)]" aria-hidden="true" />
            <p className="text-sm text-[var(--text-muted)]">{t.projects.emptyPrefix}</p>
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              className="btn-secondary text-xs"
            >
              {t.projects.showAll}
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Swipeable Project Carousel */}
            <div className="md:hidden flex flex-col gap-3.5">
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
                className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3"
              >
                {filteredProjects.map((project, index) => (
                  <article
                    key={project.id}
                    className={`snap-center shrink-0 w-full rounded-2xl p-4 flex flex-col gap-3.5 transition-all duration-200 ${getProjectCardTheme(project, index)}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="inline-flex items-center gap-2 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                          <ProjectCornerIcon previewType={project.previewType} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10.5px] font-semibold text-white/75 truncate">
                            {t.projects.categories[project.category]}
                          </p>
                          <h3 className="font-display font-bold text-base text-white leading-tight truncate flex items-center gap-1">
                            <span className="truncate">{project.name}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
                          </h3>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={project.name}
                        className="btn-icon !w-8 !h-8 !rounded-lg !bg-white/10 !border-white/20"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="grid grid-cols-12 gap-3 items-center">
                      <div className="col-span-5">
                        <ProjectDevicePreview
                          title={project.name}
                          category={t.projects.categories[project.category]}
                          previewType={project.previewType}
                        />
                      </div>

                      <div className="col-span-7 flex flex-col gap-2 min-w-0">
                        <p className="text-xs text-white/85 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/12 border border-white/15 text-white"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 pt-2.5 border-t border-[var(--border-subtle)]">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary flex-1 text-xs min-h-[40px] px-3"
                        >
                          <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{t.projects.liveDemo}</span>
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline flex-1 text-xs min-h-[40px] px-3"
                      >
                        <Github className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                        <span>{t.projects.sourceCode}</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              {filteredProjects.length > 1 && (
                <div
                  className="flex items-center justify-center gap-2"
                  aria-label="Project carousel pagination"
                >
                  {filteredProjects.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`${idx + 1}: ${project.name}`}
                      aria-current={activeSlide === idx ? 'true' : undefined}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        activeSlide === idx
                          ? 'w-5 bg-[var(--accent-primary)]'
                          : 'w-2 bg-[var(--border-strong)]'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Desktop Grid Layout */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-3.5 lg:gap-4">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-all duration-200 hover:-translate-y-1 ${getProjectCardTheme(project, index)}`}
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-white/12 border border-white/20 flex items-center justify-center shrink-0">
                        <ProjectCornerIcon previewType={project.previewType} />
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={project.name}
                        className="btn-icon !w-9 !h-9 !bg-white/10 !border-white/20"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <ProjectDevicePreview
                      title={project.name}
                      category={t.projects.categories[project.category]}
                      previewType={project.previewType}
                    />

                    <div className="flex flex-col gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-white/75">
                          {t.projects.categories[project.category]}
                        </p>
                        <h3 className="font-display font-bold text-xl text-white mt-0.5 flex items-center gap-1.5">
                          <span>{project.name}</span>
                          <ArrowUpRight className="w-4 h-4 opacity-80 shrink-0" aria-hidden="true" />
                        </h3>
                      </div>

                      <p className="text-sm text-white/85 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/12 border border-white/15 text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pt-3.5 border-t border-[var(--border-subtle)]">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex-1 text-xs min-h-[40px] px-3.5"
                      >
                        <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.projects.liveDemo}</span>
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline flex-1 text-xs min-h-[40px] px-3.5"
                    >
                      <Github className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                      <span>{t.projects.githubCode}</span>
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
