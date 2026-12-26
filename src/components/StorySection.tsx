import {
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
import { useEffect, useId, useMemo, useRef, useState } from 'react';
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

const TRACK_HEIGHT = 186;
const WAVE_CENTER_Y = 93;
const WAVE_AMPLITUDE = 18;
const PAD_LEFT = 92; // generous room for realistic knot + frayed purple tassel
const PAD_RIGHT = 78; // generous room for trailing continuation dots
const MIN_STEP_X = 114;
const ROPE_HALF_WIDTH = 5.5; // ~11px realistic visual rope thickness

interface CurvePoint {
  x: number;
  y: number;
  nx: number;
  ny: number;
  tx: number;
  ty: number;
  s: number;
}

interface RopeStrandSegment {
  key: string;
  d: string;
  stroke: string;
  width: number;
  z: number;
  opacity: number;
  fiberD?: string;
  fiberStroke?: string;
}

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

function cubicBezierPoint(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  t: number
): { x: number; y: number } {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
}

function buildRopeCurveData(
  nodes: Array<{ x: number; y: number }>,
  knotX: number
): {
  basePath: string;
  strandSegments: RopeStrandSegment[];
  trailingDots: Array<{ x: number; y: number; r: number; opacity: number }>;
  knotPoint: CurvePoint;
} {
  if (nodes.length === 0) {
    return {
      basePath: '',
      strandSegments: [],
      trailingDots: [],
      knotPoint: { x: knotX, y: WAVE_CENTER_Y, nx: 0, ny: -1, tx: 1, ty: 0, s: 0 },
    };
  }

  // Build smooth cubic Bezier segments from knot -> node 0 -> node 1 -> ... -> last node
  const first = nodes[0];
  const rawSamples: Array<{ x: number; y: number }> = [];

  // Gentle organic entry curve from knot into Chapter 1 node
  const leadStart = { x: knotX, y: first.y + 10 };
  const leadC1 = { x: knotX + (first.x - knotX) * 0.42, y: first.y + 11 };
  const leadC2 = { x: knotX + (first.x - knotX) * 0.65, y: first.y };
  let basePath = `M ${leadStart.x.toFixed(1)} ${leadStart.y.toFixed(1)} C ${leadC1.x.toFixed(1)} ${leadC1.y.toFixed(1)}, ${leadC2.x.toFixed(1)} ${leadC2.y.toFixed(1)}, ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;

  const leadSteps = 12;
  for (let i = 0; i <= leadSteps; i++) {
    rawSamples.push(cubicBezierPoint(leadStart, leadC1, leadC2, first, i / leadSteps));
  }

  // Wave curves between every pair of consecutive chapter nodes
  for (let i = 0; i < nodes.length - 1; i++) {
    const p0 = nodes[i];
    const p3 = nodes[i + 1];
    const midX = (p0.x + p3.x) / 2;
    const p1 = { x: midX, y: p0.y };
    const p2 = { x: midX, y: p3.y };
    basePath += ` C ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}, ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`;

    const segSteps = 28;
    for (let s = 1; s <= segSteps; s++) {
      rawSamples.push(cubicBezierPoint(p0, p1, p2, p3, s / segSteps));
    }
  }

  // Compute cumulative arc length, tangent, and unit normal at every sample
  const points: CurvePoint[] = [];
  let totalLen = 0;
  for (let i = 0; i < rawSamples.length; i++) {
    const prev = rawSamples[Math.max(0, i - 1)];
    const next = rawSamples[Math.min(rawSamples.length - 1, i + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const mag = Math.hypot(dx, dy) || 1;
    const tx = dx / mag;
    const ty = dy / mag;
    const nx = -ty;
    const ny = tx;

    if (i > 0) {
      totalLen += Math.hypot(rawSamples[i].x - rawSamples[i - 1].x, rawSamples[i].y - rawSamples[i - 1].y);
    }

    points.push({
      x: rawSamples[i].x,
      y: rawSamples[i].y,
      nx,
      ny,
      tx,
      ty,
      s: totalLen,
    });
  }

  // Generate 3 intertwined helical twisted rope plies along exact arc length
  const strandSegments: RopeStrandSegment[] = [];
  const sampleStepPx = 4.2;
  const twistFreq = 0.24; // tight authentic diagonal twist spacing
  const numStrands = 3;

  // Resample evenly by arc length for silky uniform braid spacing
  const uniformPts: CurvePoint[] = [];
  let targetS = 0;
  let ptr = 0;
  while (targetS <= totalLen) {
    while (ptr < points.length - 2 && points[ptr + 1].s < targetS) {
      ptr++;
    }
    const a = points[ptr];
    const b = points[ptr + 1] ?? a;
    const span = b.s - a.s || 1;
    const ratio = Math.max(0, Math.min(1, (targetS - a.s) / span));
    uniformPts.push({
      x: a.x + (b.x - a.x) * ratio,
      y: a.y + (b.y - a.y) * ratio,
      nx: a.nx + (b.nx - a.nx) * ratio,
      ny: a.ny + (b.ny - a.ny) * ratio,
      tx: a.tx + (b.tx - a.tx) * ratio,
      ty: a.ty + (b.ty - a.ty) * ratio,
      s: targetS,
    });
    targetS += sampleStepPx;
  }

  for (let i = 0; i < uniformPts.length - 1; i++) {
    const pA = uniformPts[i];
    const pB = uniformPts[i + 1];

    for (let strand = 0; strand < numStrands; strand++) {
      const phase = (strand * Math.PI * 2) / numStrands;
      const angleA = pA.s * twistFreq + phase;
      const angleB = pB.s * twistFreq + phase;
      const midAngle = (angleA + angleB) / 2;

      const offsetA = Math.sin(angleA) * (ROPE_HALF_WIDTH * 0.62);
      const offsetB = Math.sin(angleB) * (ROPE_HALF_WIDTH * 0.62);
      const z = Math.cos(midAngle); // -1 (back) to +1 (front)

      // Slight lighting modulation based on vertical normal (top-lit studio look)
      const lightBias = z * 0.72 + (-pA.ny) * 0.28;
      let stroke = '#3B0764';
      let fiberStroke = 'rgba(255,255,255,0.08)';
      let width = 3.2;

      if (lightBias > 0.52) {
        stroke = '#C084FC';
        fiberStroke = 'rgba(250,245,255,0.45)';
        width = 4.1;
      } else if (lightBias > 0.22) {
        stroke = '#9333EA';
        fiberStroke = 'rgba(233,213,255,0.28)';
        width = 3.9;
      } else if (lightBias > -0.1) {
        stroke = '#7E22CE';
        fiberStroke = 'rgba(216,180,254,0.16)';
        width = 3.6;
      } else if (lightBias > -0.42) {
        stroke = '#581C87';
        fiberStroke = 'rgba(192,132,252,0.09)';
        width = 3.4;
      }

      const x1 = pA.x + pA.nx * offsetA;
      const y1 = pA.y + pA.ny * offsetA;
      const x2 = pB.x + pB.nx * offsetB;
      const y2 = pB.y + pB.ny * offsetB;

      // Micro-fiber ridge running slightly above center of front-facing plies
      const ridgeOffset = -0.9;
      const fx1 = x1 + pA.nx * ridgeOffset;
      const fy1 = y1 + pA.ny * ridgeOffset;
      const fx2 = x2 + pB.nx * ridgeOffset;
      const fy2 = y2 + pB.ny * ridgeOffset;

      strandSegments.push({
        key: `${strand}-${i}`,
        d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        stroke,
        width,
        z,
        opacity: z > -0.35 ? 1 : 0.88,
        fiberD:
          z > 0.05
            ? `M ${fx1.toFixed(1)} ${fy1.toFixed(1)} L ${fx2.toFixed(1)} ${fy2.toFixed(1)}`
            : undefined,
        fiberStroke,
      });
    }
  }

  // Depth-sort back plies behind front plies so the 3D twist genuinely interlocks
  strandSegments.sort((a, b) => a.z - b.z);

  // Subtle trailing dots curving beyond the last chapter node
  const last = nodes[nodes.length - 1];
  const trailingDots = [
    { x: last.x + 18, y: last.y + 4, r: 2.3, opacity: 0.78 },
    { x: last.x + 31, y: last.y + 11, r: 1.9, opacity: 0.54 },
    { x: last.x + 42, y: last.y + 20, r: 1.5, opacity: 0.34 },
    { x: last.x + 51, y: last.y + 30, r: 1.15, opacity: 0.18 },
  ];

  return {
    basePath,
    strandSegments,
    trailingDots,
    knotPoint: points[0],
  };
}

/**
 * Hand-crafted left rope knot and frayed purple tassel threads anchoring the beginning of the journey.
 */
function RopeKnotAndTassel({ x, y }: { x: number; y: number }) {
  const tasselThreads = useMemo(
    () => [
      { dx: -34, dy: -16, cy: -10, color: '#6B21A8', w: 1.6 },
      { dx: -40, dy: -11, cy: -8, color: '#A855F7', w: 1.4 },
      { dx: -44, dy: -6, cy: -4, color: '#7E22CE', w: 1.7 },
      { dx: -38, dy: -3, cy: -2, color: '#C084FC', w: 1.2 },
      { dx: -47, dy: 2, cy: 0, color: '#581C87', w: 1.8 },
      { dx: -43, dy: 6, cy: 3, color: '#9333EA', w: 1.5 },
      { dx: -46, dy: 11, cy: 6, color: '#C084FC', w: 1.25 },
      { dx: -39, dy: 15, cy: 8, color: '#7E22CE', w: 1.65 },
      { dx: -42, dy: 20, cy: 11, color: '#4C1D95', w: 1.75 },
      { dx: -35, dy: 23, cy: 14, color: '#A855F7', w: 1.35 },
      { dx: -30, dy: 26, cy: 16, color: '#6B21A8', w: 1.5 },
      { dx: -26, dy: 28, cy: 18, color: '#9333EA', w: 1.2 },
      { dx: -32, dy: 11, cy: 5, color: '#E9D5FF', w: 0.75 },
      { dx: -36, dy: -1, cy: -1, color: '#E9D5FF', w: 0.75 },
      { dx: -29, dy: 20, cy: 12, color: '#D8B4FE', w: 0.75 },
    ],
    []
  );

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Soft ambient shadow behind knot & tassel */}
      <ellipse cx="-14" cy="7" rx="20" ry="11" fill="rgba(0,0,0,0.42)" />

      {/* Frayed twisted tassel strands fanning gracefully down-left */}
      <g>
        {tasselThreads.map((t, idx) => (
          <path
            key={idx}
            d={`M -5 0 Q ${t.dx * 0.45} ${t.cy} ${t.dx} ${t.dy}`}
            stroke={t.color}
            strokeWidth={t.w}
            strokeLinecap="round"
            fill="none"
            opacity={t.w < 1 ? 0.55 : 0.92}
          />
        ))}
      </g>

      {/* Bound knot body — 3 layered wrapped diagonal purple cord loops */}
      <ellipse cx="-1" cy="0" rx="8.5" ry="7.8" fill="#2E1065" />
      <path
        d="M -6.5 -5.5 C -2 -8, 3.5 -6.5, 4 0 C 4.5 5.5, 0 8.5, -5.5 6"
        stroke="#581C87"
        strokeWidth="4.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M -5 -6 C 0 -7.2, 4.2 -3.8, 3.5 1.8 C 2.8 6.5, -2.5 7.5, -6 4.2"
        stroke="#9333EA"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M -3.5 -5 C 0.5 -5.8, 3 -2.2, 1.8 2.2 C 0.8 5.4, -2.5 6, -4.8 3.2"
        stroke="#C084FC"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.72"
      />
      {/* Tight cinch collar wrapping knot to tassel */}
      <path
        d="M -7 -5.2 C -9.2 -2, -9.2 2.2, -7 5.4"
        stroke="#D8B4FE"
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.82"
      />
      <path
        d="M -1.5 -6.5 C -4 -2.5, -4 2.5, -1.5 6.5"
        stroke="#3B0764"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

export function StorySection() {
  const { language, t } = useLanguage();
  const ui = UI_COPY[language];
  const prefersReducedMotion = useReducedMotion();
  const dragControls = useDragControls();
  const uniqueId = useId().replace(/:/g, '');
  const clipPathId = `rope-reveal-${uniqueId}`;
  const shadowFilterId = `rope-shadow-${uniqueId}`;
  const pearlGradId = `pearl-core-${uniqueId}`;
  const brassGradId = `brass-ring-${uniqueId}`;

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

  const [containerWidth, setContainerWidth] = useState(0);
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
      setContainerWidth(el.clientWidth);
      setCanScrollRight(el.scrollWidth > el.clientWidth + 4);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [chapters.length]);

  const { trackWidth, nodes, ropeData } = useMemo(() => {
    const count = chapters.length;
    const minTrackWidth =
      count <= 1 ? PAD_LEFT + PAD_RIGHT : PAD_LEFT + PAD_RIGHT + (count - 1) * MIN_STEP_X;
    const effectiveWidth =
      containerWidth > minTrackWidth ? containerWidth : minTrackWidth;
    const stepX =
      count <= 1 ? 0 : (effectiveWidth - PAD_LEFT - PAD_RIGHT) / (count - 1);

    const computedNodes = chapters.map((_, idx) => {
      const isTop = idx % 2 === 0;
      return {
        x: PAD_LEFT + idx * stepX,
        y: isTop ? WAVE_CENTER_Y - WAVE_AMPLITUDE : WAVE_CENTER_Y + WAVE_AMPLITUDE,
        isTop,
      };
    });

    const knotX = Math.max(46, PAD_LEFT - 42);
    const computedRope = buildRopeCurveData(computedNodes, knotX);

    return {
      trackWidth: effectiveWidth,
      nodes: computedNodes,
      ropeData: computedRope,
    };
  }, [chapters, containerWidth]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollRight(trackWidth > el.clientWidth + 4);
  }, [trackWidth]);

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
      triggerRefs.current.get(chapters[idx + 1].id)?.focus();
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      triggerRefs.current.get(chapters[idx - 1].id)?.focus();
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
      <div className="max-w-5xl mx-auto flex flex-col gap-2.5">
        <LeftSectionHeading
          prefix={t.story.titlePrefix}
          accent={t.story.titleAccent}
        />

        {/* Borderless Interactive Horizontal Rope Timeline */}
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
              {/* HD Realistic Twisted Braided Purple Rope SVG */}
              <svg
                width={trackWidth}
                height={TRACK_HEIGHT}
                viewBox={`0 0 ${trackWidth} ${TRACK_HEIGHT}`}
                fill="none"
                aria-hidden="true"
                className="pointer-events-none block"
              >
                <defs>
                  {/* Animated left-to-right unfold clip path */}
                  <clipPath id={clipPathId}>
                    <motion.rect
                      x="0"
                      y="0"
                      height={TRACK_HEIGHT}
                      initial={prefersReducedMotion ? { width: trackWidth } : { width: 0 }}
                      whileInView={{ width: trackWidth }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 1.0,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </clipPath>

                  {/* Soft ground shadow giving physical rope depth above dark background */}
                  <filter id={shadowFilterId} x="-10%" y="-30%" width="120%" height="180%">
                    <feDropShadow
                      dx="0"
                      dy="4"
                      stdDeviation="3.5"
                      floodColor="#090418"
                      floodOpacity="0.82"
                    />
                  </filter>

                  {/* Warm metallic pearl-brass node gradients */}
                  <radialGradient id={brassGradId} cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#FDE6C4" />
                    <stop offset="55%" stopColor="#C8A07A" />
                    <stop offset="100%" stopColor="#5C3D2E" />
                  </radialGradient>
                  <radialGradient id={pearlGradId} cx="32%" cy="28%" r="72%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="58%" stopColor="#F3E8FF" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </radialGradient>
                </defs>

                {/* Rope unfolded left-to-right */}
                <g clipPath={`url(#${clipPathId})`}>
                  <g filter={`url(#${shadowFilterId})`}>
                    {/* Deep dark-violet braided core body */}
                    <path
                      d={ropeData.basePath}
                      stroke="#2E1065"
                      strokeWidth="12.5"
                      strokeLinecap="round"
                      fill="none"
                    />

                    {/* Subtle lower shadow contour along bottom edge of rope */}
                    <path
                      d={ropeData.basePath}
                      stroke="#1B0A3E"
                      strokeWidth="10.5"
                      strokeLinecap="round"
                      fill="none"
                      transform="translate(0, 1.3)"
                      opacity="0.65"
                    />

                    {/* Intertwined 3-strand helical twisted plies + micro-fiber highlights */}
                    {ropeData.strandSegments.map((seg) => (
                      <g key={seg.key} opacity={seg.opacity}>
                        <path
                          d={seg.d}
                          stroke={seg.stroke}
                          strokeWidth={seg.width}
                          strokeLinecap="round"
                          fill="none"
                        />
                        {seg.fiberD && (
                          <path
                            d={seg.fiberD}
                            stroke={seg.fiberStroke}
                            strokeWidth="0.85"
                            strokeLinecap="round"
                            fill="none"
                          />
                        )}
                      </g>
                    ))}

                    {/* Left bound knot and frayed purple tassel */}
                    <RopeKnotAndTassel x={ropeData.knotPoint.x} y={ropeData.knotPoint.y} />
                  </g>

                  {/* Trailing dotted continuation beyond the final chapter */}
                  {ropeData.trailingDots.map((dot, idx) => (
                    <circle
                      key={idx}
                      cx={dot.x}
                      cy={dot.y}
                      r={dot.r}
                      fill="#A855F7"
                      opacity={dot.opacity}
                    />
                  ))}
                </g>

                {/* Milestone Node Pearl-Brass Anchors pinned dead-center on the rope */}
                {nodes.map((node, idx) => {
                  const isActive = selectedIndex === idx;
                  return (
                    <motion.g
                      key={chapters[idx].id}
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.24,
                        delay: prefersReducedMotion ? 0 : Math.min(0.28 + idx * 0.05, 0.7),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                    >
                      {/* Subtle selection emphasis halo (no cheap neon blast) */}
                      {isActive && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="11.5"
                          fill="rgba(192,132,252,0.22)"
                          stroke="rgba(216,180,254,0.55)"
                          strokeWidth="1"
                        />
                      )}
                      {/* Dark seating socket on the rope */}
                      <circle cx={node.x} cy={node.y} r="7.2" fill="#1E0B3B" />
                      {/* Brushed brass-gold outer eyelet ring */}
                      <circle cx={node.x} cy={node.y} r="6.2" fill={`url(#${brassGradId})`} />
                      {/* Inner warm pearl core */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? 3.8 : 3.2}
                        fill={isActive ? `url(#${pearlGradId})` : '#FDEBD0'}
                      />
                    </motion.g>
                  );
                })}
              </svg>

              {/* Clickable Chapter Metadata & Touch Targets (positioned via left so Motion y never overrides X!) */}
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
                      duration: prefersReducedMotion ? 0 : 0.24,
                      delay: prefersReducedMotion ? 0 : Math.min(0.28 + index * 0.05, 0.72),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="snap-start absolute top-0 h-full"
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
                      {/* Thin stem connecting rope node to label */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-1/2 -translate-x-1/2 w-[1px] transition-colors duration-150 ${
                          isActive
                            ? 'bg-[#D8B4FE]'
                            : 'bg-[#F5DEC2]/45 group-hover:bg-[#C084FC]/80'
                        }`}
                        style={
                          node.isTop
                            ? { top: `${node.y - 20}px`, height: '13px' }
                            : { top: `${node.y + 7}px`, height: '13px' }
                        }
                      />

                      {/* Alternating Chapter Title + Outlined Year Capsule (Zero cards) */}
                      <span
                        className={`absolute left-1/2 -translate-x-1/2 w-[124px] px-1 flex flex-col items-center text-center gap-1 pointer-events-none ${
                          node.isTop ? 'justify-end' : 'justify-start'
                        }`}
                        style={
                          node.isTop
                            ? { bottom: `${TRACK_HEIGHT - node.y + 21}px` }
                            : { top: `${node.y + 21}px` }
                        }
                      >
                        {node.isTop ? (
                          <>
                            <span
                              className={`text-[11px] font-display font-semibold leading-tight line-clamp-2 transition-colors duration-150 ${
                                isActive
                                  ? 'text-[#E9D5FF]'
                                  : 'text-white/90 group-hover:text-white'
                              }`}
                            >
                              {chapter.title}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-[1px] rounded-full border text-[10.5px] font-mono leading-tight transition-colors duration-150 whitespace-nowrap ${
                                isActive
                                  ? 'border-[#C084FC] bg-[#7E22CE]/35 text-white'
                                  : 'border-[#A855F7]/50 text-[#D8B4FE] group-hover:border-[#C084FC]'
                              }`}
                            >
                              <span>{shortPhase}</span>
                              {chapter.year ? <span>· {chapter.year}</span> : null}
                            </span>
                          </>
                        ) : (
                          <>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-[1px] rounded-full border text-[10.5px] font-mono leading-tight transition-colors duration-150 whitespace-nowrap ${
                                isActive
                                  ? 'border-[#C084FC] bg-[#7E22CE]/35 text-white'
                                  : 'border-[#A855F7]/50 text-[#D8B4FE] group-hover:border-[#C084FC]'
                              }`}
                            >
                              <span>{shortPhase}</span>
                              {chapter.year ? <span>· {chapter.year}</span> : null}
                            </span>
                            <span
                              className={`text-[11px] font-display font-semibold leading-tight line-clamp-2 transition-colors duration-150 ${
                                isActive
                                  ? 'text-[#E9D5FF]'
                                  : 'text-white/90 group-hover:text-white'
                              }`}
                            >
                              {chapter.title}
                            </span>
                          </>
                        )}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Subtle swipe hint — shown only when timeline actually overflows horizontally */}
          {canScrollRight && (
            <div aria-hidden="true" className="flex justify-center pt-0.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] text-white/50">
                <ChevronLeft className="w-3 h-3 text-[#C084FC]/70" />
                <span>{ui.swipeHint}</span>
                <ChevronRight className="w-3 h-3 text-[#C084FC]/70" />
              </span>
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
