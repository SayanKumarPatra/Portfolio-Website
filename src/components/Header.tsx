import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeaderProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Header({ activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#100E24]/75 md:bg-transparent md:backdrop-blur-none">
      {/* Desktop Header */}
      <div className="hidden md:flex max-w-6xl mx-auto px-gutter-xl h-24 items-center justify-between gap-gutter-lg">
        <a
          href="#home"
          className="flex flex-col leading-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded whitespace-nowrap shrink-0"
        >
          <span className="font-headline text-title-md tracking-wider text-dark-on-surface uppercase">
            SAYAN KUMAR
          </span>
          <span className="font-headline text-title-md tracking-wider text-dark-on-surface uppercase flex items-center gap-1.5">
            PATRA
            <span
              className="inline-block w-2 h-2 rounded-full bg-dark-primary-container"
              aria-hidden="true"
            />
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded ${
                  isActive
                    ? 'text-dark-primary'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-dark-primary-container/25 border border-dark-primary/40 text-dark-on-surface font-label text-label-lg hover:bg-dark-primary-container/45 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary whitespace-nowrap shrink-0"
        >
          <span>Let&apos;s Connect</span>
        </a>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden">
        <div className="px-gutter-md h-16 flex items-center justify-between gap-gutter-sm">
          <a
            href="#home"
            onClick={handleNavClick}
            className="flex flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded"
          >
            <span className="font-headline text-label-lg tracking-wider text-dark-on-surface uppercase">
              SAYAN KUMAR
            </span>
            <span className="font-headline text-label-lg tracking-wider text-dark-on-surface uppercase flex items-center gap-1">
              PATRA
              <span
                className="inline-block w-1.5 h-1.5 rounded-full bg-dark-primary-container"
                aria-hidden="true"
              />
            </span>
          </a>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-primary-container/25 border border-dark-primary/40 text-dark-on-surface hover:bg-dark-primary-container/45 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-dark-outline-variant bg-dark-surface-container flex flex-col gap-gutter-xs"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`py-2 font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'text-dark-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="mt-gutter-xs inline-flex items-center justify-center px-gutter-md py-2.5 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:bg-violet-glow transition-colors duration-state-change"
            >
              Let&apos;s Connect
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
