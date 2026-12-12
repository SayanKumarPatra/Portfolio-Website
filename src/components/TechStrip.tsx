import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { SkillIcon } from './SkillIcon';

export function TechStrip() {
  return (
    <div className="hidden md:block bg-dark-surface-container-lowest border-b border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-xl py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <span className="font-mono text-mono-sm text-dark-on-surface-variant tracking-wider uppercase">
          TECHNOLOGIES I WORK WITH
        </span>
        <div className="flex flex-wrap items-center gap-gutter-md">
          {PORTFOLIO_CONFIG.techStrip.map((tech) => (
            <span
              key={tech.name}
              className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface"
            >
              <SkillIcon name={tech.icon} className="w-4 h-4 text-dark-primary" />
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
