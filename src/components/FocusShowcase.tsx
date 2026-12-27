import { Code2, Cpu, Palette, PlaySquare } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import ProfileCard from './ProfileCard';

const FOCUS_ICONS = {
  'web-dev': Code2,
  'ai-vibe': Cpu,
  'graphic-design': Palette,
  content: PlaySquare,
} as const;

const WHAT_I_DO_PHOTO_URL =
  '/assets/aistudio/hghhghhhgg-edited_945b0697.png';

// Tileable geometric code-bracket pattern used to mask the holographic foil behind the PNG cutout
const CODE_PATTERN_ICON_URL = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240' fill='none'><g stroke='#ffffff' stroke-width='9' stroke-linecap='round' stroke-linejoin='round'><path d='M48 34 L26 56 L48 78'/><path d='M68 34 L90 56 L68 78'/><path d='M62 28 L54 84'/><path d='M168 42 C156 42 154 50 154 58 C154 64 150 67 146 67 C150 67 154 70 154 76 C154 84 156 92 168 92'/><path d='M198 42 C210 42 212 50 212 58 C212 64 216 67 220 67 C216 67 212 70 212 76 C212 84 210 92 198 92'/><path d='M52 158 C40 158 38 166 38 174 C38 180 34 183 30 183 C34 183 38 186 38 192 C38 200 40 208 52 208'/><path d='M82 158 C94 158 96 166 96 174 C96 180 100 183 104 183 C100 183 96 186 96 192 C96 200 94 208 82 208'/><path d='M162 156 L140 178 L162 200'/><path d='M182 156 L204 178 L182 200'/></g></svg>"
)}`;

const MOBILE_EN_DESCRIPTIONS: Record<keyof typeof FOCUS_ICONS, string> = {
  'web-dev': 'Responsive web interfaces.',
  'ai-vibe': 'Full-stack apps with AI.',
  'graphic-design': 'Visuals and brand design.',
  content: 'Tech and educational content.',
};

const ROLE_TITLE_BY_LANG = {
  en: 'Web Developer',
  bn: 'ওয়েব ডেভেলপার',
  hi: 'वेब डेवलपर',
} as const;

/**
 * What I Do section (unified responsive layout across Mobile, Tablet & Desktop):
 * - Left column: 4 divider-separated service items scaled cleanly per breakpoint.
 * - Right column: right-aligned "What I Do" heading sitting cleanly above the
 *   holographic transparent-PNG ProfileCard.
 */
export function FocusShowcase() {
  const { language, t } = useLanguage();
  const items = EXTRA_LABELS[language].whatIDoList;

  return (
    <section
      id="what-i-do"
      aria-label="What I Do"
      className="pt-5 pb-1 sm:pt-8 sm:pb-3 lg:pt-10 lg:pb-4 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-[54fr_46fr] sm:grid-cols-12 gap-x-2.5 sm:gap-x-8 lg:gap-x-10 gap-y-2 sm:gap-y-3 items-center">
          {/* Empty left cell so the heading sits strictly above the right ProfileCard */}
          <div aria-hidden="true" className="sm:col-span-7" />
          <h2 className="min-w-0 sm:col-span-5 font-display font-bold text-[18px] min-[380px]:text-[20px] sm:text-2xl lg:text-3xl text-[var(--text-main)] text-right pr-1 sm:pr-1 leading-[1.15]">
            {t.focusShowcase.whatIDoPrefix}{' '}
            <span className="text-purple-accent">{t.focusShowcase.whatIDoAccent}</span>
          </h2>

          {/* Left Column: 4 clean services with subtle purple dividers */}
          <ul className="flex flex-col min-w-0 sm:col-span-7">
            {items.map((item, idx) => {
              const IconComponent = FOCUS_ICONS[item.id];
              const isFirst = idx === 0;
              const isLast = idx === items.length - 1;
              const mobileDescription =
                language === 'en' ? MOBILE_EN_DESCRIPTIONS[item.id] : item.description;

              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className={`flex items-center sm:items-start gap-1.5 sm:gap-3.5 min-w-0 ${
                    isFirst
                      ? 'pt-0.5 pb-1.5 sm:pt-1 sm:pb-3.5'
                      : isLast
                        ? 'pt-1.5 pb-0.5 sm:pt-3.5 sm:pb-1'
                        : 'py-1.5 sm:py-3.5'
                  } ${isLast ? '' : 'border-b border-purple-300/20'}`}
                >
                  <IconComponent
                    className="w-3.5 h-3.5 sm:w-[19px] sm:h-[19px] sm:mt-0.5 text-[#C084FC] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[11px] min-[380px]:text-[11.5px] sm:text-[15.5px] lg:text-[16.5px] font-bold sm:font-semibold text-white leading-[1.15] sm:leading-snug">
                      {item.title}
                    </h3>
                    <p className="sm:hidden text-[9px] min-[380px]:text-[9.5px] text-[var(--text-muted)] leading-[1.2] mt-[1px]">
                      {mobileDescription}
                    </p>
                    <p className="hidden sm:block text-[13px] lg:text-[13.5px] text-[var(--text-muted)] leading-snug mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          {/* Right Column: Holographic React Bits ProfileCard with transparent PNG cutout */}
          <div className="min-w-0 sm:col-span-5 flex items-center justify-end">
            <ProfileCard
              name={PORTFOLIO_DATA.owner.fullName}
              title={ROLE_TITLE_BY_LANG[language]}
              avatarUrl={WHAT_I_DO_PHOTO_URL}
              iconUrl={CODE_PATTERN_ICON_URL}
              patternSize="125% auto"
              photoScale={1.14}
              photoOrigin="center 12%"
              holo={0.85}
              glare={0.55}
              tiltStrength={14}
              parallax={7}
              radius={14}
              enableTilt={true}
              intro={true}
              showUserInfo={false}
              enableMobileTilt={false}
              theme="dark"
              compact={true}
              className="sm:max-w-[245px] lg:max-w-[285px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
