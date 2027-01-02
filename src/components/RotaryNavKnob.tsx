import {
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

interface NavOption {
  id: string;
  label: string;
}

// Existing portfolio sections only (auto-filtered to elements actually mounted in the DOM).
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

const INITIAL_FALLBACK_IDS = new Set([
  'home',
  'about',
  'what-i-do',
  'skills',
  'projects',
  'github',
  'experience',
  'certifications',
  'story',
  'vision',
  'contact',
]);

// ~26 degrees per rotary detent step so circular dragging feels natural on both touch and mouse.
const STEP_RAD = 0.45;
const MIN_ROTATE_RAD = 0.24;

interface RotaryNavKnobProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function RotaryNavKnob({ activeSection, onNavigate }: RotaryNavKnobProps) {
  const [navOptions, setNavOptions] = useState<readonly NavOption[]>(() =>
    CANDIDATE_NAV_OPTIONS.filter((opt) => INITIAL_FALLBACK_IDS.has(opt.id))
  );
  const [isActive, setIsActive] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [dialDeg, setDialDeg] = useState(0);

  const knobRef = useRef<HTMLButtonElement | null>(null);
  const scrollLockRef = useRef<{
    locked: boolean;
    prevOverscroll: string;
    prevTouchAction: string;
    onBlock: (e: Event) => void;
  } | null>(null);
  const gestureRef = useRef<{
    pointerId: number;
    cx: number;
    cy: number;
    startX: number;
    startY: number;
    lastAngle: number;
    accumulatedRad: number;
    startIndex: number;
    startDeg: number;
    previewIndex: number;
    hasRotated: boolean;
  } | null>(null);

  // Keep options strictly synced to sections present in the DOM.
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

  const currentSectionIndex = useMemo(() => {
    const idx = navOptions.findIndex((opt) => opt.id === activeSection);
    return idx >= 0 ? idx : 0;
  }, [navOptions, activeSection]);

  // Keep the idle knob pointer aligned subtly with the active section when not held.
  useEffect(() => {
    if (isActive || navOptions.length === 0) return;
    setPreviewIndex(currentSectionIndex);
    setDialDeg((currentSectionIndex / navOptions.length) * 360);
  }, [currentSectionIndex, isActive, navOptions.length]);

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

  const cancelGesture = useCallback(() => {
    const gesture = gestureRef.current;
    gestureRef.current = null;
    unlockScroll();
    setIsActive(false);
    if (gesture) {
      try {
        if (knobRef.current?.hasPointerCapture(gesture.pointerId)) {
          knobRef.current.releasePointerCapture(gesture.pointerId);
        }
      } catch {
        // Ignore if pointer capture is already released.
      }
    }
    setPreviewIndex(currentSectionIndex);
    if (navOptions.length > 0) {
      setDialDeg((currentSectionIndex / navOptions.length) * 360);
    }
  }, [unlockScroll, currentSectionIndex, navOptions.length]);

  // Safety cleanup: cancel on window blur, visibility change, Escape, or unmount.
  useEffect(() => {
    const handleBlur = () => {
      if (gestureRef.current) cancelGesture();
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && gestureRef.current) {
        cancelGesture();
      }
    };
    window.addEventListener('blur', handleBlur);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('keydown', handleEscape);
      unlockScroll();
    };
  }, [cancelGesture, unlockScroll]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (navOptions.length === 0) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const startAngle = Math.atan2(e.clientY - cy, e.clientX - cx);
    const startIndex = currentSectionIndex;
    const startDeg = (startIndex / navOptions.length) * 360;

    gestureRef.current = {
      pointerId: e.pointerId,
      cx,
      cy,
      startX: e.clientX,
      startY: e.clientY,
      lastAngle: startAngle,
      accumulatedRad: 0,
      startIndex,
      startDeg,
      previewIndex: startIndex,
      hasRotated: false,
    };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on unsupported devices.
    }

    lockScroll();
    setPreviewIndex(startIndex);
    setDialDeg(startDeg);
    setIsActive(true);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const g = gestureRef.current;
    if (!g || g.pointerId !== e.pointerId) return;
    if (e.cancelable) e.preventDefault();

    const distFromCenter = Math.hypot(e.clientX - g.cx, e.clientY - g.cy);
    const distFromStart = Math.hypot(e.clientX - g.startX, e.clientY - g.startY);
    if (distFromStart < 6 || distFromCenter < 10) return;

    const angle = Math.atan2(e.clientY - g.cy, e.clientX - g.cx);
    let delta = angle - g.lastAngle;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    g.lastAngle = angle;

    g.accumulatedRad += delta;
    if (!g.hasRotated && Math.abs(g.accumulatedRad) >= MIN_ROTATE_RAD) {
      g.hasRotated = true;
    }

    const total = navOptions.length;
    const stepOffset = Math.round(g.accumulatedRad / STEP_RAD);
    const nextIdx = (((g.startIndex + stepOffset) % total) + total) % total;

    if (nextIdx !== g.previewIndex) {
      g.previewIndex = nextIdx;
      setPreviewIndex(nextIdx);
    }

    setDialDeg(g.startDeg + (g.accumulatedRad * 180) / Math.PI);
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const g = gestureRef.current;
    if (!g || g.pointerId !== e.pointerId) return;
    gestureRef.current = null;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if capture is already released.
    }

    // Unlock scroll synchronously BEFORE triggering smooth scroll so navigation is never blocked.
    unlockScroll();
    setIsActive(false);

    if (!g.hasRotated) {
      setPreviewIndex(currentSectionIndex);
      if (navOptions.length > 0) {
        setDialDeg((currentSectionIndex / navOptions.length) * 360);
      }
      return;
    }

    const chosen = navOptions[g.previewIndex];
    if (!chosen) return;
    const target = document.getElementById(chosen.id);
    if (!target) return;

    onNavigate(chosen.id);
    setDialDeg((g.previewIndex / navOptions.length) * 360);
    window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handlePointerCancel = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const g = gestureRef.current;
    if (!g || g.pointerId !== e.pointerId) return;
    cancelGesture();
  };

  const total = navOptions.length;
  const prevOption = total > 0 ? navOptions[(previewIndex - 1 + total) % total] : null;
  const activeOption = total > 0 ? navOptions[previewIndex] : null;
  const nextOption = total > 0 ? navOptions[(previewIndex + 1) % total] : null;

  return (
    <div className="rotary-nav-root" aria-label="Section navigation knob">
      {isActive && activeOption && (
        <div className="rotary-nav-readout" role="status" aria-live="polite">
          {prevOption && (
            <span className="rotary-nav-neighbor">{prevOption.label}</span>
          )}
          <span className="rotary-nav-current">{activeOption.label}</span>
          {nextOption && (
            <span className="rotary-nav-neighbor">{nextOption.label}</span>
          )}
        </div>
      )}

      <div className="rotary-nav-knob-wrap">
        {isActive && (
          <div className="rotary-nav-ticks" aria-hidden="true">
            {navOptions.map((opt, idx) => (
              <span
                key={opt.id}
                className={`rotary-nav-tick${idx === previewIndex ? ' rotary-nav-tick--active' : ''}`}
                style={{
                  transform: `translate(-50%, -50%) rotate(${(idx / total) * 360}deg) translateY(-30px)`,
                }}
              />
            ))}
          </div>
        )}

        <button
          ref={knobRef}
          type="button"
          className={`rotary-nav-knob${isActive ? ' rotary-nav-knob--active' : ''}`}
          aria-label="Hold and rotate to navigate sections"
          aria-pressed={isActive}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onContextMenu={(e) => e.preventDefault()}
        >
          <span
            className="rotary-nav-dial"
            style={{ transform: `rotate(${dialDeg}deg)` }}
            aria-hidden="true"
          >
            <span className="rotary-nav-notch" />
          </span>
        </button>
      </div>
    </div>
  );
}
