import { Code2, Layers, LayoutGrid, Rocket, User } from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'Full-Stack',
    subtitleDesktop: 'Web Architecture',
    subtitleMobile: 'Web Architecture',
    icon: Layers,
    filledDesktop: true,
    borderClasses: 'border-b border-r border-dark-outline-variant',
  },
  {
    title: 'Clean Code',
    subtitleDesktop: 'Modular TypeScript',
    subtitleMobile: 'Modular TypeScript',
    icon: Code2,
    filledDesktop: false,
    borderClasses: 'border-b border-dark-outline-variant',
  },
  {
    title: 'UI / UX',
    subtitleDesktop: 'Design Systems',
    subtitleMobile: 'Design Systems',
    icon: LayoutGrid,
    filledDesktop: false,
    borderClasses: 'border-r border-dark-outline-variant',
  },
  {
    title: 'Production',
    subtitleDesktop: 'Firebase Hosting Ready',
    subtitleMobile: 'Firebase Ready',
    icon: Rocket,
    filledDesktop: true,
    borderClasses: '',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-dark-surface-container-lowest border-b border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-section-mobile md:py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-center">
        <div className="md:col-span-5 flex flex-col items-start gap-gutter-xs md:gap-gutter-md">
          <span className="px-2.5 md:px-3 py-1 rounded bg-dark-primary-container/20 border border-dark-primary/30 font-mono text-mono-sm text-dark-primary uppercase">
            ABOUT ME
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-dark-on-surface text-balance">
            Passionate about creating digital solutions
          </h2>
          <p className="hidden md:block font-body text-body-md text-dark-on-surface-variant text-pretty">
            I am Sayan Kumar Patra, focused on building modern web applications, clean frontend
            architectures, and practical full-stack software through structured, user-friendly code.
          </p>
          <p className="md:hidden font-body text-body-sm text-dark-on-surface-variant text-pretty">
            I am Sayan Kumar Patra, focused on modern web applications, clean frontend
            architectures, and practical full-stack software.
          </p>
          <a
            href="#resume"
            className="hidden md:inline-flex mt-gutter-xs items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-md hover:border-dark-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <span>Learn More About Me</span>
            <User className="w-4 h-4 text-dark-primary" aria-hidden="true" />
          </a>
        </div>

        <div className="md:col-span-7 grid grid-cols-2 border md:border-0 border-dark-outline-variant rounded-lg md:rounded-none overflow-hidden">
          {HIGHLIGHTS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className={`p-gutter-md md:p-gutter-lg ${item.borderClasses} flex flex-col md:flex-row items-start md:items-center gap-gutter-xs md:gap-gutter-md`}
              >
                {/* Mobile Icon */}
                <IconComponent
                  className="md:hidden w-4 h-4 text-dark-primary"
                  aria-hidden="true"
                />

                {/* Desktop Icon Box */}
                <div
                  className={`hidden md:flex w-12 h-12 rounded-lg items-center justify-center shrink-0 ${
                    item.filledDesktop
                      ? 'bg-dark-primary-container text-dark-on-primary-container'
                      : 'bg-dark-primary-container/25 border border-dark-primary/40 text-dark-primary'
                  }`}
                >
                  <IconComponent className="w-5 h-5" aria-hidden="true" />
                </div>

                <div className="flex flex-col">
                  <span className="font-title md:font-headline text-title-md md:text-headline-md text-dark-on-surface">
                    {item.title}
                  </span>
                  <span className="hidden md:inline font-body text-body-sm text-dark-on-surface-variant">
                    {item.subtitleDesktop}
                  </span>
                  <span className="md:hidden font-body text-body-sm text-dark-on-surface-variant">
                    {item.subtitleMobile}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
