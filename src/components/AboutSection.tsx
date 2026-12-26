import { GraduationCap, MapPin, Sparkles, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { PortfolioCopy } from '../i18n/translations';

const ABOUT_PHOTO_URL = '/assets/aistudio/FB_IMG_1768338151018_25c5989d.jpg';
const COLLEGE_SHORT_NAME = 'EIILM KOLKATA';

type FactItem = PortfolioCopy['about']['facts'][number];

function FactIcon({ keyName }: { keyName: FactItem['key'] }) {
  const cls = 'w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C084FC] shrink-0';
  if (keyName === 'from') return <MapPin className={cls} aria-hidden="true" />;
  if (keyName === 'education' || keyName === 'college')
    return <GraduationCap className={cls} aria-hidden="true" />;
  if (keyName === 'interest') return <Sparkles className={cls} aria-hidden="true" />;
  return <Target className={cls} aria-hidden="true" />;
}

function FactCell({
  fact,
  overrideValue,
  className = '',
}: {
  fact?: FactItem;
  overrideValue?: string;
  className?: string;
}) {
  if (!fact) return null;
  const displayValue = overrideValue ?? fact.value;
  return (
    <div className={`flex flex-col gap-0.5 ${className}`}>
      <dt className="inline-flex items-center gap-1 text-[10.5px] sm:text-[11.5px] font-medium text-[var(--text-muted)] leading-tight">
        <FactIcon keyName={fact.key} />
        <span>{fact.label}</span>
      </dt>
      <dd
        title={overrideValue ? fact.value : undefined}
        className="text-[11.5px] min-[380px]:text-[12px] sm:text-[13px] font-bold text-white leading-[1.3]"
      >
        {displayValue}
      </dd>
    </div>
  );
}

function AboutFactsGrid({
  fromFact,
  educationFact,
  collegeFact,
  interestFact,
  goalFact,
  className = '',
}: {
  fromFact?: FactItem;
  educationFact?: FactItem;
  collegeFact?: FactItem;
  interestFact?: FactItem;
  goalFact?: FactItem;
  className?: string;
}) {
  return (
    <dl className={`w-full ${className}`}>
      {/* Glowing top horizontal hairline divider */}
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-purple-400/55 to-transparent">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[1.5px] w-1/2 max-w-[260px] rounded-full bg-gradient-to-r from-transparent via-fuchsia-200/95 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[6px] w-1/3 max-w-[180px] rounded-full bg-purple-400/45 blur-md"
        />
      </div>

      {/* Balanced 2-column grid with thin center vertical divider */}
      <div className="relative grid grid-cols-2">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1.5 bottom-1.5 w-px -translate-x-1/2 bg-gradient-to-b from-purple-300/18 via-purple-300/35 to-purple-300/14"
        />

        {/* Row 1: From | Education */}
        <FactCell fact={fromFact} className="pr-2.5 sm:pr-5 py-2" />
        <FactCell fact={educationFact} className="pl-2.5 sm:pl-5 py-2" />

        <div
          aria-hidden="true"
          className="col-span-2 h-px w-full bg-gradient-to-r from-purple-400/8 via-purple-300/32 to-purple-400/8"
        />

        {/* Row 2: College (short name) | Interest */}
        <FactCell
          fact={collegeFact}
          overrideValue={COLLEGE_SHORT_NAME}
          className="pr-2.5 sm:pr-5 py-2"
        />
        <FactCell fact={interestFact} className="pl-2.5 sm:pl-5 py-2" />
      </div>

      {/* Horizontal hairline above full-width Goal row */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-purple-400/8 via-purple-300/32 to-purple-400/8"
      />

      {/* Full-width Goal row */}
      <FactCell fact={goalFact} className="pt-1.5 pb-0.5" />
    </dl>
  );
}

export function AboutSection() {
  const { t } = useLanguage();
  const [isColorActive, setIsColorActive] = useState(false);
  const revertTimerRef = useRef<number | null>(null);

  const clearRevertTimer = () => {
    if (revertTimerRef.current !== null) {
      window.clearTimeout(revertTimerRef.current);
      revertTimerRef.current = null;
    }
  };

  useEffect(() => clearRevertTimer, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      clearRevertTimer();
      setIsColorActive(true);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      clearRevertTimer();
      setIsColorActive(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') {
      clearRevertTimer();
      setIsColorActive(true);
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') {
      clearRevertTimer();
      revertTimerRef.current = window.setTimeout(() => {
        setIsColorActive(false);
        revertTimerRef.current = null;
      }, 1600);
    }
  };

  const factsByKey = new Map<FactItem['key'], FactItem>(
    t.about.facts.map((fact) => [fact.key, fact])
  );
  const factsProps = {
    fromFact: factsByKey.get('from'),
    educationFact: factsByKey.get('education'),
    collegeFact: factsByKey.get('college'),
    interestFact: factsByKey.get('interest'),
    goalFact: factsByKey.get('goal'),
  };

  return (
    <section
      id="about"
      className="relative z-10 -mt-1.5 sm:-mt-3 lg:-mt-4 pt-0 pb-1.5 sm:pb-2 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-0.5 sm:gap-1">
        {/* Clean left-aligned About Me heading without decorative underline */}
        <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-[var(--text-main)] text-left leading-tight">
          {t.about.titlePrefix}{' '}
          <span className="text-purple-accent">{t.about.titleAccent}</span>
        </h2>

        {/* Strict side-by-side grid on BOTH mobile and desktop: photo left, bio text strictly right (no wrap underneath) */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-6 lg:gap-8 items-start">
          {/* Blended Portrait — No glow, no frame, edges dissolve into site background; B&W by default, color on hover/touch */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-5 flex justify-center items-start -ml-2 -mt-1 sm:ml-0 sm:-mt-2"
          >
            <div
              role="img"
              tabIndex={0}
              aria-label={t.common.ownerFullName}
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
              onFocus={() => {
                clearRevertTimer();
                setIsColorActive(true);
              }}
              onBlur={() => {
                clearRevertTimer();
                setIsColorActive(false);
              }}
              className="group relative w-full max-w-[165px] sm:max-w-[310px] select-none cursor-pointer focus-visible:outline-none"
            >
              <img
                src={ABOUT_PHOTO_URL}
                alt={t.common.ownerFullName}
                loading="lazy"
                decoding="async"
                draggable={false}
                className={`about-photo-blend w-full aspect-[4/5] object-cover object-[50%_20%] block transition-[filter,transform] duration-500 ease-out ${
                  isColorActive
                    ? 'grayscale-0 contrast-[1.03] brightness-[0.98]'
                    : 'grayscale contrast-[1.08] brightness-[0.92] group-hover:grayscale-0 group-hover:contrast-[1.03] group-hover:brightness-[0.98]'
                }`}
              />
            </div>
          </motion.div>

          {/* Right Column: Greeting + compact bio strictly aligned near top right side; facts grid underneath on sm+ */}
          <div className="col-span-7 flex flex-col gap-1 sm:gap-2.5 pt-1.5 sm:pt-3">
            <div>
              <h3 className="font-display font-bold text-[13.5px] min-[380px]:text-[14.5px] sm:text-xl lg:text-2xl text-[var(--text-main)] leading-tight mb-1 sm:mb-1.5">
                {t.about.greeting}
              </h3>

              <p className="text-[10.5px] min-[380px]:text-[11px] sm:text-sm lg:text-[14.5px] text-[var(--text-muted)] leading-[1.42] sm:leading-relaxed">
                {t.about.bio}
              </p>
            </div>

            {/* Desktop & Tablet facts directly beneath bio (balanced with portrait height) */}
            <AboutFactsGrid {...factsProps} className="hidden sm:block pt-1" />
          </div>
        </div>

        {/* Mobile facts cleanly underneath the side-by-side photo/bio row */}
        <AboutFactsGrid {...factsProps} className="sm:hidden -mt-1.5" />
      </div>
    </section>
  );
}
