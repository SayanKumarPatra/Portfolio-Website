import { CheckCircle2, Github, Globe, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import type { FeaturedProject } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';

interface CaseStudyModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-[var(--surface-overlay)] backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card w-full max-w-xl rounded-2xl p-5 sm:p-6 flex flex-col gap-5"
          >
            <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-[var(--border-subtle)]">
              <div>
                <p className="text-xs font-medium text-[var(--accent-text)]">
                  {t.projects.categories[project.category]}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-xl sm:text-2xl text-[var(--text-main)] mt-0.5"
                >
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label={t.common.close}
                onClick={onClose}
                className="btn-icon"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {project.description}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <div className="flex flex-col gap-2">
                  <h4 className="text-xs font-semibold text-[var(--accent-text)]">
                    {t.projects.modal.keyFocus}
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-main)]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col gap-1">
                <h4 className="text-xs font-semibold text-[var(--accent-text)]">
                  {t.projects.modal.technologies}
                </h4>
                <p className="text-xs sm:text-sm font-mono text-[var(--text-muted)]">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3.5 border-t border-[var(--border-subtle)]">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs sm:text-sm"
                >
                  <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.projects.modal.openLiveDemo}</span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs sm:text-sm"
              >
                <Github className="w-4 h-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                <span>{t.projects.modal.viewOnGithub}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
