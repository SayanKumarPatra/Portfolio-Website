import { ExternalLink, Github, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../config/portfolio';

interface CaseStudyModalProps {
  open: boolean;
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ open, project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      id="case-study-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-dark-surface-container-lowest/90 flex items-center justify-center p-gutter-md md:p-gutter-lg"
    >
      <div className="w-full max-w-2xl rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
          <h3 id="modal-title" className="font-headline text-headline-md text-dark-on-surface">
            {project ? project.title : 'Project Case Study Structure'}
          </h3>
          <button
            type="button"
            id="close-modal-btn"
            aria-label="Close modal"
            onClick={onClose}
            className="w-9 h-9 rounded bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:border-dark-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {project ? (
          <div className="flex flex-col gap-gutter-md font-body text-body-md text-dark-on-surface-variant">
            <p className="font-mono text-mono-sm text-dark-primary">
              {project.category} · {project.technologies.join(' · ')}
            </p>
            <p>{project.description}</p>
            {project.caseStudy && (
              <div className="flex flex-col gap-gutter-sm">
                <div>
                  <h4 className="font-title text-title-md text-dark-on-surface">
                    Problem Statement &amp; Target Users
                  </h4>
                  <p className="text-body-sm">{project.caseStudy.problemStatement}</p>
                </div>
                <div>
                  <h4 className="font-title text-title-md text-dark-on-surface">
                    Architecture &amp; Technology Stack
                  </h4>
                  <p className="text-body-sm">{project.caseStudy.architecture}</p>
                </div>
                <div>
                  <h4 className="font-title text-title-md text-dark-on-surface">
                    Key Engineering Challenges &amp; Solutions
                  </h4>
                  <p className="text-body-sm">{project.caseStudy.challenges}</p>
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-md hover:bg-violet-glow transition-colors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface font-label text-label-md hover:border-dark-primary transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-sm font-body text-body-md text-dark-on-surface-variant">
            <p>
              Each project added to{' '}
              <span className="font-mono text-dark-primary">PORTFOLIO_CONFIG.projects</span>{' '}
              automatically supports a dedicated case study view containing:
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-gutter-xs">
              <li>Problem Statement &amp; Target Users</li>
              <li>Architecture &amp; Technology Stack</li>
              <li>Key Engineering Challenges &amp; Solutions</li>
              <li>Screenshots, Live Demo &amp; GitHub Repository Links</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
