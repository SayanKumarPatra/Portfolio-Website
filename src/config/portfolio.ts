export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'Web Applications'
  | 'Educational Platforms'
  | 'E-commerce Projects'
  | 'Personal Projects'
  | 'Other Technical Projects';

export type SkillIconName =
  | 'atom'
  | 'wind'
  | 'file-code-2'
  | 'zap'
  | 'flame'
  | 'pen-tool'
  | 'git-branch';

export interface SkillItem {
  name: string;
  category: string;
  icon: SkillIconName;
  showOnMobile?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  coverImage?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudy?: {
    problemStatement: string;
    architecture: string;
    challenges: string;
  };
}

export interface TimelineItem {
  id: string;
  type: 'education' | 'experience';
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
}

export interface PortfolioConfig {
  ownerName: string;
  portraitUrl: string;
  githubUsername: string;
  resumeUrl: string;
  bookingUrl: string;
  techStrip: Array<{ name: string; icon: SkillIconName }>;
  skills: SkillItem[];
  categories: ProjectCategory[];
  projects: ProjectItem[];
  timeline: TimelineItem[];
  testimonials: TestimonialItem[];
}

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  ownerName: 'SAYAN KUMAR PATRA',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrC4eg2-j4DIbIUMfyXk0UfuzuMTCvdIP27qY23f6rJm8giMk1fjhT7QZqjm5C7X8N_AWsW9OYPo47sIhOR8HkC6F1-hsE2OpbMiiUPzR0EQF7u-lIaWaLQ5j7IrP-PFsCDZ5vgqXT9WaKV7kZmPapYm6o4F0XoKvEaCq-TMSpbHFvAZgr1HGgtm-J9mqeKXwziQGNAFHVp_cdi8P8Yb8XuM3c8MFJA5WIKcysVH5xafaKFyuy-a1f9PwQ',
  githubUsername: '',
  resumeUrl: '',
  bookingUrl: '',
  techStrip: [
    { name: 'React', icon: 'atom' },
    { name: 'TypeScript', icon: 'file-code-2' },
    { name: 'Tailwind CSS', icon: 'wind' },
    { name: 'Vite', icon: 'zap' },
    { name: 'Firebase', icon: 'flame' },
    { name: 'Git', icon: 'git-branch' },
  ],
  skills: [
    { name: 'React', category: 'Frontend', icon: 'atom', showOnMobile: true },
    { name: 'Tailwind CSS', category: 'Styling', icon: 'wind', showOnMobile: true },
    { name: 'TypeScript', category: 'Language', icon: 'file-code-2', showOnMobile: true },
    { name: 'Vite', category: 'Build Tool', icon: 'zap', showOnMobile: false },
    { name: 'Firebase Hosting', category: 'Platform', icon: 'flame', showOnMobile: true },
    { name: 'Lucide Icons', category: 'Design Tool', icon: 'pen-tool', showOnMobile: false },
  ],
  categories: [
    'All',
    'Web Development',
    'Web Applications',
    'Educational Platforms',
    'E-commerce Projects',
    'Personal Projects',
    'Other Technical Projects',
  ],
  projects: [],
  timeline: [],
  testimonials: [],
};
