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
    '/assets/aistudio/file_0000000058b881f4b7825ed32aa9fa2b_a7df0820.png',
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
