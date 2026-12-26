import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  School,
  Sprout,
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
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { LeftSectionHeading } from './SketchAccents';

const UI_COPY = {
  en: {
    tapHint: 'Tap any point to view details',
    prev: 'Previous',
    next: 'Next',
  },
  bn: {
    tapHint: 'যেকোনো পয়েন্টে ট্যাপ করে বিস্তারিত দেখুন',
    prev: 'আগের ধাপ',
    next: 'পরের ধাপ',
  },
  hi: {
    tapHint: 'विवरण देखने के लिए किसी भी बिंदु पर टैप करें',
    prev: 'पिछला',
    next: 'अगला',
  },
} as const;

/**
 * Exact anchor coordinates (%) pinned onto the 720x1000 transparent braided purple rope tree
 * in chronological roots-to-crown order matching PORTFOLIO_DATA.educationTimeline.
 * Short labels keep the tree ultra-clean beforehand; tapping opens 100% full original details.
 */
const TREE_STAGES: ReadonlyArray<{
  id: string;
  x: number;
  y: number;
  labelAlign: 'below-center' | 'below-right' | 'above-left' | 'above-right' | 'above-center';
  shortLabel: { en: string; bn: string; hi: string };
}> = [
  {
    id: 'icds',
    x: 24,
    y: 78,
    labelAlign: 'below-center',
    shortLabel: { en: 'ICDS', bn: 'ICDS', hi: 'ICDS' },
  },
  {
    id: 'kanchichak-primary',
    x: 74,
    y: 61,
    labelAlign: 'below-right',
    shortLabel: { en: 'Kanchichak', bn: 'কাঞ্চিচক', hi: 'कांचीचक' },
  },
  {
    id: 'jalchak-nursery',
    x: 26,
    y: 45,
    labelAlign: 'above-left',
    shortLabel: { en: 'Jalchak Nursery', bn: 'জলচক নার্সারি', hi: 'जलचक नर्सरी' },
  },
  {
    id: 'jalchak-nateswari',
    x: 72,
    y: 34,
    labelAlign: 'above-right',
    shortLabel: { en: 'Class 5–12', bn: 'ক্লাস ৫–১২', hi: 'कक्षा 5–12' },
  },
  {
    id: 'eiilm-bca',
    x: 52,
    y: 14,
    labelAlign: 'above-center',
    shortLabel: { en: 'BCA · 2025', bn: 'BCA · ২০২৫', hi: 'BCA · 2025' },
  },
];

function StageIcon({ id, isCurrent }: { id: string; isCurrent: boolean }) {
  const cls = 'w-4 h-4 text-[#C084FC] shrink-0';
  if (id === 'icds') return <Sprout className={cls} aria-hidden="true" />;
  if (id === 'jalchak-nateswari') return <School className={cls} aria-hidden="true" />;
  if (isCurrent) return <GraduationCap className={cls} aria-hidden="true" />;
  return <BookOpen className={cls} aria-hidden="true" />;
}

function getLabelOffsetClass(align: (typeof TREE_STAGES)[number]['labelAlign']): string {
  switch (align) {
    case 'below-center':
      return 'top-full mt-0.5 left-1/2 -translate-x-1/2';
    case 'below-right':
      return 'top-full mt-0.5 right-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2';
    case 'above-left':
      return 'bottom-full mb-0.5 left-0 sm:left-1/2 sm:-translate-x-1/2';
    case 'above-right':
      return 'bottom-full mb-0.5 right-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2';
    case 'above-center':
      return 'bottom-full mb-0.5 left-1/2 -translate-x-1/2';
  }
}

