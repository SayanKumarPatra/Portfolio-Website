import { CheckCircle2, Github, Globe, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import type { FeaturedProject } from '../config/portfolio';

interface CaseStudyModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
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
          className="fixed inset-0 z-50 bg-[#050418]/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card w-full max-w-xl rounded-2xl p-5 sm:p-7 flex flex-col gap-5"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#B44CFF]/25">
              <div>
                <p className="text-xs font-mono text-[#D18BFF]">{project.category}</p>
                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-xl sm:text-2xl text-white mt-0.5"
                >
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-[#090923]/75 border border-[#B44CFF]/30 flex items-center justify-center text-white hover:border-[#D18BFF] transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-sm text-[#C9C5E8] leading-relaxed">{project.description}</p>

              {project.highlights && project.highlights.length > 0 && (
                <div className="flex flex-col gap-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#D18BFF]">
                    Key Focus
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-white/95"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#B44CFF] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col gap-1">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#D18BFF]">
                  Technologies
                </h4>
                <p className="text-xs sm:text-sm font-mono text-[#C9C5E8]">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#B44CFF]/20">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-purple-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#090923]/75 border border-[#B44CFF]/35 text-xs sm:text-sm font-semibold text-white hover:border-[#D18BFF] transition-colors"
              >
                <Github className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
