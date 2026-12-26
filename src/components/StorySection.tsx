import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Home,
  RefreshCw,
  School,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
  type PanInfo,
} from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO_DATA, type StoryChapter } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { LeftSectionHeading } from './SketchAccents';

const UI_COPY = {
  en: {
    swipeHint: 'Swipe to explore',
    prevChapter: 'Previous',
    nextChapter: 'Next',
    chapterWord: 'Ch',
  },
  bn: {
    swipeHint: 'স্লাইড করে দেখুন',
    prevChapter: 'আগের অধ্যায়',
    nextChapter: 'পরের অধ্যায়',
    chapterWord: 'অধ্যায়',
  },
  hi: {
    swipeHint: 'स्क्रॉल करके देखें',
    prevChapter: 'पिछला अध्याय',
    nextChapter: 'अगला अध्याय',
    chapterWord: 'अध्याय',
  },
} as const;

const TRACK_HEIGHT = 172;
const WAVE_CENTER_Y = 86;
const WAVE_AMPLITUDE = 16;
const PAD_X = 72;
const MIN_STEP_X = 112;

function ChapterIcon({ icon, className }: { icon: StoryChapter['icon']; className?: string }) {
  const cls = className ?? 'w-4 h-4 text-[#C084FC] shrink-0';
  switch (icon) {
    case 'home':
      return <Home className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'school':
      return <School className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
  }
}

function getShortChapterLabel(phase: string, index: number, fallbackPrefix: string): string {
  const match = phase.match(/(\d+|[\u09E6-\u09EF]+|[\u0966-\u096F]+)/);
  if (match) {
    return `${fallbackPrefix} ${match[1]}`;
  }
  return `${fallbackPrefix} ${String(index + 1).padStart(2, '0')}`;
}

