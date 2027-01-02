import {
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import OptionWheel, { type OptionWheelHandle } from './OptionWheel';

interface NavOption {
  id: string;
  label: string;
}

// Requested options in order — strictly filtered at runtime to sections actually present on the page.
const CANDIDATE_NAV_OPTIONS: readonly NavOption[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'what-i-do', label: 'What I Do' },
  { id: 'skills', label: 'Skills' },
  { id: 'learning', label: 'Currently Learning' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub Activity' },
  { id: 'certifications', label: 'Education & Certifications' },
  { id: 'contact', label: 'Contact' },
];

const INITIAL_EXISTING_IDS = new Set([
  'home',
  'about',
  'what-i-do',
  'skills',
  'projects',
  'github',
  'certifications',
  'contact',
]);

interface FloatingOvalNavProps {
  onNavigate: (sectionId: string) => void;
}

export function FloatingOvalNav({ onNavigate }: FloatingOvalNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHoldingKnob, setIsHoldingKnob] = useState(false);
  const [isCancelZone, setIsCancelZone] = useState(false);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [navOptions, setNavOptions] = useState<readonly NavOption[]>(() =>
    CANDIDATE_NAV_OPTIONS.filter((opt) => INITIAL_EXISTING_IDS.has(opt.id))
  );

  const knobRef = useRef<HTMLButtonElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const wheelRef = useRef<OptionWheelHandle | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const scrollLockRef = useRef<{
    locked: boolean;
    prevOverscroll: string;
    prevTouchAction: string;
    onBlock: (e: Event) => void;
  } | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startIndex: number;
    moved: boolean;
    wasOpen: boolean;
    outOfBounds: boolean;
  } | null>(null);

  // Measure only real sections currently mounted in the DOM.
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

  // Responsive typography/spacing for OptionWheel.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const labels = useMemo(() => navOptions.map((opt) => opt.label), [navOptions]);

  const unlockScroll = useCallback(() => {
    const lock = scrollLockRef.current;
    if (!lock || !lock.locked) return;
    lock.locked = false;
    window.removeEventListener('touchmove', lock.onBlock);
    window.removeEventListener('wheel', lock.onBlock);
    document.documentElement.style.overscrollBehavior = lock.prevOverscroll;
    document.body.style.touchAction = lock.prevTouchAction;
    scrollLockRef.current = null;
  }, []);

  const lockScroll = useCallback(() => {
    if (scrollLockRef.current?.locked) return;
    const onBlock = (e: Event) => {
      if (e.cancelable) e.preventDefault();
    };
    const prevOverscroll = document.documentElement.style.overscrollBehavior;
    const prevTouchAction = document.body.style.touchAction;
    document.documentElement.style.overscrollBehavior = 'none';
    document.body.style.touchAction = 'none';
    window.addEventListener('touchmove', onBlock, { passive: false });
    window.addEventListener('wheel', onBlock, { passive: false });
    scrollLockRef.current = {
      locked: true,
      prevOverscroll,
      prevTouchAction,
      onBlock,
    };
  }, []);

  const closeImmediately = useCallback(() => {
    if (closeTimerRef.current != null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    dragRef.current = null;
    unlockScroll();
    setIsHoldingKnob(false);
    setIsCancelZone(false);
    setIsOpen(false);
  }, [unlockScroll]);

  const navigateAndClose = useCallback(
    (index: number) => {
      const option = navOptions[index];
      // Unlock scroll synchronously BEFORE calling scrollIntoView so smooth scroll is never blocked.
      unlockScroll();
      setIsHoldingKnob(false);
      setIsCancelZone(false);
      setIsOpen(false);
      if (!option) return;
      const target = document.getElementById(option.id);
      if (!target) return;
      onNavigate(option.id);
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },
    [navOptions, onNavigate, unlockScroll]
  );

  // Escape, window blur, and unmount safety cleanup.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (isOpen || dragRef.current)) {
        closeImmediately();
      }
    };
    const onBlur = () => {
      if (dragRef.current) closeImmediately();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('blur', onBlur);
      if (closeTimerRef.current != null) window.clearTimeout(closeTimerRef.current);
      unlockScroll();
    };
  }, [isOpen, closeImmediately, unlockScroll]);

  const handleKnobPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (closeTimerRef.current != null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    const startIndex = wheelRef.current?.getCurrentIndex() ?? 0;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startIndex,
      moved: false,
      wasOpen: isOpen,
      outOfBounds: false,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture isn't supported.
    }
    lockScroll();
    setIsHoldingKnob(true);
    setIsCancelZone(false);
    setIsOpen(true);
  };

  const handleKnobPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    if (e.cancelable) e.preventDefault();

    const dy = e.clientY - d.startY;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.hypot(dx, dy) >= 8) {
      d.moved = true;
    }
    if (!d.moved) return;

    // If finger/mouse moves far past the wheel zone on the left/top/bottom, mark cancel state.
    const shellRect = shellRef.current?.getBoundingClientRect();
    const cancelMargin = 28;
    const outOfBounds = shellRect
      ? e.clientX < shellRect.left - cancelMargin ||
        e.clientY < shellRect.top - cancelMargin ||
        e.clientY > shellRect.bottom + cancelMargin
      : false;

    if (outOfBounds !== d.outOfBounds) {
      d.outOfBounds = outOfBounds;
      setIsCancelZone(outOfBounds);
    }

    // Drive the exact React Bits OptionWheel curved animation smoothly from drag motion.
    const rowH = wheelRef.current?.getRowHeight() ?? 34;
    wheelRef.current?.applyOffset(d.startIndex - dy / rowH, false);
  };

  const handleKnobPointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    dragRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore.
    }

    setIsHoldingKnob(false);
    setIsCancelZone(false);

    // Simple tap/click toggles the OptionWheel open/closed so users can also browse or click directly.
    if (!d.moved) {
      unlockScroll();
      if (d.wasOpen) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
      return;
    }

    // Released outside valid wheel area -> cancel selection with zero navigation.
    if (d.outOfBounds) {
      unlockScroll();
      setIsOpen(false);
      return;
    }

    const chosenIndex = wheelRef.current?.getCurrentIndex() ?? d.startIndex;
    wheelRef.current?.applyOffset(chosenIndex, true);
    navigateAndClose(chosenIndex);
  };

  const handleKnobPointerCancel = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    closeImmediately();
  };

  const handleItemSelect = useCallback(
    (index: number) => {
      if (closeTimerRef.current != null) window.clearTimeout(closeTimerRef.current);
      // Let the OptionWheel snap smoothly onto the clicked option for a beat before tucking away.
      closeTimerRef.current = window.setTimeout(() => {
        navigateAndClose(index);
      }, 240);
    },
    [navigateAndClose]
  );

  const isActive = isOpen || isHoldingKnob;

  return (
    <>
      <div
        className={`oval-nav-backdrop${isOpen ? ' oval-nav-backdrop--open' : ''}`}
        aria-hidden="true"
        onClick={closeImmediately}
      />

      {/* React Bits OptionWheel curved panel — hidden when inactive */}
      <div
        ref={shellRef}
        className={`oval-nav-wheel-shell${isOpen ? ' oval-nav-wheel-shell--open' : ''}${isCancelZone ? ' oval-nav-wheel-shell--cancelled' : ''}`}
        aria-hidden={!isOpen}
      >
        <span className="oval-nav-center-indicator" aria-hidden="true" />
        <OptionWheel
          ref={wheelRef}
          items={labels}
          defaultSelected={0}
          textColor="rgba(203, 199, 235, 0.72)"
          activeColor="#ffffff"
          side="right"
          fontSize={isCompact ? 0.98 : 1.15}
          spacing={isCompact ? 1.95 : 1.85}
          curve={isCompact ? 0.85 : 0.95}
          tilt={isCompact ? 8.5 : 7.5}
          blur={isCompact ? 1.2 : 1.5}
          fade={isCompact ? 0.27 : 0.25}
          minOpacity={0.12}
          smoothing={190}
          inset={isCompact ? 20 : 28}
          loop={false}
          draggable
          onItemSelect={handleItemSelect}
        />
        {isCancelZone && (
          <span className="oval-nav-cancel-hint">Release to cancel</span>
        )}
      </div>

      {/* Single fixed Floating Oval Navigation Knob on the right edge */}
      <button
        ref={knobRef}
        type="button"
        className={`oval-nav-knob${isActive ? ' oval-nav-knob--active' : ''}`}
        aria-label={isOpen ? 'Close navigation wheel' : 'Open navigation wheel'}
        aria-expanded={isOpen}
        onPointerDown={handleKnobPointerDown}
        onPointerMove={handleKnobPointerMove}
        onPointerUp={handleKnobPointerUp}
        onPointerCancel={handleKnobPointerCancel}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen((prev) => !prev);
          }
        }}
      >
        <span className="oval-nav-pill" aria-hidden="true" />
      </button>
    </>
  );
}
