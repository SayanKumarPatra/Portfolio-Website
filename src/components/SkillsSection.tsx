import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { SkillIcon } from './SkillIcon';

export function SkillsSection() {
  const skills = PORTFOLIO_CONFIG.skills;

  // Group into 3 columns on desktop matching Stitch layout:
  // Col 1: React, Tailwind CSS; Col 2: TypeScript, Vite; Col 3: Firebase Hosting, Lucide Icons
  const columns = [
    skills.filter((_, index) => index % 3 === 0 || index === 0).filter((_, idx, arr) => idx < 2 || arr.length > 6),
  ];
  void columns;

  const col1 = skills.filter((_, idx) => idx % 2 === 0 && idx < 4 ? idx === 0 : false);
  void col1;

  // Preserve exact Stitch column distribution for first 6 skills, then distribute extras across columns
  const columnGroups: typeof skills[] = [[], [], []];
  skills.forEach((skill, idx) => {
    const colIdx = Math.floor(idx / 2) % 3;
    columnGroups[colIdx].push(skill);
  });

  const mobileSkills = [
    { name: 'React', category: 'Frontend' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'Tailwind CSS', category: 'Styling' },
    { name: 'Vite & Firebase', category: 'Platform' },
  ];

  return (
    <section id="skills" className="bg-dark-surface border-b border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-section-mobile md:py-section flex flex-col gap-gutter-md md:gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-xs">
          <span className="font-mono text-mono-sm text-dark-primary tracking-wider uppercase">
            MY SKILLS
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-dark-on-surface">
            Technologies I Work With
          </h2>
          <span
            className="w-10 md:w-12 h-1 rounded-full bg-dark-primary-container md:mt-gutter-xs"
            aria-hidden="true"
          />
        </div>

        {/* Desktop 3-Column Grid */}
        <div id="skills-grid" className="hidden md:grid grid-cols-3 gap-gutter-xl">
          {columnGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="flex flex-col gap-gutter-md">
              {group.map((skill) => (
                <div key={skill.name} className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="inline-flex items-center gap-gutter-sm font-title text-title-md text-dark-on-surface">
                      <SkillIcon name={skill.icon} className="w-4 h-4 text-dark-primary shrink-0" />
                      {skill.name}
                    </span>
                    <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                      {skill.category}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-dark-surface-container-high overflow-hidden">
                    <div className="h-full w-full rounded-full bg-dark-primary-container" />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Mobile Stack */}
        <div className="md:hidden flex flex-col gap-gutter-sm">
          {mobileSkills.map((skill) => (
            <div key={skill.name} className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-dark-on-surface">{skill.name}</span>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                  {skill.category}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-dark-surface-container-high overflow-hidden">
                <div className="h-full w-full rounded-full bg-dark-primary-container" />
              </div>
            </div>
          ))}
        </div>

        <p className="hidden md:block text-center font-body text-body-sm text-dark-on-surface-variant">
          Additional Backend, Database, and Platform skills render automatically when added to{' '}
          <span className="font-mono text-dark-primary">PORTFOLIO_CONFIG.skills</span>.
        </p>
      </div>
    </section>
  );
}
