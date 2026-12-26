import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { SocialIconsRow } from './SocialIconsRow';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'about', label: t.nav.about, href: '#about' },
    { id: 'skills', label: t.nav.skills, href: '#skills' },
    { id: 'projects', label: t.nav.projects, href: '#projects' },
    { id: 'education', label: t.nav.education, href: '#education' },
    { id: 'story', label: t.nav.story, href: '#story' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className="border-t border-white/10 pt-3 pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-2.5">
        {/* Top compact row: Logo + Social Icons + Back to Top */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <a
            href="#home"
            onClick={() => onNavigate('home')}
            aria-label={`${t.common.ownerFullName} — ${t.common.backToTop}`}
            className="min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded"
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

          <div className="flex items-center gap-2">
            <SocialIconsRow size="sm" colored className="!gap-1.5" />
            <a
              href="#home"
              onClick={() => onNavigate('home')}
              aria-label={t.common.backToTop}
              title={t.common.backToTop}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg border border-white/12 bg-white/[0.03] hover:border-[#A855F7]/60 text-[#C084FC] inline-flex items-center justify-center shrink-0 transition-colors"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Compact inline navigation links */}
        <nav
          aria-label="Footer Quick Links"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 pt-2"
        >
          {footerLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => onNavigate(link.id)}
              className="text-[12px] text-[var(--text-muted)] hover:text-white transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Bottom copyright line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-subtle)] border-t border-white/10 pt-2">
          <p>
            © {currentYear} {t.footer.copyright}
          </p>
          <p className="font-mono">sayankumarpatra.web.app</p>
        </div>
      </div>
    </footer>
  );
}
