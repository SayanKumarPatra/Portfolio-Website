export type ProjectCategory =
  | 'All'
  | 'Educational Platform'
  | 'Web Application'
  | 'E-Commerce'
  | 'Open Source';

export interface StoryChapter {
  id: string;
  phase: string;
  title: string;
  summary: string;
  details: string;
  year?: string;
  imageUrl?: string;
  icon: 'home' | 'book' | 'refresh' | 'trending' | 'school' | 'briefcase' | 'graduation';
}

export interface EducationItem {
  id: string;
  institution: string;
  level: string;
  details: string;
  status?: string;
  icon: 'graduation' | 'book';
}

export interface AcademicResultItem {
  id: string;
  level: string;
  institution: string;
  stream?: string;
  rows: Array<{
    label: string;
    value: string;
    isOngoing?: boolean;
  }>;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  summary: string;
  details: string;
  imageUrl?: string;
  isPlaceholder?: boolean;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  highlights: string[];
}

export interface FeaturedProject {
  id: string;
  name: string;
  repoMatchKey?: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  technologies: string[];
  logoUrl?: string;
  screenshots?: string[];
  liveUrl?: string;
  githubUrl: string;
  previewType:
    | 'bca'
    | 'giftkart'
    | 'mobileboi'
    | 'mycampus'
    | 'sana'
    | 'billkart'
    | 'shobdokotha'
    | 'portfolio'
    | 'github';
  highlights?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  description: string;
  imageUrl?: string;
  isPlaceholder?: boolean;
}

export interface SocialProfile {
  id:
    | 'github'
    | 'linkedin'
    | 'youtube'
    | 'instagram'
    | 'facebook'
    | 'x'
    | 'medium'
    | 'reddit'
    | 'behance';
  label: string;
  handle: string;
  url: string;
}

export type ArtworkMedium = 'All' | 'Pencil Sketch' | 'Painting' | 'Portrait & Illustration';

export interface ArtworkItem {
  id: string;
  title: string;
  medium: Exclude<ArtworkMedium, 'All'>;
  year: string;
  description: string;
  imageUrl?: string;
  isPlaceholder?: boolean;
}

export interface DrawingCompetitionItem {
  id: string;
  eventTitle: string;
  organizer: string;
  recognition: string;
  year: string;
  summary: string;
  imageUrl?: string;
  isPlaceholder?: boolean;
}

export interface DrawingCertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  details: string;
  imageUrl?: string;
  isPlaceholder?: boolean;
}

export interface CurrentlyLearningItem {
  id: string;
  name: string;
  focus: string;
  status?: string;
}

