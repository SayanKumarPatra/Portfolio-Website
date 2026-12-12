import { Code2, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';

interface HeaderProps {
  activeSection: string;
}

const DESKTOP_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Header({ activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#090923]/90 backdrop-blur-xl border-b border-purple-400/20 shadow-[0_6px_24px_rgba(5,4,24,0.65)]'
          : 'bg-[#090923]/55 backdrop-blur-md border-b border-purple-400/10'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
        {/* Left Brand Mark: Developer Icon + SAYAN / KUMAR PATRA */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] rounded-lg"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#812BFF]/35 to-[#171044] border border-[#B44CFF]/45 flex items-center justify-center shadow-[0_0_18px_rgba(129,43,255,0.35)] shrink-0">
            <Code2 className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-[1.08] font-display font-bold tracking-wide text-white uppercase">
            <span className="text-[14px] sm:text-[15px]">{PORTFOLIO_DATA.owner.firstName}</span>
            <span className="text-[12px] sm:text-[13px] text-white/95">
              {PORTFOLIO_DATA.owner.lastName}
            </span>
          </span>
        </a>

        {/* Desktop Navigation Menu */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] rounded px-1 py-0.5 ${
                  isActive
                    ? 'text-[#D18BFF]'
                    : 'text-[#C9C5E8] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Let's Work Button + Hamburger Menu Icon */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-purple-gradient inline-flex items-center justify-center px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
          >
            Let&apos;s Work
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-slide-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#171044]/75 border border-[#B44CFF]/30 text-white hover:border-[#D18BFF]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile / Tablet Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-slide-menu"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-purple-400/20 bg-[#0d0a2c]/95 backdrop-blur-xl px-4 py-4 shadow-2xl"
          >
            <div className="max-w-6xl mx-auto flex flex-col gap-1">
              {DESKTOP_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-[#812BFF]/30 to-[#B44CFF]/15 text-white border border-[#B44CFF]/40'
                        : 'text-[#C9C5E8] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={PORTFOLIO_DATA.owner.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#D18BFF] bg-[#171044]/70 border border-[#B44CFF]/25 hover:border-[#D18BFF]/50 text-center transition-colors"
              >
                GitHub Profile
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
