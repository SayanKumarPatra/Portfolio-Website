import { Atom, FileCode2, Flame, GitBranch, PenTool, Wind, Zap } from 'lucide-react';
import type { SkillIconName } from '../config/portfolio';

interface SkillIconProps {
  name: SkillIconName;
  className?: string;
}

export function SkillIcon({ name, className = 'w-4 h-4 text-dark-primary' }: SkillIconProps) {
  switch (name) {
    case 'atom':
      return <Atom className={className} aria-hidden="true" />;
    case 'wind':
      return <Wind className={className} aria-hidden="true" />;
    case 'file-code-2':
      return <FileCode2 className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'pen-tool':
      return <PenTool className={className} aria-hidden="true" />;
    case 'git-branch':
      return <GitBranch className={className} aria-hidden="true" />;
  }
}