export const PORTFOLIO_DATA = {
  owner: {
    firstName: 'SAYAN',
    lastName: 'KUMAR PATRA',
    fullName: 'Sayan Kumar Patra',
    badgeText: 'BCA Student | Web Developer | Learner',
    headline: 'Designing Digital Experiences That Create Real Impact.',
    description:
      'A BCA student, web developer and technology enthusiast, always learning, building and improving.',
    college: 'Eastern Institute for Integrated Learning in Management',
    degree: 'Bachelor of Computer Applications (BCA)',
    semester: '3rd Semester',
    admissionYear: '2025 (Tentative)',
    locationShort: 'Kanchichak, Purba Medinipur',
    locationRegion: 'West Bengal, India',
    permanentAddress: {
      village: 'Kanchichak',
      postOffice: 'Jaigirchak',
      policeStation: 'Moyna',
      district: 'Purba Medinipur',
      state: 'West Bengal',
      pin: '721644',
      formatted:
        'Village: Kanchichak, P.O: Jaigirchak, P.S: Moyna, District: Purba Medinipur, West Bengal, PIN: 721644',
    },
    mobile: '8145775413',
    mobileHref: 'tel:+918145775413',
    email: 'sayankumarpatra2006@gmail.com',
    emailHref: 'mailto:sayankumarpatra2006@gmail.com',
    websiteUrl: 'https://sayankumarpatra.web.app',
    githubUsername: 'SayanKumarPatra',
    githubProfileUrl: 'https://github.com/SayanKumarPatra',
    portfolioRepoUrl: 'https://github.com/SayanKumarPatra/Portfolio-Website',
    privateReposCount: null as number | null, // Set real private repo count here (GitHub public API hides private repos)
    logoUrl: '/assets/logo.png',
    portraitUrl: '/assets/aistudio/file_0000000058b881f4b7825ed32aa9fa2b_a7df0820.png',
    introVideoUrl: '/assets/hero-intro.mp4',
    introVideoPosterUrl: '/assets/hero-intro-poster.webp',
    resumeUrl: '/assets/aistudio/SAYAN_KUMAR_PATRA_-_CV_118eecd7.pdf',
  },

  aboutFacts: [
    { label: 'From', value: 'Purba Medinipur' },
    { label: 'Education', value: 'BCA (3rd Semester)' },
    { label: 'College', value: 'Eastern Institute for Integrated Learning in Management' },
    { label: 'Interest', value: 'Web, Tech & Education' },
  ],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@SayanKumarPatra',
      url: 'https://github.com/SayanKumarPatra',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Sayan Kumar Patra',
      url: 'https://www.linkedin.com/in/sayan-kumar-patra-509b87347?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@sayan_kumar_patra',
      url: 'https://youtube.com/@sayan_kumar_patra?si=2KHDFGhvP0GGwCKQ',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@sayankumarpatra.officials',
      url: 'https://www.instagram.com/sayankumarpatra.officials?dmpr=MTUwbDFsb2hyMTNidg==',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Sayan Kumar Patra',
      url: 'https://www.facebook.com/share/1MZyD4oMhN/',
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      handle: '@SayanKumarPatra',
      url: 'https://x.com/SayanKumarPatra',
    },
  ] as SocialProfile[],

  storyChapters: [
    {
      id: 'roots',
      phase: 'Chapter 01 · Roots',
      title: 'My Birth & Roots',
      summary: 'Born and raised in Kanchichak village, Kanthi, Purba Medinipur, West Bengal.',
      details:
        'Growing up in Kanchichak taught me simplicity, patience, and strong community values that continue to guide how I learn and collaborate today.',
      year: '2006',
      icon: 'home',
    },
    {
      id: 'early-education',
      phase: 'Chapter 02 · First Steps',
      title: 'Early Education',
      summary: 'Started early education at an ICDS school and studied up to Class 4 at Kanchichak Primary School.',
      details:
        'My foundational school years began at an ICDS center before continuing through Class 4 at Kanchichak Primary School, building my early curiosity for learning.',
      year: '2013',
      icon: 'book',
    },
    {
      id: 'new-beginning',
      phase: 'Chapter 03 · Adaptation',
      title: 'A New Beginning',
      summary: 'Moved to my maternal family’s home after Class 4 and enrolled again in Class 4 at Jalchak Nursery School.',
      details:
        'Due to age-related admission requirements, I re-enrolled in Class 4 at Jalchak Nursery School. Adapting to a brand-new environment, English language, and multiple new subjects was genuinely challenging at first.',
      year: '2016',
      icon: 'refresh',
    },
    {
      id: 'improvement',
      phase: 'Chapter 04 · Resilience',
      title: 'My Improvement (Roll 57 → 47)',
      summary: 'Initially received Roll Number 57, then improved to Roll Number 47 in the annual result through steady effort.',
      details:
        'Instead of feeling discouraged by early struggles, I focused on daily practice and consistency. Moving from Roll 57 to Roll 47 became an important turning point in my confidence and determination.',
      year: '2017',
      icon: 'trending',
    },
    {
      id: 'school-years',
      phase: 'Chapter 05 · School Journey',
      title: 'Jalchak Nateswari Netaji Vidyayatan',
      summary: 'Studied from Class 5 through Class 12 — completing Secondary and Higher Secondary (Science, without Mathematics).',
      details:
        'Over eight formative years at Jalchak Nateswari Netaji Vidyayatan, I completed both Secondary (Class 10) and Higher Secondary (Class 11–12) education in the Science stream (with Mathematics excluded).',
      year: '2018',
      icon: 'school',
    },
    {
      id: 'beyond-school',
      phase: 'Chapter 06 · Real-World Skills',
      title: 'Learning Beyond School',
      summary: 'Earned a computer certificate from APLL and gained ~6 months of teamwork and communication experience at Smart Value Private Limited.',
      details:
        'Alongside academics, I built computer literacy through APLL – Computer Education and spent around six months at Smart Value Private Limited learning network marketing fundamentals, communication, public speaking, and team collaboration.',
      year: '2023/2024',
      icon: 'briefcase',
    },
    {
      id: 'college-today',
      phase: 'Chapter 07 · Today',
      title: 'BCA Journey at EIILM',
      summary: 'Currently pursuing Bachelor of Computer Applications (BCA), 3rd Semester at Eastern Institute for Integrated Learning in Management.',
      details:
        'Admission Year: 2025 (Tentative). Today I am combining my formal BCA studies with hands-on web development, creating digital tools, educational platforms, and practical web applications.',
      year: '2025',
      icon: 'graduation',
    },
  ] as StoryChapter[],

  educationTimeline: [
    {
      id: 'icds',
      institution: 'ICDS School',
      level: 'Early Childhood Education (Pre-Primary)',
      details: 'First step into structured learning during early childhood in Kanchichak.',
      icon: 'graduation',
    },
    {
      id: 'kanchichak-primary',
      institution: 'Kanchichak Primary School',
      level: 'Primary Education — Up to Class 4',
      details: 'Completed early primary schooling in Kanchichak, Purba Medinipur.',
      icon: 'book',
    },
    {
      id: 'jalchak-nursery',
      institution: 'Jalchak Nursery School',
      level: 'Class 4 (Re-admission) · Roll: 57 → 47',
      details:
        'Enrolled again in Class 4 due to age-related admission requirements; overcame initial English and subject challenges through consistent effort.',
      icon: 'book',
    },
    {
      id: 'jalchak-nateswari',
      institution: 'Jalchak Nateswari Netaji Vidyayatan',
      level: 'Class 5 – 12 (Secondary & Higher Secondary)',
      details: 'Science Stream (Mathematics excluded). Detailed marksheets and certificates will be added as updated.',
      icon: 'book',
    },
    {
      id: 'eiilm-bca',
      institution: 'Eastern Institute for Integrated Learning in Management',
      level: 'Bachelor of Computer Applications (BCA)',
      details: 'Admission Year: 2025 (Tentative) · Currently in 3rd Semester.',
      status: 'Currently Pursuing',
      icon: 'graduation',
    },
  ] as EducationItem[],

  academicResults: [
    {
      id: 'secondary-10',
      level: 'Secondary (Class 10)',
      institution: 'Jalchak Nateswari Netaji Vidyayatan',
      rows: [
        { label: 'Marks / Percentage', value: 'To be added' },
        { label: 'Marksheet & Certificate', value: 'Slot ready for upload' },
      ],
    },
    {
      id: 'higher-secondary-12',
      level: 'Higher Secondary (Class 12)',
      institution: 'Jalchak Nateswari Netaji Vidyayatan',
      stream: 'Science Stream (Without Mathematics)',
      rows: [
        { label: 'Marks / Percentage', value: 'To be added' },
        { label: 'Marksheet & Certificate', value: 'Slot ready for upload' },
      ],
    },
    {
      id: 'bca-semesters',
      level: 'BCA (Semester Wise)',
      institution: 'Eastern Institute for Integrated Learning in Management',
      stream: 'Admission Year: 2025 (Tentative)',
      rows: [
        { label: '1st Semester', value: 'To be added' },
        { label: '2nd Semester', value: 'To be added' },
        { label: '3rd Semester', value: 'Currently Ongoing', isOngoing: true },
      ],
    },
  ] as AcademicResultItem[],

  certifications: [
    {
      id: 'apll',
      title: 'APLL – Computer Education',
      issuer: 'APLL Educational Platform',
      summary:
        'Completed a computer training program alongside school education and gained practical knowledge in computer applications.',
      details:
        'Learned essential computer skills alongside school studies and earned an official APLL certificate. Certificate scan/photo can be attached directly in src/config/portfolio.ts.',
    },
    {
      id: 'smart-value-learning',
      title: 'Smart Value Private Limited',
      issuer: 'Practical Learning & Skill Development (~6 Months)',
      summary:
        'Completed an approximately 6-month learning journey covering network marketing fundamentals, communication, and team building.',
      details:
        'Gained hands-on interpersonal experience working with team members, strengthening communication, public speaking confidence, and collaborative leadership.',
    },
    {
      id: 'other-certificates',
      title: 'Other Certificates',
      issuer: 'Future Academic & Technical Credentials',
      summary:
        'Additional BCA workshops, web development courses, and verified certifications will be added here.',
      details:
        'This section is structured to support an interactive certificate image gallery as new credentials are earned.',
      isPlaceholder: true,
    },
  ] as CertificationItem[],

  experiences: [
    {
      id: 'smart-value',
      organization: 'Smart Value Private Limited',
      role: 'Network Marketing Learning Journey',
      duration: 'Duration: ~ 6 Months',
      highlights: [
        'Learned the fundamentals of Network Marketing.',
        'Developed practical marketing and communication skills.',
        'Learned team building and foundational leadership.',
        'Improved public speaking and personal confidence.',
        'Gained practical experience collaborating with team members.',
      ],
    },
  ] as ExperienceItem[],

  technicalSkills: [
    { name: 'HTML', iconKey: 'html' as const, categoryKey: 'markup' as const },
    { name: 'CSS', iconKey: 'css' as const, categoryKey: 'styling' as const },
    { name: 'JavaScript', iconKey: 'javascript' as const, categoryKey: 'language' as const },
    { name: 'TypeScript', iconKey: 'typescript' as const, categoryKey: 'typedJs' as const },
    { name: 'React', iconKey: 'react' as const, categoryKey: 'frontend' as const },
    { name: 'Tailwind CSS', iconKey: 'tailwind' as const, categoryKey: 'designSystem' as const },
    { name: 'Firebase', iconKey: 'firebase' as const, categoryKey: 'cloud' as const },
    { name: 'Git', iconKey: 'git' as const, categoryKey: 'versionControl' as const },
    { name: 'GitHub', iconKey: 'github' as const, categoryKey: 'hosting' as const },
    { name: 'Vercel', iconKey: 'vercel' as const, categoryKey: 'deployment' as const },
    { name: 'VS Code', iconKey: 'vscode' as const, categoryKey: 'editor' as const },
  ],

  professionalSkills: [
    { name: 'Marketing', detail: 'Fundamentals & outreach', icon: 'megaphone' as const },
    { name: 'Communication', detail: 'Clear, structured expression', icon: 'message' as const },
    { name: 'Team Building', detail: 'Collaborative group work', icon: 'users' as const },
    { name: 'Leadership', detail: 'Guiding & supporting peers', icon: 'award' as const },
    { name: 'Public Speaking', detail: 'Confidence in presentation', icon: 'mic' as const },
    { name: 'Problem Solving', detail: 'Practical digital thinking', icon: 'lightbulb' as const },
  ],

  // Add real topics you are currently learning here — the section appears automatically once non-empty.
  currentlyLearning: [] as CurrentlyLearningItem[],

  // Manual Live Preview URL overrides (Priority #1 over GitHub repository homepage URL).
  // Add future missing Live URLs here; keys match project id or GitHub repo name case-insensitively
  // ignoring spaces, hyphens, and underscores (so GitHub API refreshes never clear them).
  manualLiveUrls: {
    'bca-study-point': 'https://bcastudypoint.vercel.app/',
    giftkart: 'https://giftkarts.vercel.app/',
    'gift-karts': 'https://giftkarts.vercel.app/',
    'mobileboi-new': 'https://mobileboi.web.app/',
    'mobile-boi': 'https://mobileboi.web.app/',
    mobileboi: 'https://mobileboi.web.app/',
    'sana-ai': 'https://sanaai1.vercel.app/',
    sanaai: 'https://sanaai1.vercel.app/',
    sanaai1: 'https://sanaai1.vercel.app/',
    billkart: 'https://billkarts.vercel.app/',
    'bill-kart': 'https://billkarts.vercel.app/',
    billkarts: 'https://billkarts.vercel.app/',
    shobdokotha: 'https://shobdokotha.vercel.app/',
    'shobdo-kotha': 'https://shobdokotha.vercel.app/',
    'portfolio-website': 'https://sayankumarpatra.web.app',
  } as Record<string, string>,

  featuredProjects: [
    {
      id: 'giftkart',
      name: 'GiftKart',
      repoMatchKey: 'giftkart',
      category: 'E-Commerce',
      description:
        'A responsive e-commerce web interface focused on intuitive product browsing, category discovery, and smooth storefront interaction.',
      technologies: ['React', 'Tailwind CSS', 'JavaScript'],
      liveUrl: 'https://giftkarts.vercel.app/',
      githubUrl: 'https://github.com/SayanKumarPatra',
      previewType: 'giftkart',
      highlights: [
        'Responsive storefront layout',
        'Clean product presentation & navigation',
        'Component-driven frontend architecture',
      ],
    },
    {
      id: 'mobileboi',
      name: 'MobileBoi',
      repoMatchKey: 'mobileboi',
      category: 'Web Application',
      description:
        'A modern web application designed for clean mobile-first browsing and fast everyday access across devices.',
      technologies: ['React', 'Tailwind CSS', 'Firebase'],
      liveUrl: 'https://mobileboi.web.app/',
      githubUrl: 'https://github.com/SayanKumarPatra',
      previewType: 'mobileboi',
    },
    {
      id: 'mycampus',
      name: 'MyCampus',
      repoMatchKey: 'campus',
      category: 'Educational Platform',
      description:
        'A campus-focused web platform built to organize student information and academic resources cleanly in one place.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      githubUrl: 'https://github.com/SayanKumarPatra',
      previewType: 'mycampus',
    },
    {
      id: 'sana-ai',
      name: 'Sana AI',
      repoMatchKey: 'sana',
      category: 'Web Application',
      description:
        'An interactive AI web application crafted with a clean interface for smooth, responsive everyday use.',
      technologies: ['React', 'TypeScript', 'Vercel'],
      liveUrl: 'https://sanaai1.vercel.app/',
      githubUrl: 'https://github.com/SayanKumarPatra',
      previewType: 'sana',
    },
    {
      id: 'billkart',
      name: 'BillKart',
      repoMatchKey: 'billkart',
      category: 'Web Application',
      description:
        'A practical billing and management web application deployed for quick, reliable access across mobile and desktop.',
      technologies: ['React', 'Tailwind CSS', 'Vercel'],
      liveUrl: 'https://billkarts.vercel.app/',
      githubUrl: 'https://github.com/SayanKumarPatra',
      previewType: 'billkart',
    },
    {
      id: 'shobdokotha',
      name: 'Shobdokotha',
      repoMatchKey: 'shobdokotha',
      category: 'Web Application',
      description:
        'A clean Bengali word and reading web platform designed for effortless browsing on phones and desktops.',
      technologies: ['React', 'Tailwind CSS', 'Vercel'],
      liveUrl: 'https://shobdokotha.vercel.app/',
      githubUrl: 'https://github.com/SayanKumarPatra',
      previewType: 'shobdokotha',
    },
    {
      id: 'bca-study-point',
      name: 'BCA Study Point',
      repoMatchKey: 'bca',
      category: 'Educational Platform',
      description:
        'A digital study platform built for BCA students to browse structured learning resources and academic materials cleanly across devices.',
      technologies: ['React', 'Firebase', 'Vercel'],
      liveUrl: 'https://bcastudypoint.vercel.app/',
      githubUrl: 'https://github.com/SayanKumarPatra',
      previewType: 'bca',
      highlights: [
        'Organized semester-wise study access',
        'Mobile-friendly reading & navigation',
        'Hosted cloud delivery for fast loading',
      ],
    },
    {
      id: 'portfolio-website',
      name: 'Personal Portfolio Website',
      repoMatchKey: 'portfolio',
      category: 'Web Application',
      description:
        'My live personal brand portfolio presenting my life story, education, projects, live GitHub repositories, and responsive dark glass UI.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Firebase'],
      logoUrl: '/assets/logo.png',
      liveUrl: 'https://sayankumarpatra.web.app',
      githubUrl: 'https://github.com/SayanKumarPatra/Portfolio-Website',
      previewType: 'portfolio',
      highlights: [
        'Complete personal storytelling & interactive timelines',
        'Live GitHub public repository integration',
        'Automated deployment with GitHub Actions & Firebase Hosting',
      ],
    },
  ] as FeaturedProject[],

  achievements: [
    {
      id: 'roll-improvement',
      title: 'Overcoming Early Academic Transition (Roll 57 → 47)',
      context: 'Jalchak Nursery School · Class 4',
      description:
        'After moving to a new school environment and facing initial difficulties in English and multiple subjects, improved from Roll Number 57 to Roll Number 47 through consistent daily effort.',
    },
    {
      id: 'apll-cert-milestone',
      title: 'APLL Computer Education Certificate',
      context: 'Alongside School Education',
      description:
        'Completed structured computer training alongside regular school studies, building an early technical foundation.',
    },
    {
      id: 'future-milestones',
      title: 'Upcoming Academic & Project Milestones',
      context: 'BCA Journey & Future Awards',
      description:
        'Dedicated space to showcase college photographs, awards, hackathon certificates, and future accomplishments as they are earned.',
      isPlaceholder: true,
    },
  ] as AchievementItem[],

  artisticJourney: {
    title: 'My Drawing & Artistic Journey',
    subtitle: 'Exploring Creativity Through Sketching, Painting & Visual Expression',
    intro:
      'Beyond coding and academics, drawing and painting have been a meaningful part of my creative expression—sharpening observation, patience, color sense, and visual composition that also inspire my UI/UX design work.',
    highlights: [
      {
        title: 'Drawing & Sketching',
        detail: 'Hand-drawn artwork, line work, shading, and observational compositions.',
      },
      {
        title: 'Painting & Color',
        detail: 'Creative color harmony, expressive brushstrokes, and visual storytelling.',
      },
      {
        title: 'Competitions & Certificates',
        detail: 'Participation in drawing competitions, recognition, and verified art certificates.',
      },
    ],
    artworks: [
      {
        id: 'artwork-slot-1',
        title: 'Pencil Sketch Artwork Slot',
        medium: 'Pencil Sketch',
        year: 'Ready to add',
        description:
          'Add your hand-drawn pencil sketch image path in PORTFOLIO_DATA.artisticJourney.artworks to display it in full resolution with lightbox zoom.',
        isPlaceholder: true,
      },
      {
        id: 'artwork-slot-2',
        title: 'Painting Collection Slot',
        medium: 'Painting',
        year: 'Ready to add',
        description:
          'Showcase your watercolor, pastel, or acrylic painting here by adding its image file inside public/assets/art/ and linking imageUrl.',
        isPlaceholder: true,
      },
      {
        id: 'artwork-slot-3',
        title: 'Portrait & Creative Illustration Slot',
        medium: 'Portrait & Illustration',
        year: 'Ready to add',
        description:
          'Add creative illustrations, character art, or portrait studies to expand your interactive artwork gallery.',
        isPlaceholder: true,
      },
    ] as ArtworkItem[],
    competitions: [
      {
        id: 'comp-slot-1',
        eventTitle: 'Drawing Competition Entry Slot',
        organizer: 'School / Regional Art Competition',
        recognition: 'Participation & Award Details — To be added',
        year: 'To be added',
        summary:
          'Record verified drawing competitions you participated in, along with organizer name, date, and prize or recognition received.',
        isPlaceholder: true,
      },
      {
        id: 'comp-slot-2',
        eventTitle: 'Award & Prize Showcase Slot',
        organizer: 'Art & Painting Event',
        recognition: 'Award Photo & Details — To be added',
        year: 'To be added',
        summary:
          'Attach trophy, medal, or stage recognition photos here so visitors can inspect each milestone in the full-screen viewer.',
        isPlaceholder: true,
      },
    ] as DrawingCompetitionItem[],
    certificates: [
      {
        id: 'draw-cert-slot-1',
        title: 'Drawing Competition Certificate Slot',
        issuer: 'Organizer / Institution Name',
        year: 'To be added',
        details:
          'Upload your drawing certificate photo to public/assets/art/ and set imageUrl in src/config/portfolio.ts to display it cleanly inside the certificate gallery and lightbox.',
        isPlaceholder: true,
      },
      {
        id: 'draw-cert-slot-2',
        title: 'Painting & Art Recognition Certificate Slot',
        issuer: 'Art Organization / Event',
        year: 'To be added',
        details:
          'Add all verified drawing and painting certificates here—each card opens an unobstructed high-resolution detail viewer with next/previous navigation.',
        isPlaceholder: true,
      },
      {
        id: 'draw-cert-slot-3',
        title: 'Additional Art Certificates',
        issuer: 'Merit & Participation Gallery',
        year: 'To be added',
        details:
          'Add as many certificate entries as needed in PORTFOLIO_DATA.artisticJourney.certificates; the gallery grid adapts automatically across desktop and mobile.',
        isPlaceholder: true,
      },
    ] as DrawingCertificateItem[],
  },

  visionPillars: [
    {
      step: 'Where I Started',
      title: 'Rooted in Humility & Persistence',
      text: 'From an ICDS school in Kanchichak village to overcoming early learning barriers, my roots remind me that steady effort changes outcomes.',
    },
    {
      step: 'Who I Am Today',
      title: 'BCA Student & Builder',
      text: 'Currently pursuing BCA (3rd Semester) at EIILM while actively building web applications, educational platforms, and modern user interfaces.',
    },
    {
      step: 'Where I Want to Go',
      title: 'Creating Meaningful Digital Impact',
      text: 'My ambition is to grow into a versatile software engineer who builds accessible, helpful digital products for students, educators, and communities.',
    },
  ],
};

