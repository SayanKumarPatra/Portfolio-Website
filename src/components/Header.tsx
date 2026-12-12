import { Check, ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { LANGUAGE_OPTIONS, type LanguageCode } from '../i18n/translations';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 0 : false
  );
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const desktopNavItems = [
    { id: 'home', label: t.nav.home, href: '#home', match: ['home'] },
    { id: 'about', label: t.nav.about, href: '#about', match: ['about'] },
    { id: 'story', label: t.nav.story, href: '#story', match: ['story'] },
    {
      id: 'education',
      label: t.nav.education,
      href: '#education',
      match: ['education', 'results', 'certifications'],
    },
    { id: 'experience', label: t.nav.experience, href: '#experience', match: ['experience'] },
    { id: 'skills', label: t.nav.skills, href: '#skills', match: ['skills'] },
    {
      id: 'projects',
      label: t.nav.projects,
      href: '#projects',
      match: ['projects', 'achievements', 'vision'],
    },
    { id: 'drawing', label: t.nav.drawing, href: '#drawing', match: ['drawing'] },
    { id: 'contact', label: t.nav.contact, href: '#contact', match: ['contact'] },
  ];

  const mobileDrawerItems = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'about', label: t.nav.aboutFull, href: '#about' },
    { id: 'story', label: t.nav.storyFull, href: '#story' },
    { id: 'education', label: t.nav.education, href: '#education' },
    { id: 'results', label: t.nav.results, href: '#results' },
    { id: 'certifications', label: t.nav.certifications, href: '#certifications' },
    { id: 'experience', label: t.nav.experience, href: '#experience' },
    { id: 'skills', label: t.nav.skills, href: '#skills' },
    { id: 'projects', label: t.nav.projects, href: '#projects' },
    { id: 'achievements', label: t.nav.achievements, href: '#achievements' },
    { id: 'drawing', label: t.nav.drawingFull, href: '#drawing' },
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
        {/* Left Official Brand Logo (Adaptive high-contrast dark indigo mount in Light Mode so white PNG logo stays 100% authentic and legible) */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          aria-label={`${t.common.ownerFullName} — ${t.common.backToTop}`}
          className="inline-flex items-center shrink-0 rounded-xl bg-[#161042] px-2.5 py-1.5 shadow-sm dark:bg-transparent dark:px-0 dark:py-1 dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] transition-colors duration-200"
        >
          <img
            src={PORTFOLIO_DATA.owner.logoUrl}
            alt="Sayan Kumar Patra Logo"
            width={914}
            height={198}
            decoding="async"
            className="h-7 sm:h-8 lg:h-9 w-auto max-w-[140px] sm:max-w-[175px] xl:max-w-[205px] object-contain select-none"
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

        {/* Right Controls: Language Selector, Theme Toggle, Desktop CTA, Mobile/Tablet Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Selector (EN / বাংলা / हिन्दी) */}
          <div className="relative" ref={langMenuRef}>
            <button
              type="button"
              aria-label={t.common.selectLanguage}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((prev) => !prev)}
              className="h-10 px-2.5 sm:px-3 rounded-xl bg-[var(--surface-subtle-bg)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
              <span>{activeLangMeta.shortLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[var(--text-muted)] transition-transform duration-150 ${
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
                  className="absolute right-0 mt-2 w-36 rounded-xl bg-[var(--surface-elevated-bg)] border border-[var(--border-strong)] shadow-xl p-1.5 z-50 flex flex-col gap-0.5"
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

          {/* Dark / Light Theme Toggle Button with SVG Sun & Moon Icons */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.common.switchToLight : t.common.switchToDark}
            title={theme === 'dark' ? t.common.switchToLight : t.common.switchToDark}
            className="btn-icon"
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px] text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px] text-[#5B21B6]" aria-hidden="true" />
            )}
          </button>

          {/* Primary Contact CTA on wide desktop */}
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="hidden xl:inline-flex btn-primary text-xs px-4 min-h-[40px]"
          >
            {t.nav.letsConnect}
          </a>

          {/* Hamburger Menu for Mobile & Tablet (< 1024px) */}
          <button
            type="button"
            aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-slide-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden btn-icon"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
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
