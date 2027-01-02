import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import OptionWheel from './OptionWheel';

interface NavOption {
  id: string;
  label: string;
}

// Requested ordered list — strictly filtered at runtime to sections actually present in the DOM.
const CANDIDATE_NAV_OPTIONS: readonly NavOption[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'what-i-do', label: 'What I Do' },
  { id: 'skills', label: 'My Skills' },
  { id: 'learning', label: 'Currently Learning' },
  { id: 'projects', label: 'Featured Projects' },
  { id: 'future-projects', label: 'Future Projects' },
  { id: 'github', label: 'GitHub Activity' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'story', label: 'My Story' },
  { id: 'vision', label: 'My Vision' },
  { id: 'contact', label: 'Contact' },
];

interface FloatingOptionWheelProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function FloatingOptionWheel({
  activeSection,
  onNavigate,
}: FloatingOptionWheelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [navOptions, setNavOptions] = useState<readonly NavOption[]>(() =>
    CANDIDATE_NAV_OPTIONS.filter((opt) =>
      ['home', 'about', 'what-i-do', 'skills', 'projects', 'github', 'experience', 'certifications', 'story', 'vision', 'contact'].includes(opt.id)
    )
  );

  const shellRef = useRef<HTMLDivElement | null>(null);
  const handleDragRef = useRef<{
    startX: number;
    startY: number;
    pointerId: number;
    wasOpen: boolean;
    moved: boolean;
  } | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  // Measure which candidate sections actually exist on the live page.
  useEffect(() => {
    const syncOptions = () => {
      const existing = CANDIDATE_NAV_OPTIONS.filter((opt) =>
        Boolean(document.getElementById(opt.id))
      );
      if (existing.length > 0) {
        setNavOptions(existing);
      }
    };
    syncOptions();
    const timer = window.setTimeout(syncOptions, 300);
    return () => window.clearTimeout(timer);
  }, []);

  // Track responsive sizing so curve, fontSize, and inset adapt gracefully between mobile and desktop.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Escape closes the wheel drawer.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(
    () => () => {
      if (closeTimerRef.current != null) window.clearTimeout(closeTimerRef.current);
    },
    []
  );

  const labels = useMemo(() => navOptions.map((opt) => opt.label), [navOptions]);
  const activeIndex = useMemo(() => {
    const idx = navOptions.findIndex((opt) => opt.id === activeSection);
    return idx >= 0 ? idx : 0;
  }, [navOptions, activeSection]);

  const scrollToSection = useCallback(
    (sectionId: string, closeAfter: boolean) => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      onNavigate(sectionId);
      if (closeAfter) {
        if (closeTimerRef.current != null) window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = window.setTimeout(() => setIsOpen(false), 280);
      }
    },
    [onNavigate]
  );

  const handleWheelChange = useCallback(
    (index: number) => {
      const option = navOptions[index];
      if (!option || !isOpen) return;
      scrollToSection(option.id, false);
    },
    [navOptions, isOpen, scrollToSection]
  );

  const handleItemSelect = useCallback(
    (index: number) => {
      const option = navOptions[index];
      if (!option) return;
      scrollToSection(option.id, true);
    },
    [navOptions, scrollToSection]
  );

  const getClosedOffsetPx = () => {
    const shellWidth = shellRef.current?.offsetWidth ?? (isCompact ? 262 : 316);
    const peekWidth = isCompact ? 34 : 40;
    return Math.max(shellWidth - peekWidth, 0);
  };

  const handleGripPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    handleDragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      pointerId: e.pointerId,
      wasOpen: isOpen,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleGripPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = handleDragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    drag.moved = true;

    const maxOffset = getClosedOffsetPx();
    const base = drag.wasOpen ? 0 : maxOffset;
    const next = Math.min(Math.max(base + dx, 0), maxOffset);
    setDragOffset(next);
  };

  const handleGripPointerEnd = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = handleDragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    handleDragRef.current = null;
    const dx = e.clientX - drag.startX;
    setDragOffset(null);

    if (!drag.moved) {
      setIsOpen((prev) => !prev);
      return;
    }

    if (drag.wasOpen) {
      setIsOpen(dx < 36);
    } else {
      setIsOpen(dx <= -28);
    }
  };

  const isDraggingDrawer = dragOffset !== null;

  return (
    <>
      <div
        className={`floating-ow-backdrop${isOpen ? ' floating-ow-backdrop--open' : ''}`}
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
      />

      <div
        ref={shellRef}
        className={`floating-ow-shell${isOpen ? ' floating-ow-shell--open' : ' floating-ow-shell--closed'}${isDraggingDrawer ? ' floating-ow-shell--dragging-drawer' : ''}`}
        style={
          dragOffset !== null
            ? { transform: `translate3d(${dragOffset}px, -50%, 0)` }
            : undefined
        }
        aria-label="Section Navigation Wheel"
      >
        <aside className="floating-ow-drawer">
          <button
            type="button"
            className="floating-ow-handle"
            aria-label={isOpen ? 'Close navigation wheel' : 'Open navigation wheel'}
            aria-expanded={isOpen}
            onPointerDown={handleGripPointerDown}
            onPointerMove={handleGripPointerMove}
            onPointerUp={handleGripPointerEnd}
            onPointerCancel={handleGripPointerEnd}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsOpen((prev) => !prev);
              }
            }}
          >
            {isOpen ? (
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span className="floating-ow-grip" aria-hidden="true" />
          </button>

          <div className="floating-ow-stage">
            <span className="floating-ow-center-mark" aria-hidden="true" />
            <OptionWheel
              items={labels}
              defaultSelected={activeIndex}
              selectedIndex={activeIndex}
              textColor="rgba(203, 199, 235, 0.72)"
              activeColor="#ffffff"
              side="right"
              fontSize={isCompact ? 1.04 : 1.28}
              spacing={isCompact ? 1.85 : 1.72}
              curve={isCompact ? 0.8 : 0.95}
              tilt={isCompact ? 9 : 8}
              blur={isCompact ? 1.15 : 1.4}
              fade={isCompact ? 0.27 : 0.25}
              minOpacity={0.12}
              smoothing={195}
              inset={isCompact ? 20 : 28}
              loop={false}
              draggable
              onChange={handleWheelChange}
              onItemSelect={handleItemSelect}
            />
          </div>
        </aside>
      </div>
    </>
  );
}
