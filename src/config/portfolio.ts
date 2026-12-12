export type ProjectCategory =
  | 'All'
  | 'Educational Platform'
  | 'Web Application'
  | 'E-Commerce'
  | 'Open Source';

export interface ServiceItem {
  id: string;
  title: string;
  shortSubtitle: string;
  points: string[];
  icon: 'laptop' | 'layers' | 'graduation-cap' | 'rocket';
}

export interface FeaturedProject {
  id: string;
  name: string;
  repoMatchKey?: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl: string;
  previewType: 'bca' | 'giftkart' | 'portfolio' | 'github';
  highlights?: string[];
}

export interface SkillGroup {
  category: string;
  skills: Array<{
    name: string;
    role: string;
  }>;
}

export interface WorkflowStep {
  step: string;
  title: string;
  summary: string;
  icon: 'compass' | 'palette' | 'code' | 'shield-check' | 'rocket' | 'wrench';
}

export interface SocialLinkItem {
  id: 'email' | 'github' | 'linkedin' | 'facebook' | 'instagram' | 'whatsapp';
  label: string;
  url: string;
  displayValue: string;
}

export const PORTFOLIO_DATA = {
  owner: {
    firstName: 'SAYAN',
    lastName: 'KUMAR PATRA',
    fullName: 'SAYAN KUMAR PATRA',
    badgeText: 'Web Developer | Technology Enthusiast',
    headline: 'Designing Digital Experiences That Users Love.',
    description:
      'I build modern, responsive and user-friendly web applications for students, educators and businesses.',
    websiteUrl: 'https://sayankumarpatra.web.app',
    githubUsername: 'SayanKumarPatra',
    githubProfileUrl: 'https://github.com/SayanKumarPatra',
    portfolioRepoUrl: 'https://github.com/SayanKumarPatra/Portfolio-Website',
    logoUrl: '/assets/logo.png',
    portraitUrl: '/assets/aistudio/file_0000000058b881f4b7825ed32aa9fa2b_a7df0820.png',
    resumeUrl: '', // Set to '/cv/resume.pdf' once a PDF is added to /public/cv/
  },

  services: [
    {
      id: 'web-development',
      title: 'Web Development',
      shortSubtitle: 'Responsive & Modern Website',
      points: ['Responsive Website', 'Modern Web Application'],
      icon: 'laptop',
    },
    {
      id: 'ui-ux-design',
      title: 'UI/UX Design',
      shortSubtitle: 'Clean & User-friendly Design',
      points: ['Modern User Interface', 'User-Friendly Experience'],
      icon: 'layers',
    },
    {
      id: 'educational-platform',
      title: 'Educational Platform',
      shortSubtitle: 'Educational Web System',
      points: ['Online Study System', 'Digital Learning Platform'],
      icon: 'graduation-cap',
    },
    {
      id: 'deployment-hosting',
      title: 'Deployment & Hosting',
      shortSubtitle: 'Firebase, Vercel & More',
      points: ['Firebase Hosting', 'Vercel Deployment', 'Website Maintenance'],
      icon: 'rocket',
    },
  ] as ServiceItem[],

  featuredProjects: [
    {
      id: 'bca-study-point',
      name: 'BCA Study Point',
      repoMatchKey: 'bca',
      category: 'Educational Platform',
      description:
        'A digital study platform built for BCA students to browse structured learning resources and academic materials cleanly across devices.',
      technologies: ['React', 'Firebase', 'Vercel'],
      githubUrl: 'https://github.com/SayanKumarPatra',
      previewType: 'bca',
      highlights: [
        'Organized semester-wise study access',
        'Mobile-friendly reading & navigation',
        'Hosted cloud delivery for fast loading',
      ],
    },
    {
      id: 'giftkart',
      name: 'GiftKart',
      repoMatchKey: 'giftkart',
      category: 'E-Commerce',
      description:
        'A responsive e-commerce web interface focused on intuitive product browsing, category discovery, and smooth storefront interaction.',
      technologies: ['React', 'Tailwind CSS', 'JavaScript'],
      githubUrl: 'https://github.com/SayanKumarPatra',
      previewType: 'giftkart',
      highlights: [
        'Responsive storefront layout',
        'Clean product presentation & navigation',
        'Component-driven frontend architecture',
      ],
    },
    {
      id: 'portfolio-website',
      name: 'Personal Portfolio Website',
      repoMatchKey: 'portfolio',
      category: 'Web Application',
      description:
        'My live developer portfolio showcasing digital projects, technical capabilities, live GitHub integration, and responsive dark glass UI.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Firebase'],
      liveUrl: 'https://sayankumarpatra.web.app',
      githubUrl: 'https://github.com/SayanKumarPatra/Portfolio-Website',
      previewType: 'portfolio',
      highlights: [
        'Mobile-first dark indigo glassmorphism system',
        'Live GitHub public repository sync',
        'Automated CI/CD with GitHub Actions & Firebase Hosting',
      ],
    },
  ] as FeaturedProject[],

  skillGroups: [
    {
      category: 'Core Web & Languages',
      skills: [
        { name: 'HTML', role: 'Semantic Markup' },
        { name: 'CSS', role: 'Layouts & Styling' },
        { name: 'JavaScript', role: 'Interactive Logic' },
        { name: 'TypeScript', role: 'Type-Safe Code' },
      ],
    },
    {
      category: 'Frameworks & Interface',
      skills: [
        { name: 'React', role: 'Component UI' },
        { name: 'Tailwind CSS', role: 'Design System' },
        { name: 'Responsive Web Design', role: 'Mobile-First UX' },
      ],
    },
    {
      category: 'Cloud, Hosting & Workflow',
      skills: [
        { name: 'Firebase', role: 'Hosting & Backend' },
        { name: 'Vercel', role: 'Web Deployment' },
        { name: 'Git & GitHub', role: 'Version Control' },
      ],
    },
  ] as SkillGroup[],

  workflow: [
    {
      step: '01',
      title: 'Planning',
      summary: 'Defining project goals, target users, page structure, and technical scope.',
      icon: 'compass',
    },
    {
      step: '02',
      title: 'UI/UX Design',
      summary: 'Crafting clean layouts, visual hierarchy, and intuitive mobile-first interactions.',
      icon: 'palette',
    },
    {
      step: '03',
      title: 'Development',
      summary: 'Building modular, responsive components with clean React, TypeScript, and CSS.',
      icon: 'code',
    },
    {
      step: '04',
      title: 'Testing',
      summary: 'Checking cross-device responsiveness, accessibility, links, and build stability.',
      icon: 'shield-check',
    },
    {
      step: '05',
      title: 'Deployment',
      summary: 'Publishing production builds via Firebase Hosting, Vercel, and GitHub workflows.',
      icon: 'rocket',
    },
    {
      step: '06',
      title: 'Maintenance',
      summary: 'Keeping dependencies healthy, refining performance, and shipping improvements.',
      icon: 'wrench',
    },
  ] as WorkflowStep[],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/SayanKumarPatra',
      displayValue: 'github.com/SayanKumarPatra',
    },
    {
      id: 'email',
      label: 'Email',
      url: '',
      displayValue: 'Add email in config',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: '',
      displayValue: 'Add LinkedIn URL in config',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: '',
      displayValue: 'Add Facebook URL in config',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: '',
      displayValue: 'Add Instagram URL in config',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: '',
      displayValue: 'Add WhatsApp link in config',
    },
  ] as SocialLinkItem[],
};
