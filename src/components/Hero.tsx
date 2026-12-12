import { Globe, Rocket } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-gutter-md md:px-gutter-xl pt-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-end">
        {/* Left Column */}
        <div className="md:col-span-7 md:pb-section md:pt-gutter-xl flex flex-col items-start gap-gutter-md md:gap-gutter-lg">
          <span className="inline-flex items-center gap-gutter-sm px-3.5 md:px-4 py-1.5 rounded-full bg-dark-surface-container/70 border border-dark-outline-variant/70 text-dark-on-surface-variant font-label text-label-md">
            <Rocket className="w-3.5 h-3.5 text-dark-primary shrink-0" aria-hidden="true" />
            <span className="md:hidden">Portfolio / Developer</span>
            <span className="hidden md:inline">Portfolio / Developer | Full-Stack Engineer</span>
          </span>

          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-dark-on-surface text-balance">
              {PORTFOLIO_CONFIG.ownerName}
            </h1>
            <p className="font-headline text-title-lg md:text-headline-md text-dark-primary text-balance">
              Building Digital Products &amp; Web Experiences.
            </p>
          </div>

          <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            Full-Stack Web Developer crafting responsive web applications, structured software
            systems, and clean user interfaces.
          </p>

          <div className="w-full md:w-auto grid grid-cols-2 md:flex md:flex-wrap items-center gap-gutter-sm md:gap-gutter-md md:pt-gutter-xs">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm px-gutter-md md:px-gutter-xl py-3 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-md md:text-label-lg hover:bg-violet-glow transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary whitespace-nowrap"
            >
              <span>View My Projects</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm px-gutter-md md:px-gutter-xl py-3 rounded-full bg-dark-surface-container/40 border border-dark-outline-variant text-dark-on-surface font-label text-label-md md:text-label-lg hover:bg-dark-surface-container-high hover:border-dark-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 md:w-4 md:h-4 text-dark-primary shrink-0" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        {/* Right Column: Borderless Blended Portrait */}
        <div className="md:col-span-5 relative flex justify-center md:justify-end self-end w-full">
          {!imageError ? (
            <img
              src={PORTFOLIO_CONFIG.portraitUrl}
              alt="Sayan Kumar Patra — Full-Stack Web Developer"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="portrait-blend w-full max-w-xs md:max-w-md object-cover object-top"
            />
          ) : (
            <div
              aria-label="Sayan Kumar Patra Portrait Placeholder"
              className="portrait-blend w-full max-w-xs md:max-w-md aspect-[3/4] bg-gradient-to-b from-dark-primary-container/30 via-dark-surface-container to-dark-surface-container-lowest flex flex-col items-center justify-center gap-gutter-sm text-center p-gutter-xl"
            >
              <span className="font-display text-display-xl text-dark-primary">SKP</span>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                Full-Stack Web Developer
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
