import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';

interface HeaderProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', match: ['home'] },
  { id: 'about', label: 'About', href: '#about', match: ['about', 'skills'] },
  { id: 'services', label: 'Services', href: '#services', match: ['services'] },
  { id: 'portfolio', label: 'Portfolio', href: '#projects', match: ['projects', 'github'] },
  { id: 'testimonials', label: 'Testimonials', href: '#workflow', match: ['workflow'] },
  { id: 'contact', label: 'Contact', href: '#contact', match: ['contact'] },
];

export function Header({ activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 0 : false
  );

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
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,backdrop-filter,box-shadow] duration-300 ease-out ${
        isScrolled
          ? 'bg-[#060618]/85 backdrop-blur-xl shadow-[0_6px_24px_rgba(3,3,15,0.5)]'
          : 'bg-transparent backdrop-blur-none shadow-none'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-3 sm:gap-4">
        {/* Left Official Brand Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          aria-label="Sayan Kumar Patra — Back to top"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] rounded-lg py-1"
        >
          <img
            src={PORTFOLIO_DATA.owner.logoUrl}
            alt="Sayan Kumar Patra Logo"
            width={914}
            height={198}
            decoding="async"
            className="h-8 sm:h-9 md:h-10 w-auto max-w-[165px] sm:max-w-[205px] md:max-w-[225px] object-contain select-none"
          />
        </a>

        {/* Desktop Navigation Menu */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = item.match.includes(activeSection);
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

        {/* Right Actions: Let's Work Button + Background-Free Hamburger Menu Icon */}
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
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-transparent text-white hover:text-[#D18BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] rounded-lg"
          >
            {menuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu (Header bar itself stays 100% transparent) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-slide-menu"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-4 mt-1 rounded-2xl bg-[#110D35] border border-[#B44CFF]/25 px-3 py-3"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = item.match.includes(activeSection);
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#D18BFF] bg-[#812BFF]/20'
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
                className="mt-1 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#D18BFF] hover:text-white hover:bg-white/5 transition-colors"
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
