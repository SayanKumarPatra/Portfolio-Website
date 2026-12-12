import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-dark-outline-variant bg-dark-surface">
      {/* Desktop Footer */}
      <div className="hidden md:flex max-w-6xl mx-auto px-gutter-xl py-gutter-xl items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-dark-on-surface">
            {PORTFOLIO_CONFIG.ownerName}
          </span>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            © <span>{currentYear}</span> Sayan Kumar Patra. Personal Portfolio &amp; Digital Project
            Showcase.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex items-center gap-gutter-md">
          <a
            href="#home"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
          >
            Home
          </a>
          <a
            href="#about"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
          >
            About
          </a>
          <a
            href="#projects"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
          >
            Contact
          </a>
        </nav>

        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex items-center gap-gutter-xs px-3.5 py-2 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-md hover:border-dark-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
        >
          <ArrowUp className="w-4 h-4 text-dark-primary" aria-hidden="true" />
          <span>Back To Top</span>
        </a>
      </div>

      {/* Mobile Footer */}
      <div className="md:hidden px-gutter-md py-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-headline text-title-md text-dark-on-surface">
            {PORTFOLIO_CONFIG.ownerName}
          </span>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-md hover:border-dark-primary transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5 text-dark-primary" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
        <p className="font-body text-body-sm text-dark-on-surface-variant">
          © <span>{currentYear}</span> Sayan Kumar Patra.
        </p>
      </div>
    </footer>
  );
}
