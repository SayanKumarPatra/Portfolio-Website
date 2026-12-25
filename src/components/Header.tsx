import { Check, ChevronDown, Globe, Menu, Send, X } from 'lucide-react';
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
  const [langOpen, setLangOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 0 : false
  );
  const langMenuRef = useRef<HTMLDivElement | null>(null);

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
        setLangOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangOpen(false);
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
    setLangOpen(false);
  };

  const activeLangMeta =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,backdrop-filter,box-shadow,border-color] duration-300 ease-out ${
        isScrolled
          ? 'bg-[var(--surface-header-scrolled)] backdrop-blur-xl shadow-[var(--header-shadow)] border-b border-[var(--border-subtle)]'
          : 'bg-transparent backdrop-blur-none shadow-none border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[68px] flex items-center justify-between gap-2.5 sm:gap-3">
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
            className="h-6 min-[400px]:h-7 sm:h-8 lg:h-9 w-auto max-w-[116px] min-[400px]:max-w-[138px] sm:max-w-[175px] xl:max-w-[205px] object-contain select-none"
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

        {/* Right Controls: Language Selector, Let's Connect CTA, Mobile/Tablet Menu (No Light/Dark Toggle) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Selector Pill (EN / বাংলা / हिन्दी) */}
          <div className="relative" ref={langMenuRef}>
            <button
              type="button"
              aria-label={t.common.selectLanguage}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((prev) => !prev)}
              className="h-9 sm:h-10 px-2.5 sm:px-3 rounded-full bg-[rgba(18,12,56,0.82)] border border-[rgba(192,132,252,0.42)] hover:border-[rgba(216,180,254,0.72)] text-[11px] sm:text-xs font-semibold text-white inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] cursor-pointer backdrop-blur-md"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
              <span>{activeLangMeta.shortLabel}</span>
              <ChevronDown
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-[var(--text-muted)] transition-transform duration-150 ${
                  langOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  role="listbox"
                  aria-label={t.common.selectLanguage}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14 }}
                  className="absolute right-0 mt-2 w-36 rounded-xl bg-[var(--surface-elevated-bg)] border border-[var(--border-strong)] shadow-xl p-1.5 z-50 flex flex-col gap-0.5 backdrop-blur-xl"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = language === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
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

          {/* Vibrant Let's Connect CTA Pill (Visible on Mobile & Desktop matching reference) */}
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="btn-primary !min-h-[36px] sm:!min-h-[40px] !px-2.5 sm:!px-4 text-[11px] sm:text-xs gap-1 sm:gap-1.5"
          >
            <Send className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden min-[390px]:inline">{t.nav.letsConnect}</span>
            <span className="min-[390px]:hidden">{t.nav.contact}</span>
          </a>

          {/* Hamburger Menu for Mobile & Tablet (< 1024px) */}
          <button
            type="button"
            aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-slide-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden btn-icon !w-9 !h-9 sm:!w-10 sm:!h-10 !rounded-full"
          >
            {menuOpen ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Journey Navigation Drawer for Mobile & Tablet (< 1024px) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-slide-menu"
            aria-label="Full Site Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-4 mt-1.5 rounded-2xl bg-[var(--surface-elevated-bg)] border border-[var(--border-strong)] p-3 shadow-2xl max-h-[70vh] overflow-y-auto"
          >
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
