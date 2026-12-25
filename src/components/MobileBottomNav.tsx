import { Folder, GraduationCap, Home, Mail, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface MobileBottomNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  const { t } = useLanguage();

  const bottomItems = [
    { id: 'home', label: t.nav.home, href: '#home', icon: Home, match: ['home'] },
    {
      id: 'about',
      label: t.nav.about,
      href: '#about',
      icon: User,
      match: ['about', 'what-i-do', 'skills', 'learning'],
    },
    {
      id: 'projects',
      label: t.nav.projects,
      href: '#projects',
      icon: Folder,
      match: ['projects', 'github', 'experience'],
    },
    {
      id: 'education',
      label: t.nav.education,
      href: '#education',
      icon: GraduationCap,
      match: ['education', 'results', 'certifications', 'achievements', 'story', 'drawing', 'vision'],
    },
    { id: 'contact', label: t.nav.contact, href: '#contact', icon: Mail, match: ['contact'] },
  ] as const;

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[var(--canvas-bg)] via-[var(--canvas-bg)]/95 to-transparent"
    >
      <div className="w-full max-w-md mx-auto rounded-2xl bg-[var(--surface-bottom-nav)] backdrop-blur-xl border border-[rgba(192,132,252,0.45)] shadow-[0_10px_32px_rgba(3,2,18,0.8),0_0_24px_-8px_rgba(124,58,237,0.45)] p-1.5 grid grid-cols-5 gap-1">
        {bottomItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = (item.match as readonly string[]).includes(activeSection);

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`h-[52px] flex flex-col items-center justify-center gap-1 px-1 rounded-xl text-[10px] font-semibold leading-none select-none transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
                isActive
                  ? 'bg-gradient-to-br from-[#9333EA] via-[#7C3AED] to-[#4F46E5] text-white shadow-[0_0_20px_-4px_rgba(147,51,234,0.75)]'
                  : 'text-[var(--text-muted)] active:text-white'
              }`}
            >
              <IconComponent className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
