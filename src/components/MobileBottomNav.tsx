import { Folder, GraduationCap, Home, Mail, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface MobileBottomNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  const { t } = useLanguage();

  const bottomItems = [
    { id: 'home', label: t.nav.home, href: '#home', icon: Home },
    { id: 'about', label: t.nav.about, href: '#about', icon: User },
    { id: 'education', label: t.nav.education, href: '#education', icon: GraduationCap },
    { id: 'projects', label: t.nav.projects, href: '#projects', icon: Folder },
    { id: 'contact', label: t.nav.contact, href: '#contact', icon: Mail },
  ] as const;

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[var(--canvas-bg)] via-[var(--canvas-bg)]/95 to-transparent"
    >
      <div className="w-full max-w-md mx-auto rounded-2xl bg-[var(--surface-bottom-nav)] backdrop-blur-xl border border-[var(--border-strong)] shadow-[var(--header-shadow)] p-1.5 grid grid-cols-5 gap-1">
        {bottomItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`h-[50px] flex flex-col items-center justify-center gap-1 px-1 rounded-xl text-[10px] font-semibold leading-none select-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
                isActive
                  ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                  : 'text-[var(--text-muted)] active:text-[var(--text-main)]'
              }`}
            >
              <IconComponent className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