function normalizeProjectLookupKey(value: string): string {
  return value.toLowerCase().replace(/[\s\-_]+/g, '');
}

function isValidHttpUrl(url?: string | null): url is string {
  return Boolean(url && /^https?:\/\//i.test(url.trim()));
}

/**
 * Resolves a project's Live Preview URL with strict priority:
 * 1. Manual configuration (PORTFOLIO_DATA.manualLiveUrls override map, then direct manualLiveUrl)
 * 2. GitHub Repository homepage URL
 * 3. undefined (hides the Live Preview button)
 */
export function resolveProjectLiveUrl({
  candidates,
  manualLiveUrl,
  githubHomepage,
}: {
  candidates: Array<string | undefined>;
  manualLiveUrl?: string;
  githubHomepage?: string | null;
}): string | undefined {
  for (const candidate of candidates) {
    if (!candidate) continue;
    const normalized = normalizeProjectLookupKey(candidate);
    const matchedOverride = Object.entries(PORTFOLIO_DATA.manualLiveUrls).find(
      ([key]) => normalizeProjectLookupKey(key) === normalized
    );
    if (matchedOverride && isValidHttpUrl(matchedOverride[1])) {
      return matchedOverride[1].trim();
    }
  }

  if (isValidHttpUrl(manualLiveUrl)) {
    return manualLiveUrl.trim();
  }

  if (isValidHttpUrl(githubHomepage)) {
    return githubHomepage.trim();
  }

  return undefined;
}
