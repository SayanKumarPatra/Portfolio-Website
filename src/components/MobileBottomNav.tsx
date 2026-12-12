import { Folder, GraduationCap, Home, Mail, User } from 'lucide-react';

interface MobileBottomNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const BOTTOM_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'about', label: 'About', href: '#about', icon: User },
  { id: 'education', label: 'Education', href: '#education', icon: GraduationCap },
  { id: 'projects', label: 'Projects', href: '#projects', icon: Folder },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
] as const;

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[#090923] via-[#090923]/95 to-transparent"
    >
      <div className="w-full max-w-md mx-auto rounded-2xl bg-[#110D35]/95 backdrop-blur-xl border border-[#B44CFF]/30 shadow-[0_8px_28px_rgba(5,4,24,0.85)] p-1.5 grid grid-cols-5 gap-1">
        {BOTTOM_ITEMS.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`h-[50px] flex flex-col items-center justify-center gap-1 px-1 rounded-xl text-[10px] font-semibold leading-none select-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] ${
                isActive
                  ? 'bg-gradient-to-br from-[#812BFF] to-[#B44CFF] text-white shadow-[0_4px_14px_rgba(129,43,255,0.5)]'
                  : 'text-[#C9C5E8] active:text-white'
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
