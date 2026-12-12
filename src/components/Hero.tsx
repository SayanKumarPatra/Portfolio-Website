import { ArrowRight, Code2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="hero-backdrop relative overflow-hidden pt-[74px] pb-10 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-16"
    >
      {/* Subtle Ambient Purple Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-0 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#812BFF]/35 blur-[96px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-64 h-40 rounded-full bg-[#B44CFF]/20 blur-[80px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-5 lg:gap-8">
          {/* Mobile & Tablet Seamless Portrait */}
          <div className="md:hidden pointer-events-none absolute right-0 top-1 bottom-0 w-[52%] max-w-[220px] flex items-end justify-end overflow-hidden">
            {!imageError ? (
              <motion.img
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                src={PORTFOLIO_DATA.owner.portraitUrl}
                alt="Sayan Kumar Patra — BCA Student & Web Developer"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="hero-portrait-mask w-full h-full max-h-[305px] object-cover object-top select-none"
              />
            ) : (
              <div className="w-40 h-52 rounded-2xl bg-[#171044]/70 border border-[#B44CFF]/30 flex items-center justify-center">
                <span className="font-display text-3xl font-bold text-[#D18BFF]">SKP</span>
              </div>
            )}
          </div>

          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 md:col-span-7 flex flex-col items-start gap-4 sm:gap-5 pr-2 md:pr-0"
          >
            {/* Top Role Kicker */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171044]/85 border border-[#B44CFF]/35 backdrop-blur-md shadow-[0_4px_18px_rgba(9,9,35,0.45)] max-w-full">
              <span role="img" aria-label="Rocket" className="text-xs sm:text-sm leading-none">
                🚀
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-[#E5E0FF] truncate">
                {PORTFOLIO_DATA.owner.badgeText}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display font-bold text-[28px] leading-[1.14] sm:text-[40px] sm:leading-[1.12] lg:text-[54px] lg:leading-[1.08] tracking-tight text-white max-w-[66%] sm:max-w-[65%] md:max-w-xl text-balance drop-shadow-[0_2px_16px_rgba(9,9,35,0.7)]">
              {PORTFOLIO_DATA.owner.headline}
            </h1>

            {/* Supporting Description */}
            <p className="text-[13px] leading-[1.6] sm:text-base lg:text-lg text-[#C9C5E8] max-w-[68%] sm:max-w-[62%] md:max-w-lg text-pretty drop-shadow-[0_2px_12px_rgba(9,9,35,0.8)]">
              {PORTFOLIO_DATA.owner.description}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
              <a
                href="#contact"
                onClick={() => onNavigate('contact')}
                className="btn-purple-gradient inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#090923]/65 border border-[#C9C5E8]/35 text-xs sm:text-sm font-semibold text-white hover:border-[#D18BFF] hover:bg-[#171044]/80 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <Code2 className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
                <span>View Projects</span>
              </a>
            </div>
          </motion.div>

          {/* Desktop Right Column Seamless Blended Portrait */}
          <div className="hidden md:flex md:col-span-5 relative items-end justify-end">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 bottom-6 top-10 rounded-full bg-gradient-to-tr from-[#812BFF]/40 via-[#B44CFF]/25 to-transparent blur-3xl"
            />

            {!imageError ? (
              <motion.img
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                src={PORTFOLIO_DATA.owner.portraitUrl}
                alt="Sayan Kumar Patra — BCA Student & Web Developer"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="hero-portrait-mask relative z-10 w-full max-w-[390px] aspect-[4/5] object-cover object-top"
              />
            ) : (
              <div className="relative z-10 w-full max-w-[360px] aspect-[4/5] rounded-3xl glass-card flex flex-col items-center justify-center gap-2">
                <span className="font-display text-5xl font-bold text-[#D18BFF]">SKP</span>
                <span className="text-sm text-[#C9C5E8]">Sayan Kumar Patra</span>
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
              <stop offset="0%" stopColor="#812BFF" stopOpacity="0.06" />
              <stop offset="55%" stopColor="#B44CFF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#812BFF" stopOpacity="0.48" />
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
