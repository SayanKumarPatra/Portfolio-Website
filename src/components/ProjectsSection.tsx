import { ExternalLink, FileCode2, FolderGit2, Github } from 'lucide-react';
import { useState } from 'react';
import {
  PORTFOLIO_CONFIG,
  type ProjectCategory,
  type ProjectItem,
} from '../config/portfolio';

interface ProjectsSectionProps {
  onOpenCaseStudyTemplate: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  onOpenCaseStudyTemplate,
  onSelectProject,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="bg-dark-surface-container-lowest border-b border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-section-mobile md:py-section flex flex-col gap-gutter-md md:gap-gutter-lg">
        <div className="flex flex-col items-center text-center gap-gutter-xs">
          <span className="font-mono text-mono-sm text-dark-primary tracking-wider uppercase">
            FEATURED PROJECTS
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-dark-on-surface">
            Some of My Recent Work
          </h2>
          <span
            className="w-10 md:w-12 h-1 rounded-full bg-dark-primary-container md:mt-gutter-xs"
            aria-hidden="true"
          />
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Project Categories"
          id="project-filters"
          className="flex flex-wrap items-center justify-center gap-gutter-xs md:gap-gutter-sm"
        >
          {PORTFOLIO_CONFIG.categories.map((category, index) => {
            const isSelected = selectedCategory === category;
            const hideOnSmallMobile = index > 2;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`${
                  hideOnSmallMobile ? 'hidden md:inline-flex' : 'inline-flex'
                } items-center px-3 md:px-3.5 py-1.5 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                  isSelected
                    ? 'bg-dark-primary-container text-dark-on-primary-container'
                    : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-primary hover:text-dark-on-surface'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid (Config-Driven, Zero Fabricated Entries) */}
        <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch">
          {filteredProjects.length === 0 ? (
            <>
              {/* Desktop Empty State */}
              <div className="hidden md:flex md:col-span-12 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-xl items-center justify-between gap-gutter-lg">
                <div className="flex items-start gap-gutter-md">
                  <div className="w-12 h-12 rounded bg-dark-surface-container-high border border-dark-outline-variant flex items-center justify-center text-dark-primary shrink-0">
                    <FolderGit2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-lg text-dark-on-surface">
                      {selectedCategory === 'All'
                        ? 'No Projects Configured Yet'
                        : `No Projects in "${selectedCategory}"`}
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
                      Real projects are loaded from the centralized{' '}
                      <span className="font-mono text-dark-primary">PORTFOLIO_CONFIG.projects</span>{' '}
                      array. Add your project cover screenshot, title, description, technologies,
                      Live Demo URL, and GitHub URL to populate the 3-column showcase.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  id="open-case-study-template"
                  onClick={onOpenCaseStudyTemplate}
                  className="shrink-0 inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-md hover:border-dark-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary whitespace-nowrap"
                >
                  <FileCode2 className="w-4 h-4 text-dark-primary" aria-hidden="true" />
                  <span>Preview Case Study Structure</span>
                </button>
              </div>

              {/* Mobile Empty State */}
              <article className="md:hidden p-gutter-md rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm text-dark-primary">
                  <FolderGit2 className="w-5 h-5" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-dark-on-surface">
                    {selectedCategory === 'All'
                      ? 'No Projects Configured Yet'
                      : `No Projects in "${selectedCategory}"`}
                  </h3>
                </div>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  Add real projects to{' '}
                  <span className="font-mono text-dark-primary">PORTFOLIO_CONFIG.projects</span> to
                  render cards with Live Demo, GitHub, and Case Study links.
                </p>
                <button
                  type="button"
                  onClick={onOpenCaseStudyTemplate}
                  className="self-start inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-md hover:border-dark-primary transition-colors duration-state-change"
                >
                  <FileCode2 className="w-3.5 h-3.5 text-dark-primary" aria-hidden="true" />
                  <span>Preview Case Study Structure</span>
                </button>
              </article>
            </>
          ) : (
            filteredProjects.map((project) => (
              <article
                key={project.id}
                className="md:col-span-4 rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-video object-cover border-b border-dark-outline-variant"
                    />
                  ) : (
                    <div className="w-full aspect-video bg-dark-surface-container-high border-b border-dark-outline-variant flex items-center justify-center">
                      <FolderGit2 className="w-8 h-8 text-dark-primary" aria-hidden="true" />
                    </div>
                  )}
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-dark-primary">
                      {project.category}
                    </span>
                    <h3 className="font-title text-title-lg text-dark-on-surface">
                      {project.title}
                    </h3>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      {project.description}
                    </p>
                    <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>
                <div className="px-gutter-lg pb-gutter-lg flex flex-wrap items-center gap-gutter-sm">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-md hover:bg-violet-glow transition-colors duration-state-change"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-md hover:border-dark-primary transition-colors duration-state-change"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface font-label text-label-md hover:border-dark-primary transition-colors duration-state-change"
                  >
                    <FileCode2 className="w-3.5 h-3.5 text-dark-primary" aria-hidden="true" />
                    <span>Case Study</span>
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
