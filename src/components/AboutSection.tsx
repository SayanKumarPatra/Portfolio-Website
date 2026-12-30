import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import type { PortfolioCopy } from '../i18n/translations';

const Lanyard = lazy(() => import('./Lanyard'));

const CARD_FRONT_PHOTO_URL = '/assets/aistudio/20260415_204103_31b52251.jpg';
const COLLEGE_SHORT_NAME = 'EIILM KOLKATA';

type FactItem = PortfolioCopy['about']['facts'][number];

function createBackCardDataUrl(logoImg?: HTMLImageElement | null): string {
  const width = 640;
  const height = 900;
  const scaleFactor = width / 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.scale(scaleFactor, scaleFactor);
  const vw = 1024;
  const vh = 1440;

  // Deep royal-purple gradient background matching the site theme
  const bg = ctx.createLinearGradient(0, 0, vw, vh);
  bg.addColorStop(0, '#1B1148');
  bg.addColorStop(0.5, '#110A2E');
  bg.addColorStop(1, '#09061B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, vw, vh);

  // Soft ambient purple glow at top center
  const glow = ctx.createRadialGradient(vw * 0.5, vh * 0.34, 40, vw * 0.5, vh * 0.34, 520);
  glow.addColorStop(0, 'rgba(147, 51, 234, 0.34)');
  glow.addColorStop(0.55, 'rgba(79, 70, 229, 0.14)');
  glow.addColorStop(1, 'rgba(9, 6, 27, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, vw, vh);

  // Subtle decorative border inside card
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.28)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(48, 48, vw - 96, vh - 96, 48);
  ctx.stroke();

  // Official brand logo centered near top-middle
  if (logoImg && logoImg.naturalWidth > 0) {
    const maxW = 620;
    const scale = Math.min(maxW / logoImg.naturalWidth, 160 / logoImg.naturalHeight);
    const drawW = logoImg.naturalWidth * scale;
    const drawH = logoImg.naturalHeight * scale;
    ctx.drawImage(logoImg, (vw - drawW) / 2, 430, drawW, drawH);
  } else {
    ctx.fillStyle = '#D8B4FE';
    ctx.font = 'bold 120px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SKP', vw / 2, 520);
  }

  // Divider hairline
  const lineGrad = ctx.createLinearGradient(180, 0, vw - 180, 0);
  lineGrad.addColorStop(0, 'rgba(168, 85, 247, 0)');
  lineGrad.addColorStop(0.5, 'rgba(216, 180, 254, 0.78)');
  lineGrad.addColorStop(1, 'rgba(96, 165, 250, 0)');
  ctx.fillStyle = lineGrad;
  ctx.fillRect(180, 670, vw - 360, 4);

  // Verified owner identity text
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 58px "Inter", sans-serif';
  ctx.fillText(PORTFOLIO_DATA.owner.fullName.toUpperCase(), vw / 2, 790);

  ctx.fillStyle = '#C084FC';
  ctx.font = '600 36px "Inter", sans-serif';
  ctx.fillText(PORTFOLIO_DATA.owner.badgeText, vw / 2, 862);

  ctx.fillStyle = 'rgba(203, 199, 235, 0.85)';
  ctx.font = '500 30px "Inter", sans-serif';
  ctx.fillText(PORTFOLIO_DATA.owner.locationShort, vw / 2, 960);

  ctx.fillStyle = 'rgba(203, 199, 235, 0.65)';
  ctx.font = '500 28px monospace';
  ctx.fillText('sayankumarpatra.web.app', vw / 2, 1265);

  return canvas.toDataURL('image/webp', 0.9);
}

function FactIcon({ keyName }: { keyName: FactItem['key'] }) {
  const cls = 'w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C084FC] shrink-0';
  if (keyName === 'from') return <MapPin className={cls} aria-hidden="true" />;
  if (keyName === 'education' || keyName === 'college')
    return <GraduationCap className={cls} aria-hidden="true" />;
  return <Sparkles className={cls} aria-hidden="true" />;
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
  className = '',
}: {
  fromFact?: FactItem;
  educationFact?: FactItem;
  collegeFact?: FactItem;
  interestFact?: FactItem;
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

      {/* Balanced 2x2 grid with thin center vertical divider */}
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
          className="pr-2.5 sm:pr-5 pt-2 pb-1"
        />
        <FactCell fact={interestFact} className="pl-2.5 sm:pl-5 pt-2 pb-1" />
      </div>
    </dl>
  );
}

