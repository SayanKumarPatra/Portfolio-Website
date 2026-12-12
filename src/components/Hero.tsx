import { ArrowRight, Code2, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="hero-backdrop relative overflow-hidden pt-[78px] pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-16 transition-colors duration-200"
    >
      {/* Subtle Ambient Accent Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-0 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#7C3AED]/12 dark:bg-[#812BFF]/32 blur-[96px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-64 h-40 rounded-full bg-[#9333EA]/10 dark:bg-[#B44CFF]/20 blur-[80px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-6 lg:gap-8">
          {/* Mobile Seamless / Framed Portrait */}
          <div className="md:hidden pointer-events-none absolute right-0 top-1 bottom-0 w-[44%] max-w-[185px] flex items-end justify-end overflow-hidden">
            {!imageError ? (
              <motion.img
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                src={PORTFOLIO_DATA.owner.portraitUrl}
                alt={`${t.common.ownerFullName}`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="hero-portrait-mask w-full h-full max-h-[260px] object-cover object-top select-none rounded-2xl shadow-md ring-1 ring-indigo-950/10 dark:rounded-none dark:shadow-none dark:ring-0"
              />
            ) : (
              <div className="w-36 h-48 rounded-2xl glass-card flex items-center justify-center">
                <span className="font-display text-3xl font-bold text-[var(--accent-text)]">
                  SKP
                </span>
              </div>
            )}
          </div>

          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 md:col-span-7 flex flex-col items-start gap-3.5 sm:gap-4 pr-2 md:pr-0"
          >
            {/* Top Role Kicker (SVG icon — zero emojis) */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--accent-text)] max-w-[60%] md:max-w-full">
              <Terminal className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t.hero.badge}</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display font-bold text-[26px] leading-[1.18] sm:text-[38px] sm:leading-[1.14] lg:text-[50px] lg:leading-[1.1] tracking-tight text-[var(--text-main)] max-w-[62%] sm:max-w-[64%] md:max-w-xl text-balance">
              {t.hero.headline}
            </h1>

            {/* Supporting Description */}
            <p className="text-[13px] leading-[1.6] sm:text-base lg:text-lg text-[var(--text-muted)] max-w-[64%] sm:max-w-[62%] md:max-w-lg text-pretty">
              {t.hero.description}
            </p>

            {/* Primary & Outline Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#contact"
                onClick={() => onNavigate('contact')}
                className="btn-primary text-xs sm:text-sm"
              >
                <span>{t.hero.hireMe}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                onClick={() => onNavigate('projects')}
                className="btn-outline text-xs sm:text-sm"
              >
                <Code2 className="w-4 h-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                <span>{t.hero.viewProjects}</span>
              </a>
            </div>
          </motion.div>

          {/* Desktop Right Column Portrait */}
          <div className="hidden md:flex md:col-span-5 relative items-end justify-end">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 bottom-6 top-10 rounded-full bg-gradient-to-tr from-[#7C3AED]/15 via-[#9333EA]/10 to-transparent dark:from-[#812BFF]/38 dark:via-[#B44CFF]/22 blur-3xl"
            />

            {!imageError ? (
              <motion.img
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                src={PORTFOLIO_DATA.owner.portraitUrl}
                alt={t.common.ownerFullName}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="hero-portrait-mask relative z-10 w-full max-w-[360px] aspect-[4/5] object-cover object-top rounded-3xl shadow-lg ring-1 ring-indigo-950/10 dark:rounded-none dark:shadow-none dark:ring-0"
              />
            ) : (
              <div className="relative z-10 w-full max-w-[340px] aspect-[4/5] rounded-3xl glass-card flex flex-col items-center justify-center gap-2">
                <span className="font-display text-5xl font-bold text-[var(--accent-text)]">
                  SKP
                </span>
                <span className="text-sm text-[var(--text-muted)]">{t.common.ownerFullName}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Bottom Wave Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-12 overflow-hidden"
      >
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="heroWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.04" />
              <stop offset="55%" stopColor="#9333EA" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <path
            d="M0,90 C360,115 920,25 1440,55 L1440,120 L0,120 Z"
            fill="url(#heroWaveGrad)"
          />
        </svg>
      </div>
    </section>
  );
}
