import { Facebook, Github, Instagram, Linkedin, Youtube } from 'lucide-react';
import { PORTFOLIO_DATA, type SocialProfile } from '../config/portfolio';

interface SocialIconsRowProps {
  size?: 'sm' | 'md';
  colored?: boolean;
  className?: string;
}

export function BrandGlyph({ id, className }: { id: SocialProfile['id']; className: string }) {
  switch (id) {
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'youtube':
      return <Youtube className={className} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={className} aria-hidden="true" />;
    case 'facebook':
      return <Facebook className={className} aria-hidden="true" />;
    case 'x':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

const BRAND_COLORS: Record<SocialProfile['id'], string> = {
  facebook:
    'bg-[#1877F2]/20 border-[#1877F2]/45 text-[#60A5FA] hover:bg-[#1877F2]/35',
  instagram:
    'bg-[#E1306C]/20 border-[#E1306C]/45 text-[#F472B6] hover:bg-[#E1306C]/35',
  youtube:
    'bg-[#FF0000]/20 border-[#FF0000]/45 text-[#F87171] hover:bg-[#FF0000]/35',
  github:
    'bg-white/10 border-white/25 text-white hover:bg-white/20',
  linkedin:
    'bg-[#0A66C2]/20 border-[#0A66C2]/45 text-[#60A5FA] hover:bg-[#0A66C2]/35',
  x: 'bg-white/10 border-white/25 text-white hover:bg-white/20',
};

export function SocialIconsRow({
  size = 'md',
  colored = false,
  className = '',
}: SocialIconsRowProps) {
  const btnSize = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10 sm:w-11 sm:h-11';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';

  return (
    <div className={`flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 ${className}`}>
      {PORTFOLIO_DATA.socials.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${social.label} — ${social.handle}`}
          title={social.label}
          className={`${btnSize} rounded-xl border inline-flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
            colored
              ? BRAND_COLORS[social.id]
              : 'bg-[var(--surface-subtle-bg)] border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--border-strong)] hover:text-[var(--accent-text)]'
          }`}
        >
          <BrandGlyph id={social.id} className={iconSize} />
        </a>
      ))}
    </div>
  );
}
