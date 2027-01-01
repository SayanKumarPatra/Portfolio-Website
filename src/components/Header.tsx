import { Check, Folder, Globe, MoreVertical } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS, type LanguageCode } from '../i18n/translations';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const LANGUAGE_GLYPHS: Record<LanguageCode, string> = {
  en: 'A',
  bn: 'অ',
  hi: 'अ',
};

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [moreOpen, setMoreOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 0 : false
  );
  const moreMenuRef = useRef<HTMLDivElement | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const hasArtContent =
    PORTFOLIO_DATA.artisticJourney.artworks.some((i) => !i.isPlaceholder || Boolean(i.imageUrl)) ||
    PORTFOLIO_DATA.artisticJourney.competitions.some((i) => !i.isPlaceholder || Boolean(i.imageUrl)) ||
    PORTFOLIO_DATA.artisticJourney.certificates.some((i) => !i.isPlaceholder || Boolean(i.imageUrl));

  const desktopNavItems = [
    { id: 'home', label: t.nav.home, href: '#home', match: ['home'] },
    { id: 'about', label: t.nav.about, href: '#about', match: ['about'] },
    { id: 'skills', label: t.nav.skills, href: '#skills', match: ['skills', 'what-i-do', 'learning'] },
    { id: 'projects', label: t.nav.projects, href: '#projects', match: ['projects', 'github'] },
    { id: 'experience', label: t.nav.experience, href: '#experience', match: ['experience', 'certifications'] },
    { id: 'story', label: t.nav.story, href: '#story', match: ['story', 'vision'] },
    ...(hasArtContent
      ? [{ id: 'drawing', label: t.nav.drawing, href: '#drawing', match: ['drawing'] }]
      : []),
    { id: 'contact', label: t.nav.contact, href: '#contact', match: ['contact'] },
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
        setMoreOpen(false);
        setLangMenuOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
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
    setLangMenuOpen(false);
  };

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setMoreOpen(false);
    setLangMenuOpen(false);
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

        {/* Right Controls: View Projects CTA + Right-Side Three-Dot / Menu Button (Language inside!) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Translation Icon (transparent glassmorphism PNG, no box/border/background) */}
          <div className="relative flex items-center shrink-0" ref={langMenuRef}>
            <button
              type="button"
              aria-label={t.common.selectLanguage}
              title={t.common.selectLanguage}
              aria-haspopup="menu"
              aria-expanded={langMenuOpen}
              onClick={() => {
                setLangMenuOpen((prev) => !prev);
                setMoreOpen(false);
              }}
              className="inline-flex items-center justify-center p-0 bg-transparent border-0 shadow-none cursor-pointer transition-transform duration-200 ease-out hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] rounded-md shrink-0"
            >
              <img
                src="/assets/aistudio/imgi_115_language-translation-icon-on-a-green-speech-bubble-with-glassmorphism-effect-png_414cef80.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                decoding="async"
                className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] lg:w-[40px] lg:h-[40px] object-contain select-none pointer-events-none"
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  role="menu"
                  aria-label={t.common.selectLanguage}
                  initial={{ opacity: 0, scale: 0.92, y: -5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="origin-top-right absolute right-0 top-full mt-2 w-[156px] max-w-[calc(100vw-2rem)] rounded-2xl bg-white/80 dark:bg-[#100C28]/68 border border-black/10 dark:border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_18px_40px_-14px_rgba(4,2,20,0.68)] p-1.5 z-50 flex flex-col gap-0.5 backdrop-blur-2xl backdrop-saturate-150 overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  />
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = language === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => handleSelectLanguage(opt.code)}
                        className={`w-full px-2.5 py-2 rounded-xl text-left text-[13px] flex items-center gap-2.5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]/70 ${
                          selected
                            ? 'bg-[#A855F7]/18 dark:bg-white/[0.11] text-neutral-950 dark:text-white font-semibold'
                            : 'text-neutral-700 dark:text-[var(--text-muted)] hover:bg-black/[0.05] dark:hover:bg-white/[0.07] hover:text-neutral-950 dark:hover:text-white font-medium'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-6 h-6 rounded-lg inline-flex items-center justify-center text-[13px] font-semibold leading-none shrink-0 transition-colors ${
                            selected
                              ? 'bg-[#A855F7]/25 text-[#7C3AED] dark:text-[#E9D5FF]'
                              : 'bg-black/[0.05] dark:bg-white/[0.06] text-neutral-600 dark:text-[var(--text-muted)]'
                          }`}
                        >
                          {LANGUAGE_GLYPHS[opt.code]}
                        </span>
                        <span className="flex-1 truncate leading-tight">{opt.nativeLabel}</span>
                        {selected && (
                          <Check
                            className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#C4B5FD] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Vibrant View Projects CTA Pill + Spring Arrow Pointer */}
          <div className="relative flex items-center">
            <a
              href="#projects"
              onClick={() => handleLinkClick('projects')}
              className="btn-primary !min-h-[30px] sm:!min-h-[38px] !py-1 sm:!py-[0.55rem] !px-2.5 sm:!px-4 !text-[10.5px] sm:!text-xs !gap-1 sm:!gap-1.5 whitespace-nowrap"
            >
              <Folder className="w-[11px] h-[11px] sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.hero.viewProjects}</span>
            </a>

            <img
              src="/assets/aistudio/edee3ad2-4358-4711-9d52-ad429f01d02b_ae8dfb9f.png"
              alt=""
              aria-hidden="true"
              width={68}
              height={123}
              decoding="async"
              className={`pointer-events-none select-none absolute top-full right-2 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 mt-1 w-[22px] sm:w-[26px] md:w-[30px] lg:w-[34px] h-auto object-contain transition-opacity duration-200 ${
                isScrolled ? 'opacity-0' : 'opacity-100'
              }`}
            />
          </div>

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
        </div>
      </div>
    </header>
  );
}
