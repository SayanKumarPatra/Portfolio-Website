import { BookOpen, Folder, GraduationCap, Home, Mail } from 'lucide-react';

interface MobileBottomNavProps {
  activeSection: string;
}

const BOTTOM_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'story', label: 'Story', href: '#story', icon: BookOpen },
  { id: 'education', label: 'Education', href: '#education', icon: GraduationCap },
  { id: 'projects', label: 'Projects', href: '#projects', icon: Folder },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
];

export function MobileBottomNav({ activeSection }: MobileBottomNavProps) {
  const resolvedActive =
    activeSection === 'about'
      ? 'story'
      : activeSection === 'results' ||
          activeSection === 'certifications' ||
          activeSection === 'experience'
        ? 'education'
        : activeSection === 'skills' ||
            activeSection === 'github' ||
            activeSection === 'achievements' ||
            activeSection === 'vision'
          ? 'projects'
          : activeSection;

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="xl:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-2.5 pt-1.5 bg-gradient-to-t from-[#090923] via-[#090923]/95 to-transparent pointer-events-none"
    >
      <div className="pointer-events-auto max-w-md mx-auto rounded-2xl bg-[#110D35]/95 backdrop-blur-xl border border-[#B44CFF]/30 shadow-[0_8px_32px_rgba(5,4,24,0.85)] p-1.5 grid grid-cols-5 gap-1">
        {BOTTOM_ITEMS.map((item) => {
          const IconComponent = item.icon;
          const isActive = resolvedActive === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-xl text-[10px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] ${
                isActive
                  ? 'bg-gradient-to-br from-[#812BFF] to-[#B44CFF] text-white shadow-[0_4px_16px_rgba(129,43,255,0.55)]'
                  : 'text-[#C9C5E8] hover:text-white'
              }`}
            >
              <IconComponent className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate leading-tight">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
