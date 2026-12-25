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

  const hasArtContent =
    PORTFOLIO_DATA.artisticJourney.artworks.some((i) => !i.isPlaceholder || Boolean(i.imageUrl)) ||
    PORTFOLIO_DATA.artisticJourney.competitions.some((i) => !i.isPlaceholder || Boolean(i.imageUrl)) ||
    PORTFOLIO_DATA.artisticJourney.certificates.some((i) => !i.isPlaceholder || Boolean(i.imageUrl));

  const footerLinks = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'about', label: t.nav.aboutFull, href: '#about' },
    { id: 'skills', label: t.nav.skills, href: '#skills' },
    { id: 'projects', label: t.nav.projects, href: '#projects' },
    { id: 'experience', label: t.nav.experience, href: '#experience' },
    { id: 'education', label: t.nav.education, href: '#education' },
    { id: 'story', label: t.nav.storyFull, href: '#story' },
    ...(hasArtContent
      ? [{ id: 'drawing', label: t.nav.drawingFull, href: '#drawing' }]
      : []),
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-gradient-to-b from-[var(--surface-footer-from)] to-[var(--surface-footer-to)] pt-6 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-6 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-6xl mx-auto flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 items-start">
          {/* Official Brand Logo & Identity */}
          <div className="md:col-span-5 flex flex-col gap-2.5">
            <a
              href="#home"
              onClick={() => onNavigate('home')}
              aria-label={`${t.common.ownerFullName} — ${t.common.backToTop}`}
              className="inline-flex items-center self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] rounded-lg"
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
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-sm leading-relaxed">
              {t.footer.bio}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Quick Links" className="md:col-span-4 flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-[var(--accent-text)]">
              {t.footer.exploreHeading}
            </span>
            <div className="grid grid-cols-3 gap-x-2 gap-y-1.5">
              {footerLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => onNavigate(link.id)}
                  className="text-xs sm:text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          {/* All 6 Verified Social Profiles & Back to Top Button */}
          <div className="md:col-span-3 flex flex-col gap-2.5 md:items-end">
            <span className="text-xs font-semibold text-[var(--accent-text)]">
              {t.footer.socialHeading}
            </span>
            <SocialIconsRow size="sm" colored className="justify-start md:justify-end" />
            <a
              href="#home"
              onClick={() => onNavigate('home')}
              aria-label={t.common.backToTop}
              className="btn-outline self-start md:self-end mt-1 text-xs min-h-[38px] px-3.5 py-1.5"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
              <span>{t.common.backToTop}</span>
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-subtle)]">
          <p>
            © {currentYear} {t.footer.copyright}
          </p>
          <p className="font-mono text-[11px] text-[var(--text-subtle)]">sayankumarpatra.web.app</p>
        </div>
      </div>
    </footer>
  );
}