export function AboutSection() {
  const { t } = useLanguage();
  const [backCardUrl, setBackCardUrl] = useState<string | undefined>(undefined);
  const [mountLanyard, setMountLanyard] = useState(false);
  const lanyardHostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = lanyardHostRef.current;
    if (!node || mountLanyard) return;
    if (typeof IntersectionObserver === 'undefined') {
      setMountLanyard(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMountLanyard(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [mountLanyard]);

  useEffect(() => {
    if (!mountLanyard) return;
    let active = true;
    const logo = new Image();
    logo.crossOrigin = 'anonymous';
    logo.onload = () => {
      if (active) setBackCardUrl(createBackCardDataUrl(logo));
    };
    logo.onerror = () => {
      if (active) setBackCardUrl(createBackCardDataUrl(null));
    };
    logo.src = PORTFOLIO_DATA.owner.logoUrl;

    return () => {
      active = false;
    };
  }, [mountLanyard]);

  const factsByKey = new Map<FactItem['key'], FactItem>(
    t.about.facts.map((fact) => [fact.key, fact])
  );
  const factsProps = {
    fromFact: factsByKey.get('from'),
    educationFact: factsByKey.get('education'),
    collegeFact: factsByKey.get('college'),
    interestFact: factsByKey.get('interest'),
  };

  return (
    <section
      id="about"
      className="relative z-10 -mt-1.5 sm:-mt-3 lg:-mt-4 pt-0 pb-2 sm:pb-3 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-0.5 sm:gap-1">
        {/* Clean left-aligned About Me heading without decorative underline */}
        <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-[var(--text-main)] text-left leading-tight">
          {t.about.titlePrefix}{' '}
          <span className="text-purple-accent">{t.about.titleAccent}</span>
        </h2>

        {/* Strict side-by-side grid on BOTH mobile and desktop: interactive 3D Lanyard left, bio text strictly right */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-6 lg:gap-8 items-start">
          {/* Interactive 3D Hanging Lanyard ID Card — drag, swing, stretch, and tap/click to flip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-5 flex justify-center items-start -ml-2 -mt-2 -mb-9 min-[380px]:-mb-10 sm:ml-0 sm:-mt-3 sm:mb-0"
          >
            <div
              ref={lanyardHostRef}
              className="relative w-full h-[245px] min-[380px]:h-[270px] sm:h-[330px] lg:h-[375px]"
            >
              {mountLanyard && (
                <Suspense fallback={null}>
                  <Lanyard
                    frontImage={CARD_FRONT_PHOTO_URL}
                    backImage={backCardUrl}
                    imageFit="cover"
                    cardColor="#140D32"
                    orientation="portrait"
                    finish="glossy"
                    cornerRadius={0.28}
                    size={0.56}
                    anchor="center"
                    strapLength={0.42}
                    strapColor="#1C1042"
                    strapWidth={0.68}
                    metal="silver"
                    gravity={1}
                    damping={0.5}
                    elasticity={0.5}
                    breeze={0.45}
                    interactive={true}
                    intro={true}
                  />
                </Suspense>
              )}
            </div>
          </motion.div>

          {/* Right Column: Greeting + compact bio strictly aligned near top right side; facts grid underneath on sm+ */}
          <div className="col-span-7 flex flex-col gap-1 sm:gap-2.5 pt-1.5 sm:pt-3">
            <div>
              <h3 className="font-display font-bold text-[13.5px] min-[380px]:text-[14.5px] sm:text-xl lg:text-2xl text-[var(--text-main)] leading-tight mb-1 sm:mb-1.5">
                {t.about.greeting}
              </h3>

              <p className="text-[11.5px] min-[380px]:text-[12px] sm:text-[15px] lg:text-[15.5px] text-[var(--text-muted)] leading-[1.42] sm:leading-relaxed">
                {t.about.bio}
              </p>
            </div>

            {/* Desktop & Tablet facts directly beneath bio (balanced with lanyard height) */}
            <AboutFactsGrid {...factsProps} className="hidden sm:block pt-1" />
          </div>
        </div>

        {/* Mobile facts cleanly underneath the side-by-side lanyard/bio row */}
        <AboutFactsGrid {...factsProps} className="relative z-10 sm:hidden mt-0.5" />
      </div>
    </section>
  );
}
