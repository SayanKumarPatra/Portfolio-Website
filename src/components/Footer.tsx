import { ArrowUp, Github, Globe } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolio';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#B44CFF]/20 bg-gradient-to-b from-[#0D0A2A] to-[#090923] pt-10 pb-28 lg:pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand & Short Intro */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <a
              href="#home"
              aria-label="Sayan Kumar Patra — Back to top"
              className="inline-flex items-center self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] rounded-lg"
            >
              <img
                src={PORTFOLIO_DATA.owner.logoUrl}
                alt="Sayan Kumar Patra Logo"
                width={914}
                height={198}
                loading="lazy"
                decoding="async"
                className="h-9 sm:h-10 w-auto max-w-[210px] sm:max-w-[230px] object-contain select-none"
              />
            </a>
            <p className="text-xs sm:text-sm text-[#C9C5E8] max-w-sm leading-relaxed">
              Web Developer &amp; Technology Enthusiast building responsive web applications,
              educational platforms, and clean digital products.
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Quick Links" className="md:col-span-4 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#D18BFF]">
              Quick Navigation
            </span>
            <div className="grid grid-cols-3 gap-2">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs sm:text-sm text-[#C9C5E8] hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Verified Links & Back to Top */}
          <div className="md:col-span-3 flex flex-col gap-3 md:items-end">
            <span className="text-xs font-mono uppercase tracking-wider text-[#D18BFF]">
              Connect
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PORTFOLIO_DATA.owner.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-xl bg-[#171044]/80 border border-[#B44CFF]/30 flex items-center justify-center text-[#D18BFF] hover:text-white hover:border-[#D18BFF] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={PORTFOLIO_DATA.owner.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Portfolio Website"
                className="w-9 h-9 rounded-xl bg-[#171044]/80 border border-[#B44CFF]/30 flex items-center justify-center text-[#D18BFF] hover:text-white hover:border-[#D18BFF] transition-colors"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#home"
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#171044]/80 border border-[#B44CFF]/30 text-xs font-semibold text-white hover:border-[#D18BFF] transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                <span>Top</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-[#B44CFF]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#C9C5E8]/80">
          <p>© {currentYear} Sayan Kumar Patra. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#C9C5E8]/70">sayankumarpatra.web.app</p>
        </div>
      </div>
    </footer>
  );
}
