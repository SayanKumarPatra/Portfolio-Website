import { Check, Globe, Menu, MoreVertical, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS, type LanguageCode } from '../i18n/translations';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 0 : false
  );
  const moreMenuRef = useRef<HTMLDivElement | null>(null);

  const hasArtContent =
    PORTFOLIO_DATA.artisticJourney.artworks.some((i) => !i.isPlaceholder || Boolean(i.imageUrl)) ||
    PORTFOLIO_DATA.artisticJourney.competitions.some((i) => !i.isPlaceholder || Boolean(i.imageUrl)) ||
    PORTFOLIO_DATA.artisticJourney.certificates.some((i) => !i.isPlaceholder || Boolean(i.imageUrl));

  const desktopNavItems = [
    { id: 'home', label: t.nav.home, href: '#home', match: ['home'] },
    { id: 'about', label: t.nav.about, href: '#about', match: ['about', 'what-i-do'] },
    { id: 'skills', label: t.nav.skills, href: '#skills', match: ['skills', 'learning'] },
    { id: 'projects', label: t.nav.projects, href: '#projects', match: ['projects', 'github'] },
    { id: 'experience', label: t.nav.experience, href: '#experience', match: ['experience'] },
    {
      id: 'education',
      label: t.nav.education,
      href: '#education',
      match: ['education', 'results', 'certifications', 'achievements'],
    },
    { id: 'story', label: t.nav.story, href: '#story', match: ['story', 'vision'] },
    ...(hasArtContent
      ? [{ id: 'drawing', label: t.nav.drawing, href: '#drawing', match: ['drawing'] }]
      : []),
    { id: 'contact', label: t.nav.contact, href: '#contact', match: ['contact'] },
  ];

  const mobileDrawerItems = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'about', label: t.nav.aboutFull, href: '#about' },
    { id: 'skills', label: t.nav.skills, href: '#skills' },
    { id: 'projects', label: t.nav.projects, href: '#projects' },
    { id: 'experience', label: t.nav.experience, href: '#experience' },
    { id: 'education', label: t.nav.education, href: '#education' },
    { id: 'certifications', label: t.nav.certifications, href: '#certifications' },
    { id: 'achievements', label: t.nav.achievements, href: '#achievements' },
    { id: 'story', label: t.nav.storyFull, href: '#story' },
    ...(hasArtContent
      ? [{ id: 'drawing', label: t.nav.drawingFull, href: '#drawing' }]
      : []),
    { id: 'vision', label: t.nav.vision, href: '#vision' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 0);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setMoreOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleLinkClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMenuOpen(false);
  };

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setMoreOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,backdrop-filter,box-shadow,border-color] duration-300 ease-out ${
        isScrolled
          ? 'bg-[var(--surface-header-scrolled)] backdrop-blur-xl shadow-[var(--header-shadow)] border-b border-[var(--border-subtle)]'
          : 'bg-transparent backdrop-blur-none shadow-none border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2.5 sm:gap-3">
        {/* Left Official Brand Logo */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          aria-label={`${t.common.ownerFullName} — ${t.common.backToTop}`}
          className="inline-flex items-center shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] rounded-lg"
        >
          <img
            src={PORTFOLIO_DATA.owner.logoUrl}
            alt="Sayan Kumar Patra Logo"
            width={914}
            height={198}
            decoding="async"
            className="h-6 min-[400px]:h-7 sm:h-8 lg:h-9 w-auto max-w-[130px] min-[400px]:max-w-[155px] sm:max-w-[185px] xl:max-w-[205px] object-contain select-none"
          />
        </a>

        {/* Desktop & Laptop Navigation Menu (>= 1024px) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-3.5 xl:gap-5">
          {desktopNavItems.map((item) => {
            const isActive = item.match.includes(activeSection);
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] rounded px-1 py-0.5 ${
                  isActive
                    ? 'text-[var(--accent-text)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Let's Connect CTA + Right-Side Three-Dot / Menu Button (Language inside!) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Vibrant Let's Connect CTA Pill */}
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="btn-primary !min-h-[34px] sm:!min-h-[38px] !px-3 sm:!px-4 text-[11px] sm:text-xs gap-1 sm:gap-1.5"
          >
            <Send className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden min-[390px]:inline">{t.nav.letsConnect}</span>
            <span className="min-[390px]:hidden">{t.nav.contact}</span>
          </a>

          {/* Desktop Three-Dot Menu holding the Language Switcher */}
          <div className="relative hidden lg:block" ref={moreMenuRef}>
            <button
              type="button"
              aria-label={t.common.selectLanguage}
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((prev) => !prev)}
              className="btn-icon !w-9 !h-9 !rounded-full"
            >
              <MoreVertical className="w-4 h-4" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  role="menu"
                  aria-label={t.common.selectLanguage}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14 }}
                  className="absolute right-0 mt-2 w-40 rounded-xl bg-[var(--surface-elevated-bg)] border border-[var(--border-strong)] shadow-xl p-1.5 z-50 flex flex-col gap-0.5 backdrop-blur-xl"
                >
                  <div className="px-2.5 pt-1 pb-1.5 text-[10.5px] font-semibold text-[var(--accent-text)] inline-flex items-center gap-1.5 border-b border-[var(--border-subtle)] mb-0.5">
                    <Globe className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{t.common.selectLanguage}</span>
                  </div>
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = language === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => handleSelectLanguage(opt.code)}
                        className={`w-full px-3 py-2 rounded-lg text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[var(--accent-soft-bg)] text-[var(--accent-text)] font-semibold'
                            : 'text-[var(--text-main)] hover:bg-[var(--surface-subtle-bg)]'
                        }`}
                      >
                        <span>{opt.nativeLabel}</span>
                        {selected && (
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile & Tablet Menu Button (< 1024px) — opens drawer with Navigation + Language Switcher */}
          <button
            type="button"
            aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-slide-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden btn-icon !w-9 !h-9 !rounded-full"
          >
            {menuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Journey Navigation Drawer + Language Switcher for Mobile & Tablet (< 1024px) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-slide-menu"
            aria-label="Full Site Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-4 mt-1.5 rounded-2xl bg-[var(--surface-elevated-bg)] border border-[var(--border-strong)] p-3 shadow-2xl max-h-[75vh] overflow-y-auto flex flex-col gap-3 backdrop-blur-xl"
          >
            {/* Language Switcher Row inside Right Menu Drawer */}
            <div className="flex flex-col gap-1.5 pb-2.5 border-b border-[var(--border-subtle)]">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--accent-text)] px-1">
                <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.common.selectLanguage}</span>
              </span>
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={t.common.selectLanguage}>
                {LANGUAGE_OPTIONS.map((opt) => {
                  const selected = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSelectLanguage(opt.code)}
                      className={`min-h-[34px] px-2 py-1 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                          : 'surface-subtle text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      <span>{opt.nativeLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {mobileDrawerItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-soft-bg)] text-[var(--accent-text)] border border-[var(--accent-soft-border)] font-semibold'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-subtle-bg)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
