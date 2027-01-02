import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA, type SocialProfile } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { BrandGlyph } from './SocialIconsRow';

const FOOTER_EXTRA_SOCIALS: readonly SocialProfile[] = [
  {
    id: 'medium',
    label: 'Medium',
    handle: '@sayankumarpatra',
    url: 'https://sayankumarpatra.medium.com',
  },
  {
    id: 'reddit',
    label: 'Reddit',
    handle: 'u/sayankumarpatra',
    url: 'https://www.reddit.com/user/sayankumarpatra',
  },
  {
    id: 'behance',
    label: 'Behance',
    handle: 'sayankumarpatra1',
    url: 'https://www.behance.net/sayankumarpatra1',
  },
];

const FOOTER_SOCIALS: readonly SocialProfile[] = [
  ...PORTFOLIO_DATA.socials,
  ...FOOTER_EXTRA_SOCIALS,
];

const FOOTER_BRAND_COLORS: Record<SocialProfile['id'], string> = {
  github: 'text-[#181717] dark:text-white',
  linkedin: 'text-[#0A66C2]',
  youtube: 'text-[#FF0000]',
  instagram: 'text-[#E1306C]',
  facebook: 'text-[#1877F2]',
  x: 'text-[#000000] dark:text-white',
  medium: 'text-[#000000] dark:text-white',
  reddit: 'text-[#FF4500]',
  behance: 'text-[#1769FF]',
};

function InstagramBrandGlyph({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="footer-ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <path
        fill="url(#footer-ig-grad)"
        d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 1 0 0-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 0 1-2.88 0 1.441 1.441 0 0 1 2.88 0z"
      />
    </svg>
  );
}

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  const footerLinks = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'about', label: t.nav.about, href: '#about' },
    { id: 'skills', label: t.nav.skills, href: '#skills' },
    { id: 'projects', label: t.nav.projects, href: '#projects' },
    { id: 'story', label: t.nav.story, href: '#story' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className="border-t border-white/10 pt-2.5 pb-[max(0.25rem,env(safe-area-inset-bottom))] md:pb-1 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <div className="max-w-5xl mx-auto flex flex-col gap-2">
        {/* Top compact row: Logo + Back to Top */}
        <div className="flex items-center justify-between gap-2.5">
          <a
            href="#home"
            onClick={() => onNavigate('home')}
            aria-label={`${t.common.ownerFullName} — ${t.common.backToTop}`}
            className="min-h-[40px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded"
          >
            <img
              src={PORTFOLIO_DATA.owner.logoUrl}
              alt="Sayan Kumar Patra Logo"
              width={914}
              height={198}
              loading="lazy"
              decoding="async"
              className="h-6 sm:h-7 w-auto max-w-[150px] object-contain select-none"
            />
          </a>

          <a
            href="#home"
            onClick={() => onNavigate('home')}
            aria-label={t.common.backToTop}
            title={t.common.backToTop}
            className="w-9 h-9 rounded-lg border border-white/12 bg-white/[0.03] hover:border-[#A855F7]/60 text-[#C084FC] inline-flex items-center justify-center shrink-0 transition-colors"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Follow Me + Authentic Brand-Colored Social Media Icons (no box, border, or background) */}
        <div className="flex flex-col items-center gap-1.5 border-t border-white/10 pt-2">
          <p className="text-xs font-semibold text-[var(--text-main)] tracking-[0.02em]">
            Follow Me
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-1.5 sm:gap-x-2.5 gap-y-1">
            {FOOTER_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} — ${social.handle}`}
                title={social.label}
                className={`w-8 h-8 inline-flex items-center justify-center ${FOOTER_BRAND_COLORS[social.id]} transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm`}
              >
                {social.id === 'instagram' ? (
                  <InstagramBrandGlyph className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" />
                ) : (
                  <BrandGlyph id={social.id} className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" />
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Compact inline navigation links */}
        <nav
          aria-label="Footer Quick Links"
          className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-0.5 border-t border-white/10 pt-1.5"
        >
          {footerLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => onNavigate(link.id)}
              className="text-[12px] text-[var(--text-muted)] hover:text-white transition-colors py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Multilingual Thank You line (no box, card, border, or background) */}
        <p className="text-center text-[14px] font-medium text-[var(--text-main)]/85 leading-snug pt-0.5">
          <span>ধন্যবাদ</span>
          <span className="mx-2 text-[#C084FC]/70" aria-hidden="true">·</span>
          <span>Thanks</span>
          <span className="mx-2 text-[#C084FC]/70" aria-hidden="true">·</span>
          <span dir="rtl" className="inline-block">شکریہ</span>
          <span className="mx-2 text-[#C084FC]/70" aria-hidden="true">·</span>
          <span>धन्यवाद</span>
        </p>

        {/* Bottom refined 3D embossed HTML wordmark */}
        <div className="w-full flex justify-center pt-1.5 sm:pt-2 overflow-hidden">
          <p className="footer-embossed-wordmark" aria-label="Sayan">
            <span
              className="footer-embossed-layer footer-embossed-shadow"
              aria-hidden="true"
            >
              Sayan
            </span>
            <span
              className="footer-embossed-layer footer-embossed-bevel"
              aria-hidden="true"
            >
              Sayan
            </span>
            <span className="footer-embossed-face">Sayan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
