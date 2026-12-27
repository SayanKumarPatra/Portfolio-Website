import { ArrowLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { type FeaturedProject, type ProjectCategory } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import type { GitHubRepository } from '../hooks/useGitHubRepos';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import {
  buildCombinedProjects,
  isRealHttpUrl,
  isRepoUrl,
  ProjectLogo,
} from './ProjectsSection';
import { resolveTechIconKey, TechBrandIcon } from './TechBrandIcon';

interface AllProjectsPageProps {
  repos: GitHubRepository[];
  loadingRepos: boolean;
  onSelectProject: (project: FeaturedProject) => void;
  onBack: () => void;
}

const CATEGORY_ORDER: ProjectCategory[] = [
  'All',
  'Educational Platform',
  'Web Application',
  'E-Commerce',
  'Open Source',
];

const BACK_LABELS = {
  en: 'Back to Portfolio',
  bn: 'পোর্টফোলিওতে ফিরুন',
  hi: 'पोर्टफोलियो पर वापस जाएं',
} as const;

const ALL_TITLE_LABELS = {
  en: { prefix: 'All', accent: 'Projects', subtitle: 'Every featured work and live GitHub repository lined up in one place.' },
  bn: { prefix: 'সব', accent: 'প্রজেক্ট', subtitle: 'আমার সমস্ত ফিচার্ড প্রজেক্ট ও গিটহাব রিপোজিটরি এক জায়গায় সাজানো।' },
  hi: { prefix: 'सभी', accent: 'प्रोजेक्ट्स', subtitle: 'मेरे सभी प्रमुख प्रोजेक्ट्स और लाइव गिटहब रिपॉज़िटरी एक जगह।' },
} as const;

export function AllProjectsPage({
  repos,
  loadingRepos,
  onSelectProject,
  onBack,
}: AllProjectsPageProps) {
  const { language, t } = useLanguage();
  const labels = EXTRA_LABELS[language].projects;
  const pageTitle = ALL_TITLE_LABELS[language];
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const allProjects = useMemo(() => buildCombinedProjects(repos, t), [repos, t]);

  const availableCategories = useMemo(() => {
    const present = new Set(allProjects.map((p) => p.category));
    return CATEGORY_ORDER.filter((cat) => cat === 'All' || present.has(cat));
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return allProjects;
    return allProjects.filter((p) => p.category === selectedCategory);
  }, [allProjects, selectedCategory]);

  return (
    <div className="portfolio-canvas min-h-screen flex flex-col">
      {/* Dedicated Top Bar */}
      <header className="sticky top-0 z-40 bg-[var(--surface-header-scrolled)] backdrop-blur-xl border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-[#C084FC] active:opacity-75 transition-colors cursor-pointer py-1.5 px-2 -ml-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{BACK_LABELS[language]}</span>
          </button>

          <span className="text-xs sm:text-[13px] font-medium text-[var(--text-muted)] tabular-nums">
            {filteredProjects.length}{' '}
            {language === 'bn'
              ? 'টি প্রজেক্ট'
              : language === 'hi'
                ? 'प्रोजेक्ट'
                : filteredProjects.length === 1
                  ? 'Project'
                  : 'Projects'}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 flex flex-col gap-5">
        {/* Page Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-1.5"
        >
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight">
            {pageTitle.prefix}{' '}
            <span className="text-purple-accent">{pageTitle.accent}</span>
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-2xl">
            {pageTitle.subtitle}
          </p>
        </motion.div>

        {/* Subtle Category Filter Row */}
        {availableCategories.length > 2 && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-nowrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {availableCategories.map((cat) => {
              const active = selectedCategory === cat;
              const label = cat === 'All' ? t.projects.categories.All : t.projects.categories[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#7C3AED]/25 border-[#A855F7]/60 text-white'
                      : 'bg-white/[0.03] border-white/10 text-[var(--text-muted)] hover:text-white hover:border-white/20'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Vertical Line-by-Line List of ALL Projects */}
        <ul className="flex flex-col border-t border-white/10">
          {filteredProjects.map((project, index) => {
            const hasLiveUrl = isRealHttpUrl(project.liveUrl);
            const hasRepoUrl = isRepoUrl(project.githubUrl);
            const matchedTech = project.technologies.slice(0, 6);

            return (
              <motion.li
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.24,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.03, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-b border-white/10"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group w-full py-4 px-1.5 sm:px-3 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 hover:bg-white/[0.03] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A855F7]"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <ProjectLogo project={project} size="modal" />

                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                        <h2 className="font-display font-bold text-[15px] sm:text-[17px] text-white leading-tight group-hover:text-[#E9D5FF] transition-colors">
                          {project.name}
                        </h2>
                        <span className="text-[10.5px] sm:text-[11px] font-medium text-[#C084FC]">
                          {t.projects.categories[project.category]}
                        </span>
                      </div>

                      <p className="text-[12px] sm:text-[13px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
                        {project.description}
                      </p>

                      {matchedTech.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          {matchedTech.map((tech) => {
                            const iconKey = resolveTechIconKey(tech);
                            return (
                              <span
                                key={tech}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10.5px] font-medium text-white/85"
                              >
                                {iconKey && (
                                  <TechBrandIcon
                                    name={iconKey}
                                    className="w-3 h-3 shrink-0"
                                  />
                                )}
                                <span>{tech}</span>
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Direct Actions on Right */}
                  <div className="flex items-center gap-2 sm:shrink-0 pl-[52px] sm:pl-0">
                    {hasLiveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="h-8 px-3 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[11px] sm:text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{labels.livePreview}</span>
                      </a>
                    )}
                    {hasRepoUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="h-8 px-3 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-white text-[11px] sm:text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Github className="w-3 h-3 text-[#C084FC] shrink-0" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    <ChevronRight
                      className="hidden sm:block w-4 h-4 text-white/35 group-hover:text-[#C084FC] group-hover:translate-x-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>

        {loadingRepos && (
          <p className="text-center text-xs text-[var(--text-muted)] py-2">
            {EXTRA_LABELS[language].githubActivity.loading}
          </p>
        )}
      </main>
    </div>
  );
}
