import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
  type PanInfo,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { FeaturedProject } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { ProjectLogo } from './ProjectsSection';
import { resolveTechIconKey, TechBrandIcon } from './TechBrandIcon';

interface CaseStudyModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

function isRealHttpUrl(url?: string): url is string {
  return Boolean(url && /^https?:\/\//i.test(url.trim()));
}

function isRepoUrl(url?: string): url is string {
  if (!isRealHttpUrl(url)) return false;
  try {
    const parsed = new URL(url.trim());
    const segments = parsed.pathname.split('/').filter(Boolean);
    return segments.length >= 2;
  } catch {
    return false;
  }
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { language, t } = useLanguage();
  const labels = EXTRA_LABELS[language].projects;
  const prefersReducedMotion = useReducedMotion();
  const dragControls = useDragControls();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  // Track viewport breakpoint so swipe-down drag only runs on the mobile bottom sheet
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Reset gallery slide whenever project changes
  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  // Body scroll lock, focus restoration, Escape close & Tab focus trap
  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 420) {
      onClose();
    }
  };

  const screenshots = project?.screenshots?.filter((src) => Boolean(src.trim())) ?? [];
  const hasLiveUrl = isRealHttpUrl(project?.liveUrl);
  const hasRepoUrl = isRepoUrl(project?.githubUrl);
  const motionDuration = prefersReducedMotion ? 0 : 0.25;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-sheet-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: motionDuration }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
        >
          <motion.div
            ref={dialogRef}
            drag={isMobile && !prefersReducedMotion ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.65 }}
            onDragEnd={handleDragEnd}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : isMobile
                  ? { y: '100%' }
                  : { opacity: 0, y: 14, scale: 0.98 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : isMobile
                  ? { y: 0 }
                  : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : isMobile
                  ? { y: '100%' }
                  : { opacity: 0, y: 14, scale: 0.98 }
            }
            transition={{ duration: motionDuration, ease: [0.22, 1, 0.36, 1] }}
            className="w-full sm:max-w-lg max-h-[88dvh] flex flex-col rounded-t-2xl sm:rounded-2xl bg-[#0D0A2A] border border-white/12 text-white overflow-hidden"
          >
            {/* Mobile Swipe Handle */}
            <div
              onPointerDown={(e) => {
                if (isMobile && !prefersReducedMotion) dragControls.start(e);
              }}
              className="sm:hidden pt-2.5 pb-1 flex justify-center shrink-0 touch-none cursor-grab active:cursor-grabbing"
            >
              <span
                aria-hidden="true"
                className="w-10 h-1 rounded-full bg-white/25"
              />
            </div>

            {/* Header: Real Logo + Name + Close Button */}
            <div
              onPointerDown={(e) => {
                const target = e.target as HTMLElement;
                if (isMobile && !prefersReducedMotion && !target.closest('button')) {
                  dragControls.start(e);
                }
              }}
              className="flex items-start justify-between gap-3 px-4 sm:px-5 pt-2 sm:pt-4 pb-3 border-b border-white/10 shrink-0 touch-none sm:touch-auto"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ProjectLogo project={project} size="modal" />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#C084FC]">
                    {t.projects.categories[project.category]}
                  </p>
                  <h3
                    id="project-sheet-title"
                    className="font-display font-bold text-lg sm:text-xl text-white leading-tight truncate"
                  >
                    {project.name}
                  </h3>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label={t.common.close}
                onClick={onClose}
                className="w-8 h-8 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.1] active:opacity-70 inline-flex items-center justify-center text-white/80 hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 flex flex-col gap-4">
              {/* Screenshot / Image Gallery (renders only when real screenshots exist) */}
              {screenshots.length > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black/40 aspect-video">
                    <img
                      src={screenshots[activeSlide]}
                      alt={`${project.name} — ${labels.screenshotsLabel} ${activeSlide + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          aria-label={t.common.previous}
                          onClick={() =>
                            setActiveSlide(
                              (prev) => (prev - 1 + screenshots.length) % screenshots.length
                            )
                          }
                          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-black/80 text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={t.common.next}
                          onClick={() =>
                            setActiveSlide((prev) => (prev + 1) % screenshots.length)
                          }
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-black/80 text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                  {screenshots.length > 1 && (
                    <div className="flex items-center justify-center gap-1.5">
                      {screenshots.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          aria-label={`${labels.screenshotsLabel} ${idx + 1}`}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === activeSlide
                              ? 'w-5 bg-[#A855F7]'
                              : 'w-1.5 bg-white/25 hover:bg-white/45'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Full Project Description */}
              <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {project.description}
              </p>

              {/* Key Features */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="flex flex-col gap-2">
                  <h4 className="text-xs font-semibold text-[#C084FC]">
                    {t.projects.modal.keyFocus}
                  </h4>
                  <ul className="flex flex-col gap-1.5">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[13px] text-white/90 leading-snug"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#C084FC] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies with Real Brand Icons & Names */}
              {project.technologies.length > 0 && (
                <div className="flex flex-col gap-2">
                  <h4 className="text-xs font-semibold text-[#C084FC]">
                    {t.projects.modal.technologies}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => {
                      const iconKey = resolveTechIconKey(tech);
                      return (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/10 bg-white/[0.04] text-xs font-medium text-white/90"
                        >
                          {iconKey && (
                            <TechBrandIcon name={iconKey} className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{tech}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Action Buttons (only rendered when real URLs exist) */}
            {(hasLiveUrl || hasRepoUrl) && (
              <div className="flex flex-wrap items-center gap-2.5 px-4 sm:px-5 pt-3 pb-[calc(0.9rem+env(safe-area-inset-bottom))] sm:pb-4 border-t border-white/10 shrink-0">
                {hasLiveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] h-10 px-4 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] active:opacity-80 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{labels.livePreview}</span>
                  </a>
                )}

                {hasRepoUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] h-10 px-4 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] active:opacity-80 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                  >
                    <Github className="w-4 h-4 text-[#C084FC] shrink-0" aria-hidden="true" />
                    <span>{labels.githubSourceCode}</span>
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