function buildWavePath(points: Array<{ x: number; y: number }>, startX: number, endX: number): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    return `M ${startX} ${points[0].y} L ${endX} ${points[0].y}`;
  }

  let d = `M ${startX} ${points[0].y} L ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  d += ` L ${endX} ${points[points.length - 1].y}`;
  return d;
}

export function StorySection() {
  const { language, t } = useLanguage();
  const ui = UI_COPY[language];
  const prefersReducedMotion = useReducedMotion();
  const dragControls = useDragControls();

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const activeTriggerIdRef = useRef<string | null>(null);

  // Swipe / mouse-drag tracking so horizontal scrolling never triggers accidental opens
  const pointerStateRef = useRef<{
    active: boolean;
    pointerType: string;
    startX: number;
    startY: number;
    startScrollLeft: number;
    moved: boolean;
  }>({
    active: false,
    pointerType: '',
    startX: 0,
    startY: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [containerWidth, setContainerWidth] = useState(0);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  // Merge translated chapter text (100% preserved) with metadata (icon, year, imageUrl)
  const chapters = useMemo(
    () =>
      t.story.chapters.map((chapter, index) => {
        const meta =
          PORTFOLIO_DATA.storyChapters.find((item) => item.id === chapter.id) ??
          PORTFOLIO_DATA.storyChapters[index];
        return {
          ...chapter,
          icon: meta?.icon ?? 'book',
          year: meta?.year,
          imageUrl: meta?.imageUrl,
        };
      }),
    [t.story.chapters]
  );

  const selectedChapter = selectedIndex !== null ? chapters[selectedIndex] ?? null : null;

  // Responsive viewport tracking for mobile bottom sheet vs desktop minimal modal
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Dynamically measure container width so desktop stretches evenly while mobile scrolls naturally
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const update = () => {
      setContainerWidth(el.clientWidth);
      setCanScrollRight(el.scrollWidth > el.clientWidth + 4);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [chapters.length]);

  // Synchronized wave geometry — node positions always match the exact SVG curve
  const { trackWidth, nodes, wavePath } = useMemo(() => {
    const count = chapters.length;
    const minTrackWidth =
      count <= 1 ? PAD_X * 2 : PAD_X * 2 + (count - 1) * MIN_STEP_X;
    const effectiveWidth =
      containerWidth > minTrackWidth ? containerWidth : minTrackWidth;
    const stepX =
      count <= 1 ? 0 : (effectiveWidth - PAD_X * 2) / (count - 1);

    const computedNodes = chapters.map((_, idx) => {
      const isTop = idx % 2 === 0;
      return {
        x: PAD_X + idx * stepX,
        y: isTop ? WAVE_CENTER_Y - WAVE_AMPLITUDE : WAVE_CENTER_Y + WAVE_AMPLITUDE,
        isTop,
      };
    });

    const path = buildWavePath(computedNodes, 0, effectiveWidth);
    return {
      trackWidth: effectiveWidth,
      nodes: computedNodes,
      wavePath: path,
    };
  }, [chapters, containerWidth]);

  // Recheck overflow indicator whenever trackWidth updates
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollRight(trackWidth > el.clientWidth + 4);
  }, [trackWidth]);

  // Scroll lock, Escape key, Tab trap & focus restoration when sheet/modal is open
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

      if (event.key === 'ArrowRight' && selectedIndex < chapters.length - 1) {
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
      if (activeTriggerIdRef.current) {
        triggerRefs.current.get(activeTriggerIdRef.current)?.focus({ preventScroll: true });
      }
    };
  }, [selectedIndex, chapters.length]);

  const handleOpenChapter = (index: number, chapterId: string) => {
    if (pointerStateRef.current.moved) return;
    activeTriggerIdRef.current = chapterId;
    setSelectedIndex(index);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    pointerStateRef.current = {
      active: true,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    if (!state.active) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
      state.moved = true;
    }

    // Smooth mouse-drag scrolling on desktop; mobile uses native momentum scrolling
    if (state.pointerType === 'mouse' && scrollRef.current && Math.abs(dx) > 4) {
      scrollRef.current.scrollLeft = state.startScrollLeft - dx;
    }
  };

  const handlePointerEnd = () => {
    pointerStateRef.current.active = false;
    // Release moved flag on the next tick so the trailing click event sees whether it was a swipe
    window.setTimeout(() => {
      pointerStateRef.current.moved = false;
    }, 0);
  };

  const handleTimelineKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' && idx < chapters.length - 1) {
      e.preventDefault();
      const next = chapters[idx + 1];
      triggerRefs.current.get(next.id)?.focus();
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      const prev = chapters[idx - 1];
      triggerRefs.current.get(prev.id)?.focus();
    }
  };

  const handleSheetDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 420) {
      setSelectedIndex(null);
    }
  };

  const sheetDuration = prefersReducedMotion ? 0 : 0.28;

  return (
    <section id="story" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        <LeftSectionHeading
          prefix={t.story.titlePrefix}
          accent={t.story.titleAccent}
        />

        {/* Borderless Interactive Horizontal Wave Timeline */}
        <div className="flex flex-col gap-1">
          <div
            ref={scrollRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onPointerLeave={handlePointerEnd}
            role="region"
            aria-label={`${t.story.titlePrefix} ${t.story.titleAccent}`}
            className={`relative w-full overflow-x-auto no-scrollbar snap-x snap-proximity ${
              canScrollRight ? 'cursor-grab active:cursor-grabbing' : ''
            }`}
          >
            <div
              className="relative select-none"
              style={{ width: `${trackWidth}px`, height: `${TRACK_HEIGHT}px` }}
            >
              {/* Synchronized Curved SVG Wave Line (left-to-right drawing animation) */}
              <svg
                width={trackWidth}
                height={TRACK_HEIGHT}
                viewBox={`0 0 ${trackWidth} ${TRACK_HEIGHT}`}
                fill="none"
                aria-hidden="true"
                className="pointer-events-none block"
              >
                <defs>
                  <linearGradient id="storyWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9333EA" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#C084FC" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.85" />
                  </linearGradient>
                </defs>
                {/* Faint guide track so nodes never float in empty space during draw */}
                <path
                  d={wavePath}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <motion.path
                  d={wavePath}
                  stroke="url(#storyWaveGradient)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </svg>

              {/* Clickable Chapter Nodes & Alternating Labels */}
              {chapters.map((chapter, index) => {
                const node = nodes[index];
                if (!node) return null;
                const isActive = selectedIndex === index;
                const shortPhase = getShortChapterLabel(chapter.phase, index, ui.chapterWord);

                return (
                  <motion.div
                    key={chapter.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      delay: prefersReducedMotion ? 0 : Math.min(index * 0.045, 0.3),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="snap-start absolute top-0 h-full flex items-center justify-center"
                    style={{
                      width: `${MIN_STEP_X}px`,
                      left: `${node.x - MIN_STEP_X / 2}px`,
                    }}
                  >
                    <button
                      ref={(el) => {
                        if (el) triggerRefs.current.set(chapter.id, el);
                        else triggerRefs.current.delete(chapter.id);
                      }}
                      type="button"
                      onClick={() => handleOpenChapter(index, chapter.id)}
                      onKeyDown={(e) => handleTimelineKeyDown(e, index)}
                      aria-label={`${chapter.phase}${chapter.year ? `, ${chapter.year}` : ''}: ${chapter.title}`}
                      aria-haspopup="dialog"
                      aria-expanded={isActive}
                      className="group relative w-full min-w-[44px] h-full cursor-pointer transition-opacity duration-150 active:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70 rounded-lg"
                    >
                      {/* Circular Node pinned exactly on the curved SVG line */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-150 ${
                          isActive
                            ? 'w-[11px] h-[11px] bg-[#C084FC] border-white'
                            : 'w-[9px] h-[9px] bg-[#0D0A2A] border-[#A855F7] group-hover:bg-[#A855F7] group-hover:border-white'
                        }`}
                        style={{ top: `${node.y}px` }}
                      />

                      {/* Subtle alternating stem connector */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-1/2 -translate-x-1/2 w-[1px] transition-colors duration-150 ${
                          isActive ? 'bg-[#C084FC]/80' : 'bg-white/15 group-hover:bg-[#C084FC]/50'
                        }`}
                        style={
                          node.isTop
                            ? { top: `${node.y - 14}px`, height: '9px' }
                            : { top: `${node.y + 5}px`, height: '9px' }
                        }
                      />

                      {/* Chapter Metadata (Number + Year + Original Title) alternating Above/Below */}
                      <span
                        className={`absolute left-1/2 -translate-x-1/2 w-[124px] px-1 flex flex-col items-center text-center gap-0.5 pointer-events-none ${
                          node.isTop ? 'justify-end' : 'justify-start'
                        }`}
                        style={
                          node.isTop
                            ? { bottom: `${TRACK_HEIGHT - node.y + 15}px` }
                            : { top: `${node.y + 15}px` }
                        }
                      >
                        <span
                          className={`text-[11px] font-medium leading-none transition-colors duration-150 whitespace-nowrap ${
                            isActive ? 'text-[#D8B4FE]' : 'text-[#C084FC]'
                          }`}
                        >
                          {shortPhase}
                          {chapter.year ? (
                            <span className="text-white/60 font-mono"> · {chapter.year}</span>
                          ) : null}
                        </span>
                        <span
                          className={`text-[12px] font-display font-semibold leading-tight line-clamp-2 transition-colors duration-150 ${
                            isActive
                              ? 'text-[#E9D5FF]'
                              : 'text-white/90 group-hover:text-white'
                          }`}
                        >
                          {chapter.title}
                        </span>
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Subtle swipe hint — shown only when timeline actually overflows horizontally */}
          {canScrollRight && (
            <div
              aria-hidden="true"
              className="flex items-center justify-end gap-1 text-[11px] text-white/45 pt-0.5"
            >
              <span>{ui.swipeHint}</span>
              <ArrowRight className="w-3 h-3 text-[#C084FC]/80" />
            </div>
          )}
        </div>
      </div>

      {/* Expandable Chapter Details — Mobile Bottom Sheet / Desktop Minimal Modal */}
      <AnimatePresence>
        {selectedChapter && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="story-chapter-title"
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

              {/* Header */}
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
                  <div className="pt-1 shrink-0">
                    <ChapterIcon icon={selectedChapter.icon} className="w-4 h-4 text-[#C084FC]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#C084FC] leading-snug">
                      {selectedChapter.phase}
                      {selectedChapter.year ? (
                        <span className="text-white/65 font-mono"> · {selectedChapter.year}</span>
                      ) : null}
                    </p>
                    <h3
                      id="story-chapter-title"
                      className="font-display font-bold text-base sm:text-lg text-white leading-snug mt-0.5"
                    >
                      {selectedChapter.title}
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

              {/* Scrollable Full Original Content */}
              <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 flex flex-col gap-3">
                {selectedChapter.imageUrl && (
                  <img
                    src={selectedChapter.imageUrl}
                    alt={selectedChapter.title}
                    className="w-full rounded-xl border border-white/10 object-cover max-h-60 bg-black/30"
                  />
                )}

                <p className="text-[13px] sm:text-sm text-white/95 leading-relaxed">
                  {selectedChapter.summary}
                </p>

                <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-relaxed pt-2 border-t border-white/10">
                  {selectedChapter.details}
                </p>
              </div>

              {/* Previous / Next Chapter Navigation */}
              <div className="flex items-center justify-between gap-2 px-4 sm:px-5 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-3.5 border-t border-white/10 shrink-0">
                <button
                  type="button"
                  disabled={selectedIndex === 0}
                  onClick={() => setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))}
                  className="min-h-[44px] px-2.5 inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium text-[#C084FC] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{ui.prevChapter}</span>
                </button>

                <span className="text-[11px] font-mono text-white/50 tabular-nums">
                  {selectedIndex + 1} / {chapters.length}
                </span>

                <button
                  type="button"
                  disabled={selectedIndex === chapters.length - 1}
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev !== null && prev < chapters.length - 1 ? prev + 1 : prev
                    )
                  }
                  className="min-h-[44px] px-2.5 inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium text-[#C084FC] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                >
                  <span>{ui.nextChapter}</span>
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