export function EducationSection() {
  const { language, t } = useLanguage();
  const ui = UI_COPY[language];
  const prefersReducedMotion = useReducedMotion();
  const dragControls = useDragControls();
  const labels = EXTRA_LABELS[language].educationAndResults;

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const lastTriggerIdRef = useRef<string | null>(null);

  const timeline = t.education.timeline;
  const selectedEdu = selectedIndex !== null ? timeline[selectedIndex] ?? null : null;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Body scroll lock, Escape, Arrow navigation, Tab focus trap & focus restoration
  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedIndex(null);
        return;
      }
      if (event.key === 'ArrowRight' && selectedIndex < timeline.length - 1) {
        setSelectedIndex(selectedIndex + 1);
        return;
      }
      if (event.key === 'ArrowLeft' && selectedIndex > 0) {
        setSelectedIndex(selectedIndex - 1);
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

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (lastTriggerIdRef.current) {
        triggerRefs.current.get(lastTriggerIdRef.current)?.focus({ preventScroll: true });
      }
    };
  }, [selectedIndex, timeline.length]);

  const handleSheetDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 420) {
      setSelectedIndex(null);
    }
  };

  const sheetDuration = prefersReducedMotion ? 0 : 0.28;

  return (
    <section id="education" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-2.5">
        <LeftSectionHeading
          prefix={labels.titlePrefix}
          accent={labels.titleAccent}
        />

        {/* Compact Transparent Braided Purple Rope Tree with Short Heading Nodes Only */}
        <div className="flex flex-col items-center gap-1.5 pt-1">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] aspect-[720/1000] mx-auto"
          >
            <img
              src="/assets/education-rope-tree.png"
              alt={`${labels.titlePrefix} ${labels.titleAccent}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain select-none pointer-events-none"
            />

            {/* Interactive Milestone Nodes + Compact Short Headings */}
            {timeline.map((edu, idx) => {
              const stage = TREE_STAGES.find((s) => s.id === edu.id) ?? TREE_STAGES[idx];
              if (!stage) return null;
              const isActive = selectedIndex === idx;
              const shortHeading =
                stage.shortLabel[language] ??
                PORTFOLIO_DATA.educationTimeline[idx]?.institution ??
                edu.institution;

              return (
                <div
                  key={edu.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ left: `${stage.x}%`, top: `${stage.y}%` }}
                >
                  <button
                    ref={(el) => {
                      if (el) triggerRefs.current.set(edu.id, el);
                      else triggerRefs.current.delete(edu.id);
                    }}
                    type="button"
                    onClick={() => {
                      lastTriggerIdRef.current = edu.id;
                      setSelectedIndex(idx);
                    }}
                    aria-label={`${edu.institution} — ${edu.level}`}
                    aria-haspopup="dialog"
                    aria-expanded={isActive}
                    className="group relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B4FE]"
                  >
                    {/* Subtle ring emphasis when selected */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute w-7 h-7 rounded-full bg-[#C084FC]/30 border border-[#E9D5FF]/75"
                      />
                    )}

                    {/* Pearl-brass eyelet node pinned directly onto the rope branch */}
                    <span
                      aria-hidden="true"
                      className={`relative rounded-full border-2 transition-all duration-150 ${
                        isActive
                          ? 'w-4 h-4 bg-[#FFF7ED] border-[#E8C89B]'
                          : 'w-3.5 h-3.5 bg-[#FDEBD0] border-[#9C7854] group-hover:scale-110 group-hover:border-[#FDE6C4]'
                      }`}
                    />

                    {/* Short Heading Label visible beforehand (full details open on tap) */}
                    <span
                      className={`pointer-events-none absolute whitespace-nowrap px-2 py-0.5 rounded-full border text-[11px] sm:text-xs font-display font-semibold leading-tight backdrop-blur-sm transition-colors duration-150 ${getLabelOffsetClass(
                        stage.labelAlign
                      )} ${
                        isActive
                          ? 'bg-[#6D28D9]/90 border-[#E9D5FF] text-white'
                          : 'bg-[#0E0922]/88 border-[#A855F7]/50 text-white group-hover:border-[#D8B4FE] group-hover:bg-[#1E1145]/95'
                      }`}
                    >
                      {shortHeading}
                    </span>
                  </button>
                </div>
              );
            })}
          </motion.div>

          <p className="text-[11px] text-white/50 text-center">{ui.tapHint}</p>
        </div>
      </div>

      {/* Tap-to-Read Full Original Education Stage Details (Mobile Bottom Sheet / Desktop Modal) */}
      <AnimatePresence>
        {selectedEdu && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="education-detail-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: sheetDuration }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedIndex(null);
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
              onDragEnd={handleSheetDragEnd}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : isMobile
                    ? { y: '100%' }
                    : { opacity: 0, y: 12, scale: 0.98 }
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
                    : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: sheetDuration, ease: [0.22, 1, 0.36, 1] }}
              className="w-full sm:max-w-lg max-h-[85dvh] flex flex-col rounded-t-2xl sm:rounded-2xl bg-[#0D0A2A] border border-white/12 text-white overflow-hidden"
            >
              {/* Mobile Swipe Handle */}
              <div
                onPointerDown={(e) => {
                  if (isMobile && !prefersReducedMotion) dragControls.start(e);
                }}
                className="sm:hidden pt-2.5 pb-1 flex justify-center shrink-0 touch-none cursor-grab active:cursor-grabbing"
              >
                <span aria-hidden="true" className="w-10 h-1 rounded-full bg-white/25" />
              </div>

              {/* Header with Full Original Institution Name */}
              <div
                onPointerDown={(e) => {
                  const target = e.target as HTMLElement;
                  if (isMobile && !prefersReducedMotion && !target.closest('button')) {
                    dragControls.start(e);
                  }
                }}
                className="flex items-start justify-between gap-3 px-4 sm:px-5 pt-2 sm:pt-4 pb-3 border-b border-white/10 shrink-0 touch-none sm:touch-auto"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="mt-0.5 w-8 h-8 rounded-full border border-[#C084FC]/50 bg-[#7E22CE]/25 flex items-center justify-center shrink-0">
                    <StageIcon id={selectedEdu.id} isCurrent={Boolean(selectedEdu.status)} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#C084FC] leading-snug">
                      {selectedEdu.level}
                    </p>
                    <h3
                      id="education-detail-title"
                      className="font-display font-bold text-base sm:text-lg text-white leading-snug mt-0.5"
                    >
                      {selectedEdu.institution}
                    </h3>
                  </div>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label={t.common.close}
                  onClick={() => setSelectedIndex(null)}
                  className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 inline-flex items-center justify-center rounded-lg text-white/75 hover:text-white hover:bg-white/[0.06] active:opacity-70 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Full Original Details */}
              <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 flex flex-col gap-3">
                <p className="text-[13px] sm:text-sm text-white/95 leading-relaxed">
                  {selectedEdu.details}
                </p>

                {selectedEdu.status && (
                  <span className="self-start inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-[#7E22CE]/85 to-[#9333EA]/85 border border-[#D8B4FE]/45 text-xs font-semibold text-white">
                    {selectedEdu.status}
                  </span>
                )}
              </div>

              {/* Previous / Next Stage Navigation */}
              <div className="flex items-center justify-between gap-2 px-4 sm:px-5 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-3.5 border-t border-white/10 shrink-0">
                <button
                  type="button"
                  disabled={selectedIndex === 0}
                  onClick={() =>
                    setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))
                  }
                  className="min-h-[44px] px-2.5 inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium text-[#C084FC] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{ui.prev}</span>
                </button>

                <span className="text-[11px] font-mono text-white/50 tabular-nums">
                  {selectedIndex + 1} / {timeline.length}
                </span>

                <button
                  type="button"
                  disabled={selectedIndex === timeline.length - 1}
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev !== null && prev < timeline.length - 1 ? prev + 1 : prev
                    )
                  }
                  className="min-h-[44px] px-2.5 inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium text-[#C084FC] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                >
                  <span>{ui.next}</span>
                  <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
