import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const DESKTOP_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', match: ['home'] },
  { id: 'about', label: 'About', href: '#about', match: ['about'] },
  { id: 'story', label: 'Story', href: '#story', match: ['story'] },
  {
    id: 'education',
    label: 'Education',
    href: '#education',
    match: ['education', 'results', 'certifications'],
  },
  { id: 'experience', label: 'Experience', href: '#experience', match: ['experience'] },
  { id: 'skills', label: 'Skills', href: '#skills', match: ['skills'] },
  {
    id: 'projects',
    label: 'Projects',
    href: '#projects',
    match: ['projects', 'achievements', 'vision'],
  },
  { id: 'drawing', label: 'Art', href: '#drawing', match: ['drawing'] },
  { id: 'contact', label: 'Contact', href: '#contact', match: ['contact'] },
];

const MOBILE_DRAWER_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Me', href: '#about' },
  { id: 'story', label: 'My Story', href: '#story' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'results', label: 'Academic Results', href: '#results' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'drawing', label: 'Drawing & Art', href: '#drawing' },
  { id: 'vision', label: 'My Vision', href: '#vision' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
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

  const handleLinkClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,backdrop-filter,box-shadow] duration-300 ease-out ${
        isScrolled
          ? 'bg-[#060618]/85 backdrop-blur-xl shadow-[0_6px_24px_rgba(3,3,15,0.5)]'
          : 'bg-transparent backdrop-blur-none shadow-none'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[68px] flex items-center justify-between gap-3">
        {/* Left Official Brand Logo */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          aria-label="Sayan Kumar Patra — Back to top"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] rounded-lg py-1"
        >
          <img
            src={PORTFOLIO_DATA.owner.logoUrl}
            alt="Sayan Kumar Patra Logo"
            width={914}
            height={198}
            decoding="async"
            className="h-8 sm:h-9 lg:h-9 w-auto max-w-[160px] sm:max-w-[190px] lg:max-w-[185px] xl:max-w-[215px] object-contain select-none"
          />
        </a>

        {/* Desktop & Laptop Navigation Menu (Visible >= 1024px) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = item.match.includes(activeSection);
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] rounded px-1 py-0.5 ${
                  isActive ? 'text-[#D18BFF]' : 'text-[#C9C5E8] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Let's Connect + Mobile/Tablet Hamburger Menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex btn-purple-gradient items-center justify-center px-4 xl:px-5 py-2 rounded-full text-xs xl:text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
          >
            Let&apos;s Connect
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

      {/* Full-Journey Navigation Drawer for Mobile & Tablet (< 1024px) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-slide-menu"
            aria-label="Full Site Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-4 mt-1 rounded-2xl bg-[#0D0A2A] border border-[#B44CFF]/25 p-3 shadow-2xl max-h-[70vh] overflow-y-auto"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {MOBILE_DRAWER_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-white bg-[#812BFF]/30 border border-[#B44CFF]/40'
                        : 'text-[#C9C5E8] hover:text-white hover:bg-white/5'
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
