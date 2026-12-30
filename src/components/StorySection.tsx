import {
  BookOpen,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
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

const ICON_BADGE_STYLES = [
  'bg-gradient-to-br from-[#7c3aed]/90 to-[#4c1d95]/95 border-[#a855f7]/70 shadow-[0_0_16px_-4px_rgba(168,85,247,0.58)]',
  'bg-gradient-to-br from-[#2563eb]/90 to-[#1e3a8a]/95 border-[#60a5fa]/70 shadow-[0_0_16px_-4px_rgba(96,165,250,0.52)]',
  'bg-gradient-to-br from-[#c026d3]/90 to-[#701a75]/95 border-[#e879f9]/70 shadow-[0_0_16px_-4px_rgba(217,70,239,0.52)]',
] as const;

const CONNECTOR_GRADIENTS = [
  {
    left: 'from-[#a855f7]/70 to-[#c084fc]/90',
    right: 'from-[#c084fc]/90 to-[#60a5fa]/65',
  },
  {
    left: 'from-[#60a5fa]/70 to-[#a855f7]/90',
    right: 'from-[#a855f7]/90 to-[#e879f9]/65',
  },
  {
    left: 'from-[#e879f9]/70 to-[#c084fc]/90',
    right: 'from-[#c084fc]/90 to-[#a855f7]/65',
  },
] as const;

function ChapterIcon({ icon, className }: { icon: StoryChapter['icon']; className?: string }) {
  const cls = className ?? 'w-5 h-5 text-white shrink-0';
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
    const rawNum = match[1];
    const padded = /^[0-9]$/.test(rawNum) ? `0${rawNum}` : rawNum;
    return `${fallbackPrefix} ${padded}`;
  }
  return `${fallbackPrefix} ${String(index + 1).padStart(2, '0')}`;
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

  const [canScrollRight, setCanScrollRight] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  // Merge 100% preserved original chapter copy with icon, year, and optional photo metadata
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

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const update = () => {
      setCanScrollRight(el.scrollWidth > el.clientWidth + 4);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [chapters.length]);

  // Body scroll lock, Escape, Arrow keys, Tab trap & focus restoration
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

    if (state.pointerType === 'mouse' && scrollRef.current && Math.abs(dx) > 4) {
      scrollRef.current.scrollLeft = state.startScrollLeft - dx;
    }
  };

  const handlePointerEnd = () => {
    pointerStateRef.current.active = false;
    window.setTimeout(() => {
      pointerStateRef.current.moved = false;
    }, 0);
  };

  const handleTimelineKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' && idx < chapters.length - 1) {
      e.preventDefault();
      const nextBtn = triggerRefs.current.get(chapters[idx + 1].id);
      nextBtn?.focus();
      nextBtn?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      const prevBtn = triggerRefs.current.get(chapters[idx - 1].id);
      prevBtn?.focus();
      prevBtn?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const handleSheetDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 420) {
      setSelectedIndex(null);
    }
  };

  const sheetDuration = prefersReducedMotion ? 0 : 0.28;

  return (
    <section id="story" className="py-2.5 sm:py-3.5 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <div className="max-w-5xl mx-auto flex flex-col gap-2.5">
        <LeftSectionHeading
          prefix={t.story.titlePrefix}
          accent={t.story.titleAccent}
        />

        {/* Modern Compact Horizontal Timeline (always single-row) */}
        <div className="flex flex-col gap-2">
          <div
            ref={scrollRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onPointerLeave={handlePointerEnd}
            role="region"
            aria-label={`${t.story.titlePrefix} ${t.story.titleAccent}`}
            className={`w-full min-w-0 overflow-x-auto no-scrollbar snap-x snap-proximity scroll-smooth py-1 ${
              canScrollRight ? 'cursor-grab active:cursor-grabbing' : ''
            }`}
          >
            <div className="flex flex-nowrap items-start w-max min-w-full justify-start sm:justify-center select-none px-0.5">
              {chapters.map((chapter, index) => {
                const isActive = selectedIndex === index;
                const shortPhase = getShortChapterLabel(chapter.phase, index, ui.chapterWord);
                const badgeStyle = ICON_BADGE_STYLES[index % ICON_BADGE_STYLES.length];
                const connector = CONNECTOR_GRADIENTS[index % CONNECTOR_GRADIENTS.length];

                return (
                  <div key={chapter.id} className="flex items-start shrink-0 snap-start">
                    {/* Chapter Node Button (no big card or box) */}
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
                      className="group w-[112px] sm:w-[126px] flex flex-col items-center gap-2 text-center cursor-pointer transition-transform duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]/80 rounded-xl"
                    >
                      {/* Top Rounded Label: Chapter Number & Year */}
                      <span className="h-[24px] flex items-center justify-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-[2.5px] rounded-full border text-[11px] font-medium leading-tight whitespace-nowrap transition-colors duration-150 ${
                            isActive
                              ? 'border-[#C084FC] bg-[#7E22CE]/35 text-white'
                              : 'border-[#A855F7]/45 bg-[#120a2c]/80 text-white/90 group-hover:border-[#C084FC]'
                          }`}
                        >
                          <Calendar
                            className="w-3 h-3 text-[#C084FC] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-mono">{shortPhase}</span>
                          {chapter.year ? (
                            <span className="font-mono text-white/80">· {chapter.year}</span>
                          ) : null}
                        </span>
                      </span>

                      {/* Middle Icon (44px mobile / 48px desktop, 12px radius) */}
                      <span
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-[12px] border flex items-center justify-center transition-all duration-150 group-hover:brightness-110 ${badgeStyle} ${
                          isActive ? 'ring-2 ring-[#E9D5FF]/65 ring-offset-2 ring-offset-[#0b061d]' : ''
                        }`}
                      >
                        <ChapterIcon
                          icon={chapter.icon}
                          className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-white shrink-0"
                        />
                      </span>

                      {/* Bottom Chapter Title (13-14px) */}
                      <span
                        className={`text-[13px] sm:text-[14px] font-display font-bold leading-tight line-clamp-2 px-0.5 transition-colors duration-150 ${
                          isActive
                            ? 'text-[#E9D5FF]'
                            : 'text-white/95 group-hover:text-white'
                        }`}
                      >
                        {chapter.title}
                      </span>
                    </button>

                    {/* Thin Gradient Connector Line + Double Arrow aligned with Icon Center */}
                    {index < chapters.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="shrink-0 pt-[32px] mx-1.5 sm:mx-2 flex items-center"
                      >
                        <div className="h-11 sm:h-12 flex items-center">
                          <span
                            className={`w-3.5 sm:w-6 h-[2px] rounded-full bg-gradient-to-r ${connector.left}`}
                          />
                          <ChevronsRight className="w-4 h-4 text-[#C084FC] shrink-0 mx-0.5" />
                          <span
                            className={`w-3.5 sm:w-6 h-[2px] rounded-full bg-gradient-to-r ${connector.right}`}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subtle Swipe to explore hint */}
          {canScrollRight && (
            <div aria-hidden="true" className="flex justify-center pt-0.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[11px] font-medium text-white/70">
                <ChevronsLeft className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>{ui.swipeHint}</span>
                <ChevronsRight className="w-3.5 h-3.5 text-[#C084FC]" />
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Expandable Chapter Details — Mobile Bottom Sheet / Desktop Minimal Modal (100% preserved) */}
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
                        <span className="text-white/70 font-mono"> · {selectedChapter.year}</span>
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

              {/* Scrollable Full Original Story */}
              <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 flex flex-col gap-3">
                {selectedChapter.imageUrl && (
                  <img
                    src={selectedChapter.imageUrl}
                    alt={selectedChapter.title}
                    loading="lazy"
                    decoding="async"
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
                  onClick={() =>
                    setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))
                  }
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
