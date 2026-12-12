import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { SocialIconsRow } from './SocialIconsRow';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Me', href: '#about' },
  { id: 'story', label: 'My Story', href: '#story' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'drawing', label: 'Drawing & Art', href: '#drawing' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#B44CFF]/20 bg-gradient-to-b from-[#0D0A2A] to-[#090923] pt-8 pb-[calc(5.75rem+env(safe-area-inset-bottom))] md:pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Official Brand Logo & Identity */}
          <div className="md:col-span-5 flex flex-col gap-2.5">
            <a
              href="#home"
              onClick={() => onNavigate('home')}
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
                className="h-8 sm:h-9 w-auto max-w-[195px] sm:max-w-[220px] object-contain select-none"
              />
            </a>
            <p className="text-xs sm:text-sm text-[#C9C5E8] max-w-sm leading-relaxed">
              BCA Student (3rd Semester) at {PORTFOLIO_DATA.owner.college}, Web Developer &amp;
              lifelong learner from Purba Medinipur, West Bengal.
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Quick Links" className="md:col-span-4 flex flex-col gap-2.5">
            <span className="text-xs font-mono uppercase tracking-wider text-[#D18BFF]">
              Explore Journey
            </span>
            <div className="grid grid-cols-3 gap-x-2 gap-y-1.5">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => onNavigate(link.id)}
                  className="text-xs sm:text-sm text-[#C9C5E8] hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          {/* All 6 Verified Social Profiles & Top Button */}
          <div className="md:col-span-3 flex flex-col gap-2.5 md:items-end">
            <span className="text-xs font-mono uppercase tracking-wider text-[#D18BFF]">
              Social Profiles
            </span>
            <SocialIconsRow size="sm" colored className="justify-start md:justify-end" />
            <a
              href="#home"
              onClick={() => onNavigate('home')}
              aria-label="Back to top"
              className="self-start md:self-end mt-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#171044]/80 border border-[#B44CFF]/30 text-xs font-semibold text-white hover:border-[#D18BFF] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
              <span>Back to Top</span>
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-[#B44CFF]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#C9C5E8]/80">
          <p>© {currentYear} Sayan Kumar Patra. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#C9C5E8]/70">sayankumarpatra.web.app</p>
        </div>
      </div>
    </footer>
  );
}
