import { ArrowRight, ExternalLink, Github, Globe, Layers, MonitorSmartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import {
  PORTFOLIO_DATA,
  type FeaturedProject,
  type ProjectCategory,
} from '../config/portfolio';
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
    <div className="relative w-full aspect-[16/10] rounded-xl bg-gradient-to-br from-[#23195C] via-[#150F40] to-[#0B0A28] border border-[#B44CFF]/25 p-3 sm:p-4 flex items-center justify-center overflow-hidden">
      {/* Subtle Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-[#B44CFF]/30 blur-2xl"
      />

      {/* Stylized Laptop + Mobile Responsive Mockup matching Reference Image */}
      <div className="relative w-full max-w-[230px] flex items-end justify-center">
        {/* Laptop Frame */}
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
            <div className="h-10 rounded-md bg-gradient-to-r from-[#812BFF]/40 via-[#171044] to-[#B44CFF]/30 border border-[#B44CFF]/25 p-2 flex flex-col justify-center">
              <span className="text-[9px] font-display font-semibold text-white truncate">
                {title}
              </span>
              <span className="text-[7px] text-[#D18BFF] truncate">{category}</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              <div className="h-6 rounded bg-white/5 border border-white/10" />
              <div className="h-6 rounded bg-white/5 border border-white/10" />
              <div className="h-6 rounded bg-white/5 border border-white/10" />
            </div>
          </div>
        </div>

        {/* Overlapping Mobile Frame on Right */}
        <div className="w-[30%] -ml-5 z-10 rounded-lg border border-[#D18BFF]/40 bg-[#120D38] shadow-2xl overflow-hidden">
          <div className="h-2.5 bg-[#1E1554] flex items-center justify-center">
            <span className="w-4 h-0.5 rounded-full bg-white/30" />
          </div>
          <div className="p-1.5 flex flex-col gap-1">
            <div className="h-7 rounded bg-gradient-to-b from-[#812BFF]/55 to-[#171044] flex items-center justify-center">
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
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // Merge verified featured projects with real GitHub repos (enriching live URLs/descriptions, never fabricating)
  const combinedProjects = useMemo<FeaturedProject[]>(() => {
    const matchedRepoIds = new Set<number>();

    const enrichedFeatured = PORTFOLIO_DATA.featuredProjects.map((project) => {
      const match = project.repoMatchKey
        ? repos.find((r) => r.name.toLowerCase().includes(project.repoMatchKey!))
        : undefined;

      if (match) {
        matchedRepoIds.add(match.id);
        return {
          ...project,
          githubUrl: match.html_url,
          liveUrl: project.liveUrl || (match.homepage?.startsWith('http') ? match.homepage : undefined),
          description: match.description ? match.description : project.description,
        };
      }
      return project;
    });

    const extraRepos: FeaturedProject[] = repos
      .filter((repo) => !matchedRepoIds.has(repo.id))
      .slice(0, 6)
      .map((repo) => ({
        id: `gh-${repo.id}`,
        name: repo.name.replace(/[-_]+/g, ' '),
        category: 'Open Source',
        description:
          repo.description ||
          'Public repository hosted on GitHub under SayanKumarPatra.',
        technologies: repo.language ? [repo.language, 'GitHub'] : ['GitHub'],
        liveUrl: repo.homepage && repo.homepage.startsWith('http') ? repo.homepage : undefined,
        githubUrl: repo.html_url,
        previewType: 'github',
      }));

    return [...enrichedFeatured, ...extraRepos];
  }, [repos]);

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
    <section id="projects" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-5 sm:gap-6">
        {/* Header Row matching Reference Image: "Featured Projects" + "GitHub ->" */}
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              Featured <span className="text-purple-accent">Projects</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#C9C5E8]">
              Real web applications, educational platforms, and live GitHub repositories
            </p>
          </div>

          <a
            href={PORTFOLIO_DATA.owner.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#D18BFF] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] rounded"
          >
            <span>All on GitHub</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Category Filter Buttons */}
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
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] ${
                  isSelected
                    ? 'btn-purple-gradient text-white'
                    : 'bg-[#171044]/70 border border-[#B44CFF]/25 text-[#C9C5E8] hover:text-white hover:border-[#D18BFF]/50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-center flex flex-col items-center gap-3">
            <Layers className="w-8 h-8 text-[#D18BFF]" aria-hidden="true" />
            <p className="text-sm text-[#C9C5E8]">
              No projects listed under &ldquo;{activeCategory}&rdquo; yet.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              className="px-4 py-2 rounded-full bg-[#812BFF]/25 border border-[#B44CFF]/40 text-xs font-semibold text-white hover:bg-[#812BFF]/40 transition-colors"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Swipeable Project Carousel (Zero negative margin / zero page horizontal overflow) */}
            <div className="md:hidden flex flex-col gap-3.5">
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
                className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3"
              >
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="snap-center shrink-0 w-full glass-card rounded-2xl p-4 flex flex-col gap-4"
                  >
                    <div className="grid grid-cols-12 gap-3.5 items-center">
                      <div className="col-span-5">
                        <ProjectDevicePreview
                          title={project.name}
                          category={project.category}
                          previewType={project.previewType}
                        />
                      </div>

                      <div className="col-span-7 flex flex-col gap-1.5 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display font-bold text-base text-white leading-tight truncate">
                            {project.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            aria-label={`View details for ${project.name}`}
                            className="p-1 rounded-lg text-[#D18BFF] hover:text-white hover:bg-white/10 transition-colors shrink-0"
                          >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="text-xs text-[#C9C5E8] leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        <p className="text-[11px] font-mono text-[#D18BFF] truncate pt-0.5">
                          {project.technologies.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 pt-2 border-t border-[#B44CFF]/20">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-purple-gradient flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white whitespace-nowrap"
                        >
                          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#090923]/75 border border-[#B44CFF]/30 text-xs font-semibold text-white hover:border-[#D18BFF] transition-colors whitespace-nowrap"
                      >
                        <Github className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              {/* Carousel Pagination Dots matching Reference Image */}
              {filteredProjects.length > 1 && (
                <div className="flex items-center justify-center gap-2" aria-label="Project carousel pagination">
                  {filteredProjects.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Show project ${idx + 1}: ${project.name}`}
                      aria-current={activeSlide === idx ? 'true' : undefined}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        activeSlide === idx
                          ? 'w-5 bg-[#B44CFF]'
                          : 'w-2 bg-[#C9C5E8]/30 hover:bg-[#C9C5E8]/60'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Desktop Grid Layout */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card-interactive rounded-2xl p-5 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-4">
                    <ProjectDevicePreview
                      title={project.name}
                      category={project.category}
                      previewType={project.previewType}
                    />

                    <div className="flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-mono text-[#D18BFF]">{project.category}</p>
                          <h3 className="font-display font-bold text-xl text-white mt-0.5">
                            {project.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Open overview for ${project.name}`}
                          className="p-2 rounded-xl bg-[#090923]/60 border border-[#B44CFF]/25 text-[#D18BFF] hover:text-white hover:border-[#D18BFF] transition-colors shrink-0"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-sm text-[#C9C5E8] leading-relaxed">
                        {project.description}
                      </p>

                      <p className="text-xs font-mono text-[#D18BFF]/90 pt-1">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-[#B44CFF]/20">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-purple-gradient flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white whitespace-nowrap"
                      >
                        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#090923]/75 border border-[#B44CFF]/30 text-xs font-semibold text-white hover:border-[#D18BFF] transition-colors whitespace-nowrap"
                    >
                      <Github className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                      <span>GitHub Code</span>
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
