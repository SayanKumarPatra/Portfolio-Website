import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { SocialIconsRow } from './SocialIconsRow';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  const footerLinks = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'about', label: t.nav.about, href: '#about' },
    { id: 'skills', label: t.nav.skills, href: '#skills' },
    { id: 'projects', label: t.nav.projects, href: '#projects' },
    { id: 'story', label: t.nav.story, href: '#story' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className="border-t border-white/10 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:pb-2.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-2">
        {/* Top compact row: Logo + Back to Top */}
        <div className="flex items-center justify-between gap-2.5">
          <a
            href="#home"
            onClick={() => onNavigate('home')}
            aria-label={`${t.common.ownerFullName} — ${t.common.backToTop}`}
            className="min-h-[40px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded"
          >
            <img
              src={PORTFOLIO_DATA.owner.logoUrl}
              alt="Sayan Kumar Patra Logo"
              width={914}
              height={198}
              loading="lazy"
              decoding="async"
              className="h-6 sm:h-7 w-auto max-w-[150px] object-contain select-none"
            />
          </a>

          <a
            href="#home"
            onClick={() => onNavigate('home')}
            aria-label={t.common.backToTop}
            title={t.common.backToTop}
            className="w-9 h-9 rounded-lg border border-white/12 bg-white/[0.03] hover:border-[#A855F7]/60 text-[#C084FC] inline-flex items-center justify-center shrink-0 transition-colors"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Follow Me + Social Media Icons (single authoritative placement) */}
        <div className="flex flex-col items-center gap-1.5 border-t border-white/10 pt-2">
          <p className="text-xs font-semibold text-[var(--text-main)] tracking-[0.02em]">
            Follow Me
          </p>
          <SocialIconsRow size="sm" colored className="!gap-2 justify-center" />
        </div>

        {/* Compact inline navigation links */}
        <nav
          aria-label="Footer Quick Links"
          className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-0.5 border-t border-white/10 pt-1.5"
        >
          {footerLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => onNavigate(link.id)}
              className="text-[12px] text-[var(--text-muted)] hover:text-white transition-colors py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Multilingual Thank You line (no box, card, border, or background) */}
        <p className="text-center text-[14px] font-medium text-[var(--text-main)]/85 leading-snug pt-0.5">
          <span>ধন্যবাদ</span>
          <span className="mx-2 text-[#C084FC]/70" aria-hidden="true">·</span>
          <span>Thanks</span>
          <span className="mx-2 text-[#C084FC]/70" aria-hidden="true">·</span>
          <span dir="rtl" className="inline-block">شکریہ</span>
          <span className="mx-2 text-[#C084FC]/70" aria-hidden="true">·</span>
          <span>धन्यवाद</span>
        </p>
      </div>
    </footer>
  );
}
