import { PlayCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="hero-backdrop relative overflow-hidden pt-[84px] pb-14 sm:pt-24 sm:pb-16 lg:pt-[116px] lg:pb-24"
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
        <div className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-6 lg:gap-10">
          {/* Mobile & Tablet Right-Positioned Portrait Layer (Matches Reference Image composition) */}
          <div className="md:hidden pointer-events-none absolute -right-4 top-0 bottom-0 w-[56%] max-w-[235px] flex items-end justify-end overflow-visible">
            {/* Decorative Looping Arrow top-right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 72 86"
              fill="none"
              className="absolute -top-1 right-2 w-12 h-14 text-[#D18BFF]/85 z-20"
            >
              <path
                d="M12 72C26 68 38 56 32 45C27 36 14 40 16 49C18 57 34 55 44 43C52 33 55 20 53 8"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M44 15L53 7L61 16"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {!imageError ? (
              <motion.img
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                src={PORTFOLIO_DATA.owner.portraitUrl}
                alt="Sayan Kumar Patra — Web Developer"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="hero-portrait-mask w-full h-full max-h-[300px] object-cover object-top select-none"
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
            {/* Small Top Badge */}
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
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#contact"
                className="btn-purple-gradient inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                <span>Hire Me</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#090923]/65 border border-[#C9C5E8]/35 text-xs sm:text-sm font-semibold text-white hover:border-[#D18BFF] hover:bg-[#171044]/80 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <PlayCircle className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
                <span>View Projects</span>
              </a>
            </div>
          </motion.div>

          {/* Desktop Right Column Portrait + Decorative Arrow */}
          <div className="hidden md:flex md:col-span-5 relative items-end justify-end">
            {/* Decorative Looping Arrow top-right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 72 86"
              fill="none"
              className="absolute top-2 right-0 w-16 h-20 text-[#D18BFF]/90 z-20"
            >
              <path
                d="M12 72C26 68 38 56 32 45C27 36 14 40 16 49C18 57 34 55 44 43C52 33 55 20 53 8"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M44 15L53 7L61 16"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Portrait Glow Halo */}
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
                alt="Sayan Kumar Patra — Web Developer"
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

      {/* Subtle Glowing Bottom Wave Accent matching Reference Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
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
