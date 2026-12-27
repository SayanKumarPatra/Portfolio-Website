import type { ProjectCategory } from '../config/portfolio';

export type LanguageCode = 'en' | 'bn' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN' },
  { code: 'bn', nativeLabel: 'বাংলা', shortLabel: 'বাংলা' },
  { code: 'hi', nativeLabel: 'हिन्दी', shortLabel: 'हिन्दी' },
];

export interface PortfolioCopy {
  common: {
    ownerFullName: string;
    collegeName: string;
    degreeName: string;
    semesterLabel: string;
    admissionYear: string;
    switchToLight: string;
    switchToDark: string;
    selectLanguage: string;
    openMenu: string;
    closeMenu: string;
    backToTop: string;
    close: string;
    previous: string;
    next: string;
  };
  nav: {
    home: string;
    about: string;
    aboutFull: string;
    story: string;
    storyFull: string;
    education: string;
    results: string;
    certifications: string;
    experience: string;
    skills: string;
    projects: string;
    achievements: string;
    drawing: string;
    drawingFull: string;
    vision: string;
    contact: string;
    letsConnect: string;
  };
  hero: {
    badge: string;
    headline: string;
    headlinePrefix: string;
    headlineAccent: string;
    description: string;
    welcomePill: string;
    hireMe: string;
    viewProjects: string;
    soundOn: string;
    soundOff: string;
    replayVideo: string;
    scrollDownPrompt: string;
    introVideoLabel: string;
    playIntro: string;
  };
  stats: {
    githubRepos: string;
    projects: string;
    featuredProjects: string;
    skills: string;
    degreeShort: string;
    semester: string;
  };
  focusShowcase: {
    whatIDoPrefix: string;
    whatIDoAccent: string;
    techStackPrefix: string;
    techStackAccent: string;
    items: Array<{
      id: string;
      label: string;
    }>;
  };
  about: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    greeting: string;
    bio: string;
    facts: Array<{ key: 'from' | 'education' | 'college' | 'interest'; label: string; value: string }>;
    downloadCv: string;
    readStory: string;
    getInTouch: string;
    cvPendingNote: string;
  };
  story: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    chapters: Array<{
      id: string;
      phase: string;
      title: string;
      summary: string;
      details: string;
    }>;
  };
  education: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    timeline: Array<{
      id: string;
      institution: string;
      level: string;
      details: string;
      status?: string;
    }>;
    collegeHubKicker: string;
    collegeHubMeta: string;
    slots: Array<{ title: string; note: string }>;
  };
  results: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    items: Array<{
      id: string;
      level: string;
      institution: string;
      stream?: string;
      rows: Array<{ label: string; value: string; isOngoing?: boolean }>;
    }>;
  };
  certifications: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      issuer: string;
      summary: string;
      details: string;
      isPlaceholder?: boolean;
    }>;
    modalSlotTitle: string;
    modalSlotHint: string;
  };
  experience: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    items: Array<{
      id: string;
      organization: string;
      role: string;
      duration: string;
      highlights: string[];
    }>;
    otherTitle: string;
    otherDescription: string;
  };
  skills: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    technicalPrefix: string;
    technicalAccent: string;
    professionalPrefix: string;
    professionalAccent: string;
    techCategories: Record<
      | 'markup'
      | 'styling'
      | 'language'
      | 'typedJs'
      | 'frontend'
      | 'designSystem'
      | 'cloud'
      | 'versionControl'
      | 'hosting'
      | 'deployment'
      | 'editor',
      string
    >;
    professionalItems: Array<{
      icon: 'megaphone' | 'message' | 'users' | 'award' | 'mic' | 'lightbulb';
      name: string;
      detail: string;
    }>;
  };
  projects: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    allOnGithub: string;
    categories: Record<ProjectCategory, string>;
    liveDemo: string;
    sourceCode: string;
    githubCode: string;
    emptyPrefix: string;
    showAll: string;
    openSourceFallbackDesc: string;
    featured: Record<
      string,
      {
        name: string;
        description: string;
        highlights: string[];
      }
    >;
    modal: {
      keyFocus: string;
      technologies: string;
      openLiveDemo: string;
      viewOnGithub: string;
    };
  };
  achievements: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      context: string;
      description: string;
      isPlaceholder?: boolean;
    }>;
  };
  artisticJourney: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    intro: string;
    highlights: Array<{ title: string; detail: string }>;
    tabs: {
      artworks: string;
      competitions: string;
      certificates: string;
    };
    mediumLabels: Record<'All' | 'Pencil Sketch' | 'Painting' | 'Portrait & Illustration', string>;
    cardClickArtworkHint: string;
    cardClickCertHint: string;
    artworkFramePrefix: string;
    certPhotoLabel: string;
    kindLabels: {
      artwork: string;
      competition: string;
      certificate: string;
    };
    lightboxReadyTitle: string;
    lightboxReadyDesc: string;
    artworks: Array<{
      id: string;
      title: string;
      medium: 'Pencil Sketch' | 'Painting' | 'Portrait & Illustration';
      year: string;
      description: string;
    }>;
    competitions: Array<{
      id: string;
      eventTitle: string;
      organizer: string;
      recognition: string;
      year: string;
      summary: string;
    }>;
    certificates: Array<{
      id: string;
      title: string;
      issuer: string;
      year: string;
      details: string;
    }>;
  };
  vision: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    pillars: Array<{ step: string; title: string; text: string }>;
  };
  contact: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    mobileLabel: string;
    emailLabel: string;
    addressLabel: string;
    addressFormatted: string;
    connectHeading: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      errorMissing: string;
      readyText: string;
      openEmailApp: string;
      copyMessage: string;
      copied: string;
    };
  };
  footer: {
    bio: string;
    exploreHeading: string;
    socialHeading: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, PortfolioCopy> = {
  en: {
    common: {
      ownerFullName: 'Sayan Kumar Patra',
      collegeName: 'Eastern Institute for Integrated Learning in Management',
      degreeName: 'Bachelor of Computer Applications (BCA)',
      semesterLabel: '3rd Semester',
      admissionYear: '2025 (Tentative)',
      switchToLight: 'Switch to Light Mode',
      switchToDark: 'Switch to Dark Mode',
      selectLanguage: 'Select language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      backToTop: 'Back to Top',
      close: 'Close',
      previous: 'Previous',
      next: 'Next',
    },
    nav: {
      home: 'Home',
      about: 'About',
      aboutFull: 'About Me',
      story: 'Story',
      storyFull: 'My Story',
      education: 'Education',
      results: 'Academic Results',
      certifications: 'Certifications',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      achievements: 'Achievements',
      drawing: 'Art',
      drawingFull: 'Drawing & Art',
      vision: 'My Vision',
      contact: 'Contact',
      letsConnect: "Let's Connect",
    },
    hero: {
      badge: 'Full Stack Developer · Content Creator',
      headline: "Hi, I'm Sayan.",
      headlinePrefix: "Hi, I'm",
      headlineAccent: 'Sayan.',
      description:
        "I'm a Full Stack Developer, AI-Powered Vibe Coder, Graphic Designer, and Content Creator.",
      welcomePill: 'Welcome to my portfolio.',
      hireMe: 'Hire Me',
      viewProjects: 'View Projects',
      soundOn: 'Sound On',
      soundOff: 'Unmute Intro',
      replayVideo: 'Replay Intro',
      scrollDownPrompt: 'Scroll down to explore more',
      introVideoLabel: 'Introduction video of Sayan Kumar Patra',
      playIntro: 'Play Intro',
    },
    stats: {
      githubRepos: 'GitHub Repos',
      projects: 'Projects',
      featuredProjects: 'Featured Projects',
      skills: 'Skills',
      degreeShort: 'BCA',
      semester: '3rd Semester',
    },
    focusShowcase: {
      whatIDoPrefix: 'What I',
      whatIDoAccent: 'Do',
      techStackPrefix: 'Tech',
      techStackAccent: 'Stack',
      items: [
        { id: 'web-dev', label: 'Web Development' },
        { id: 'full-stack', label: 'Full Stack' },
        { id: 'ai-vibe', label: 'AI Vibe Coding' },
        { id: 'graphic-design', label: 'Graphic Design' },
        { id: 'content', label: 'Content Creation' },
        { id: 'problem-solving', label: 'Problem Solving' },
      ],
    },
    about: {
      titlePrefix: 'About',
      titleAccent: 'Me',
      subtitle: 'Know More About Me',
      greeting: "I'm Sayan Kumar Patra",
      bio: 'A BCA student, web developer, and lifelong learner from Purba Medinipur, West Bengal. I love technology, creative problem solving, and building useful digital products while continuously learning from every stage of my personal and academic journey. Alongside coding, I enjoy graphic design, video editing, and crafting clean, modern interfaces that make ideas easy to experience.',
      facts: [
        { key: 'from', label: 'From', value: 'Purba Medinipur' },
        { key: 'education', label: 'Education', value: 'BCA (3rd Semester)' },
        {
          key: 'college',
          label: 'College',
          value: 'Eastern Institute for Integrated Learning in Management',
        },
        { key: 'interest', label: 'Interest', value: 'Web, Tech & Education' },
      ],
      downloadCv: 'Download CV',
      readStory: 'Read My Story',
      getInTouch: 'Get in Touch',
      cvPendingNote: 'CV download activates once PDF is added',
    },
    story: {
      titlePrefix: 'My',
      titleAccent: 'Story',
      subtitle: 'My Journey — From My Roots to My Dreams',
      chapters: [
        {
          id: 'roots',
          phase: 'Chapter 01 · Roots',
          title: 'My Birth & Roots',
          summary: 'Born and raised in Kanchichak village, Kanthi, Purba Medinipur, West Bengal.',
          details:
            'Growing up in Kanchichak taught me simplicity, patience, and strong community values that continue to guide how I learn and collaborate today.',
        },
        {
          id: 'early-education',
          phase: 'Chapter 02 · First Steps',
          title: 'Early Education',
          summary:
            'Started early education at an ICDS school and studied up to Class 4 at Kanchichak Primary School.',
          details:
            'My foundational school years began at an ICDS center before continuing through Class 4 at Kanchichak Primary School, building my early curiosity for learning.',
        },
        {
          id: 'new-beginning',
          phase: 'Chapter 03 · Adaptation',
          title: 'A New Beginning',
          summary:
            'Moved to my maternal family home after Class 4 and enrolled again in Class 4 at Jalchak Nursery School.',
          details:
            'Due to age-related admission requirements, I re-enrolled in Class 4 at Jalchak Nursery School. Adapting to a brand-new environment, English language, and multiple new subjects was genuinely challenging at first.',
        },
        {
          id: 'improvement',
          phase: 'Chapter 04 · Resilience',
          title: 'My Improvement (Roll 57 to 47)',
          summary:
            'Initially received Roll Number 57, then improved to Roll Number 47 in the annual result through steady effort.',
          details:
            'Instead of feeling discouraged by early struggles, I focused on daily practice and consistency. Moving from Roll 57 to Roll 47 became an important turning point in my confidence and determination.',
        },
        {
          id: 'school-years',
          phase: 'Chapter 05 · School Journey',
          title: 'Jalchak Nateswari Netaji Vidyayatan',
          summary:
            'Studied from Class 5 through Class 12 — completing Secondary and Higher Secondary (Science, without Mathematics).',
          details:
            'Over eight formative years at Jalchak Nateswari Netaji Vidyayatan, I completed both Secondary (Class 10) and Higher Secondary (Class 11–12) education in the Science stream (with Mathematics excluded).',
        },
        {
          id: 'beyond-school',
          phase: 'Chapter 06 · Real-World Skills',
          title: 'Learning Beyond School',
          summary:
            'Earned a computer certificate from APLL and gained ~6 months of teamwork and communication experience at Smart Value Private Limited.',
          details:
            'Alongside academics, I built computer literacy through APLL – Computer Education and spent around six months at Smart Value Private Limited learning network marketing fundamentals, communication, public speaking, and team collaboration.',
        },
        {
          id: 'college-today',
          phase: 'Chapter 07 · Today',
          title: 'BCA Journey at EIILM',
          summary:
            'Currently pursuing Bachelor of Computer Applications (BCA), 3rd Semester at Eastern Institute for Integrated Learning in Management.',
          details:
            'Admission Year: 2025 (Tentative). Today I am combining my formal BCA studies with hands-on web development, creating digital tools, educational platforms, and practical web applications.',
        },
      ],
    },
    education: {
      titlePrefix: 'My',
      titleAccent: 'Education',
      subtitle: 'My Academic Journey',
      timeline: [
        {
          id: 'icds',
          institution: 'ICDS School',
          level: 'Early Childhood Education (Pre-Primary)',
          details: 'First step into structured learning during early childhood in Kanchichak.',
        },
        {
          id: 'kanchichak-primary',
          institution: 'Kanchichak Primary School',
          level: 'Primary Education — Up to Class 4',
          details: 'Completed early primary schooling in Kanchichak, Purba Medinipur.',
        },
        {
          id: 'jalchak-nursery',
          institution: 'Jalchak Nursery School',
          level: 'Class 4 (Re-admission) · Roll 57 to 47',
          details:
            'Enrolled again in Class 4 due to age-related admission requirements; overcame initial English and subject challenges through consistent effort.',
        },
        {
          id: 'jalchak-nateswari',
          institution: 'Jalchak Nateswari Netaji Vidyayatan',
          level: 'Class 5 – 12 (Secondary & Higher Secondary)',
          details:
            'Science Stream (Mathematics excluded). Detailed marksheets and certificates will be added as updated.',
        },
        {
          id: 'eiilm-bca',
          institution: 'Eastern Institute for Integrated Learning in Management',
          level: 'Bachelor of Computer Applications (BCA)',
          details: 'Admission Year: 2025 (Tentative) · Currently in 3rd Semester.',
          status: 'Currently Pursuing',
        },
      ],
      collegeHubKicker: 'Current College Journey',
      collegeHubMeta: 'Bachelor of Computer Applications (BCA) · 3rd Semester · Admission: 2025 (Tentative)',
      slots: [
        { title: 'College Photographs', note: 'Campus & BCA moments — ready to add' },
        { title: 'Academic Records', note: 'Semester marksheets — ready to add' },
        { title: 'Certificates & Milestones', note: 'Seminars, workshops & awards — ready to add' },
      ],
    },
    results: {
      titlePrefix: 'Academic',
      titleAccent: 'Results',
      subtitle: 'My Examination Performance — Verified records updated as published',
      items: [
        {
          id: 'secondary-10',
          level: 'Secondary (Class 10)',
          institution: 'Jalchak Nateswari Netaji Vidyayatan',
          rows: [
            { label: 'Marks / Percentage', value: 'To be added' },
            { label: 'Marksheet & Certificate', value: 'Ready for upload' },
          ],
        },
        {
          id: 'higher-secondary-12',
          level: 'Higher Secondary (Class 12)',
          institution: 'Jalchak Nateswari Netaji Vidyayatan',
          stream: 'Science Stream (Without Mathematics)',
          rows: [
            { label: 'Marks / Percentage', value: 'To be added' },
            { label: 'Marksheet & Certificate', value: 'Ready for upload' },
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
      ],
    },
    certifications: {
      titlePrefix: 'Certifi',
      titleAccent: 'cations',
      subtitle: 'My Learning & Training — Select any card to preview details',
      items: [
        {
          id: 'apll',
          title: 'APLL – Computer Education',
          issuer: 'APLL Educational Platform',
          summary:
            'Completed a computer training program alongside school education and gained practical knowledge in computer applications.',
          details:
            'Learned essential computer skills alongside school studies and earned an official APLL certificate. Certificate image can be attached directly in portfolio configuration.',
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
            'This section supports an interactive certificate image viewer as new verified credentials are earned.',
          isPlaceholder: true,
        },
      ],
      modalSlotTitle: 'Certificate Image Slot',
      modalSlotHint: 'Attach the verified certificate scan in configuration to display it here.',
    },
    experience: {
      titlePrefix: 'My',
      titleAccent: 'Experience',
      subtitle: 'What I Have Learned So Far',
      items: [
        {
          id: 'smart-value',
          organization: 'Smart Value Private Limited',
          role: 'Network Marketing Learning Journey',
          duration: 'Duration: ~6 Months',
          highlights: [
            'Learned the fundamentals of Network Marketing.',
            'Developed practical marketing and communication skills.',
            'Learned team building and foundational leadership.',
            'Improved public speaking and personal confidence.',
            'Gained practical experience collaborating with team members.',
          ],
        },
      ],
      otherTitle: 'Other Experiences',
      otherDescription:
        'Future internships, freelance collaborations, and academic experiences will be added here as my career grows.',
    },
    skills: {
      titlePrefix: 'My',
      titleAccent: 'Skills',
      subtitle: 'A Blend of Technical & Professional Skills',
      technicalPrefix: 'Technical',
      technicalAccent: 'Skills',
      professionalPrefix: 'Professional',
      professionalAccent: 'Skills',
      techCategories: {
        markup: 'Markup',
        styling: 'Styling',
        language: 'Language',
        typedJs: 'Typed JS',
        frontend: 'Frontend UI',
        designSystem: 'Design System',
        cloud: 'Cloud & Hosting',
        versionControl: 'Version Control',
        hosting: 'Code Platform',
        deployment: 'Deployment',
        editor: 'Code Editor',
      },
      professionalItems: [
        { icon: 'megaphone', name: 'Marketing', detail: 'Fundamentals & outreach' },
        { icon: 'message', name: 'Communication', detail: 'Clear, structured expression' },
        { icon: 'users', name: 'Team Building', detail: 'Collaborative group work' },
        { icon: 'award', name: 'Leadership', detail: 'Guiding & supporting peers' },
        { icon: 'mic', name: 'Public Speaking', detail: 'Confidence in presentation' },
        { icon: 'lightbulb', name: 'Problem Solving', detail: 'Practical digital thinking' },
      ],
    },
    projects: {
      titlePrefix: 'Featured',
      titleAccent: 'Projects',
      subtitle: 'Real web applications, educational platforms, and live GitHub repositories',
      allOnGithub: 'All on GitHub',
      categories: {
        All: 'All',
        'Educational Platform': 'Educational Platform',
        'Web Application': 'Web Application',
        'E-Commerce': 'E-Commerce',
        'Open Source': 'Open Source',
      },
      liveDemo: 'Live Demo',
      sourceCode: 'Source Code',
      githubCode: 'GitHub Code',
      emptyPrefix: 'No projects listed under this category yet.',
      showAll: 'Show All Projects',
      openSourceFallbackDesc: 'Public repository hosted on GitHub under SayanKumarPatra.',
      featured: {
        'bca-study-point': {
          name: 'BCA Study Point',
          description:
            'A digital study platform built for BCA students to browse structured learning resources and academic materials cleanly across devices.',
          highlights: [
            'Organized semester-wise study access',
            'Mobile-friendly reading and navigation',
            'Hosted cloud delivery for fast loading',
          ],
        },
        giftkart: {
          name: 'GiftKart',
          description:
            'A responsive e-commerce web interface focused on intuitive product browsing, category discovery, and smooth storefront interaction.',
          highlights: [
            'Responsive storefront layout',
            'Clean product presentation and navigation',
            'Component-driven frontend architecture',
          ],
        },
        'portfolio-website': {
          name: 'Personal Portfolio Website',
          description:
            'My live personal brand portfolio presenting my life story, education, projects, live GitHub repositories, multi-language support, and dual theme.',
          highlights: [
            'Complete personal storytelling and interactive timelines',
            'Live GitHub public repository integration',
            'Automated deployment with GitHub Actions and Firebase Hosting',
          ],
        },
      },
      modal: {
        keyFocus: 'Key Focus',
        technologies: 'Technologies',
        openLiveDemo: 'Open Live Demo',
        viewOnGithub: 'View on GitHub',
      },
    },
    achievements: {
      titlePrefix: 'My',
      titleAccent: 'Achievements',
      subtitle: 'Personal milestones, academic determination, and room for upcoming honors',
      items: [
        {
          id: 'roll-improvement',
          title: 'Overcoming Early Academic Transition (Roll 57 to 47)',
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
      ],
    },
    artisticJourney: {
      titlePrefix: 'My Drawing &',
      titleAccent: 'Artistic Journey',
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
      tabs: {
        artworks: 'Artwork Gallery',
        competitions: 'Competitions & Awards',
        certificates: 'Drawing Certificates',
      },
      mediumLabels: {
        All: 'All',
        'Pencil Sketch': 'Pencil Sketch',
        Painting: 'Painting',
        'Portrait & Illustration': 'Portrait & Illustration',
      },
      cardClickArtworkHint: 'Select to open full detail viewer',
      cardClickCertHint: 'Select to inspect full certificate viewer',
      artworkFramePrefix: 'Artwork Frame',
      certPhotoLabel: 'Drawing Certificate Photo',
      kindLabels: {
        artwork: 'Artwork',
        competition: 'Competition & Award',
        certificate: 'Drawing Certificate',
      },
      lightboxReadyTitle: 'Ready for Your High-Resolution Image',
      lightboxReadyDesc:
        'Add your photo inside public/assets/art/ and link imageUrl in portfolio configuration to display it here.',
      artworks: [
        {
          id: 'artwork-slot-1',
          title: 'Pencil Sketch Collection',
          medium: 'Pencil Sketch',
          year: 'Ready to add',
          description:
            'Space prepared for hand-drawn pencil sketches with full-resolution zoom and lightbox navigation.',
        },
        {
          id: 'artwork-slot-2',
          title: 'Painting Collection',
          medium: 'Painting',
          year: 'Ready to add',
          description:
            'Space prepared for watercolor, pastel, and acrylic paintings with clean gallery framing.',
        },
        {
          id: 'artwork-slot-3',
          title: 'Portrait & Illustration Studies',
          medium: 'Portrait & Illustration',
          year: 'Ready to add',
          description:
            'Space prepared for portraits, character art, and creative illustrations in the interactive gallery.',
        },
      ],
      competitions: [
        {
          id: 'comp-slot-1',
          eventTitle: 'Drawing Competition Participation',
          organizer: 'School / Regional Art Competition',
          recognition: 'Participation & Award Details — To be added',
          year: 'To be added',
          summary:
            'Dedicated entry for verified drawing competitions, organizer details, dates, and awards received.',
        },
        {
          id: 'comp-slot-2',
          eventTitle: 'Art Award & Recognition Showcase',
          organizer: 'Art & Painting Event',
          recognition: 'Award Photo & Details — To be added',
          year: 'To be added',
          summary:
            'Dedicated entry for trophy, medal, or recognition photographs viewable in full screen.',
        },
      ],
      certificates: [
        {
          id: 'draw-cert-slot-1',
          title: 'Drawing Competition Certificate',
          issuer: 'Organizer / Institution Name',
          year: 'To be added',
          details:
            'Upload verified drawing certificate photos to display them cleanly inside this certificate gallery and lightbox.',
        },
        {
          id: 'draw-cert-slot-2',
          title: 'Painting & Art Recognition Certificate',
          issuer: 'Art Organization / Event',
          year: 'To be added',
          details:
            'Add verified drawing and painting certificates—each card opens a high-resolution viewer with previous and next controls.',
        },
        {
          id: 'draw-cert-slot-3',
          title: 'Additional Art Certificates',
          issuer: 'Merit & Participation Gallery',
          year: 'To be added',
          details:
            'Expandable gallery grid ready to hold every verified drawing certificate across desktop and mobile.',
        },
      ],
    },
    vision: {
      titlePrefix: 'My',
      titleAccent: 'Vision',
      subtitle: 'Where I started, what I learned, who I am today, and where I want to go',
      pillars: [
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
    },
    contact: {
      titlePrefix: 'Contact',
      titleAccent: 'Me',
      subtitle: "Let's Connect & Collaborate",
      mobileLabel: 'Mobile',
      emailLabel: 'Email',
      addressLabel: 'Permanent Address',
      addressFormatted:
        'Village: Kanchichak, P.O: Jaigirchak, P.S: Moyna, District: Purba Medinipur, West Bengal, PIN: 721644',
      connectHeading: 'Connect With Me',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Project inquiry, collaboration, or greeting',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message here...',
        submitButton: 'Send Me a Message',
        errorMissing: 'Please fill in your full name, a valid email address, subject, and message.',
        readyText:
          'Your message is validated and ready. Open it in your email app to send directly to Sayan, or copy it below.',
        openEmailApp: 'Open in Email App',
        copyMessage: 'Copy Message',
        copied: 'Copied',
      },
    },
    footer: {
      bio: 'BCA Student (3rd Semester) at Eastern Institute for Integrated Learning in Management, Web Developer & lifelong learner from Purba Medinipur, West Bengal.',
      exploreHeading: 'Explore Journey',
      socialHeading: 'Social Profiles',
      copyright: 'Sayan Kumar Patra. All rights reserved.',
    },
  },

  bn: {
    common: {
      ownerFullName: 'সায়ন কুমার পাত্র',
      collegeName: 'ইস্টার্ন ইনস্টিটিউট ফর ইন্টিগ্রেটেড লার্নিং ইন ম্যানেজমেন্ট (EIILM)',
      degreeName: 'ব্যাচেলর অফ কম্পিউটার অ্যাপ্লিকেশনস (BCA)',
      semesterLabel: '৩য় সেমিস্টার',
      admissionYear: '২০২৫ (সম্ভাব্য)',
      switchToLight: 'লাইট থিম চালু করুন',
      switchToDark: 'ডার্ক থিম চালু করুন',
      selectLanguage: 'ভাষা নির্বাচন করুন',
      openMenu: 'নেভিগেশন মেনু খুলুন',
      closeMenu: 'নেভিগেশন মেনু বন্ধ করুন',
      backToTop: 'উপরে ফিরুন',
      close: 'বন্ধ করুন',
      previous: 'পূর্ববর্তী',
      next: 'পরবর্তী',
    },
    nav: {
      home: 'হোম',
      about: 'পরিচিতি',
      aboutFull: 'আমার পরিচিতি',
      story: 'গল্প',
      storyFull: 'আমার গল্প',
      education: 'শিক্ষা',
      results: 'পরীক্ষার ফলাফল',
      certifications: 'সার্টিফিকেট',
      experience: 'অভিজ্ঞতা',
      skills: 'দক্ষতা',
      projects: 'প্রজেক্ট',
      achievements: 'অর্জন',
      drawing: 'চিত্রকলা',
      drawingFull: 'চিত্রকলা ও শিল্পযাত্রা',
      vision: 'আমার লক্ষ্য',
      contact: 'যোগাযোগ',
      letsConnect: 'যোগাযোগ করুন',
    },
    hero: {
      badge: 'ফুল স্ট্যাক ডেভেলপার · কন্টেন্ট ক্রিয়েটর',
      headline: 'হাই, আমি সায়ন।',
      headlinePrefix: 'হাই, আমি',
      headlineAccent: 'সায়ন।',
      description:
        'আমি একজন ফুল স্ট্যাক ডেভেলপার, এআই-পাওয়ার্ড ভাইব কোডার, গ্রাফিক ডিজাইনার এবং কন্টেন্ট ক্রিয়েটর।',
      welcomePill: 'আমার পোর্টফোলিওতে স্বাগতম।',
      hireMe: 'কাজের জন্য যোগাযোগ',
      viewProjects: 'প্রজেক্ট দেখুন',
      soundOn: 'সাউন্ড চালু আছে',
      soundOff: 'সাউন্ড চালু করুন',
      replayVideo: 'আবার দেখুন',
      scrollDownPrompt: 'আরও জানতে নিচে স্ক্রল করুন',
      introVideoLabel: 'সায়ন কুমার পাত্রের পরিচিতি ভিডিও',
      playIntro: 'ভিডিও চালু করুন',
    },
    stats: {
      githubRepos: 'গিটহাব রিপোজিটরি',
      projects: 'প্রজেক্ট',
      featuredProjects: 'ফিচার্ড প্রজেক্ট',
      skills: 'দক্ষতা',
      degreeShort: 'বিসিএ',
      semester: '৩য় সেমিস্টার',
    },
    focusShowcase: {
      whatIDoPrefix: 'আমি যা',
      whatIDoAccent: 'করি',
      techStackPrefix: 'টেক',
      techStackAccent: 'স্ট্যাক',
      items: [
        { id: 'web-dev', label: 'ওয়েব ডেভেলপমেন্ট' },
        { id: 'full-stack', label: 'ফুল স্ট্যাক' },
        { id: 'ai-vibe', label: 'এআই ভাইব কোডিং' },
        { id: 'graphic-design', label: 'গ্রাফিক ডিজাইন' },
        { id: 'content', label: 'কন্টেন্ট ক্রিয়েশন' },
        { id: 'problem-solving', label: 'সমস্যা সমাধান' },
      ],
    },
    about: {
      titlePrefix: 'আমার',
      titleAccent: 'পরিচিতি',
      subtitle: 'আমার সম্পর্কে আরও জানুন',
      greeting: 'আমি সায়ন কুমার পাত্র',
      bio: 'পশ্চিমবঙ্গের পূর্ব মেদিনীপুর থেকে একজন বিসিএ শিক্ষার্থী, ওয়েব ডেভেলপার এবং আজীবন শিক্ষার্থী। আমি প্রযুক্তি, সৃজনশীল সমস্যা সমাধান এবং মানুষের কাজে লাগে এমন ডিজিটাল প্রোডাক্ট তৈরি করতে ভালোবাসি। আমার ব্যক্তিগত ও শিক্ষাজীবনের প্রতিটি ধাপ থেকে আমি প্রতিনিয়ত নতুন কিছু শিখে এগিয়ে চলছি। কোডিংয়ের পাশাপাশি আমি গ্রাফিক ডিজাইন, ভিডিও এডিটিং এবং আধুনিক ও সহজবোধ্য ইউজার ইন্টারফেস তৈরি করতে পছন্দ করি।',
      facts: [
        { key: 'from', label: 'নিবাস', value: 'পূর্ব মেদিনীপুর' },
        { key: 'education', label: 'শিক্ষাগত যোগ্যতা', value: 'বিসিএ (৩য় সেমিস্টার)' },
        {
          key: 'college',
          label: 'কলেজ',
          value: 'ইস্টার্ন ইনস্টিটিউট ফর ইন্টিগ্রেটেড লার্নিং ইন ম্যানেজমেন্ট',
        },
        { key: 'interest', label: 'আগ্রহের ক্ষেত্র', value: 'ওয়েব ডেভেলপমেন্ট, প্রযুক্তি ও শিক্ষা' },
      ],
      downloadCv: 'জীবনবৃত্তান্ত ডাউনলোড',
      readStory: 'আমার গল্প পড়ুন',
      getInTouch: 'যোগাযোগ করুন',
      cvPendingNote: 'পিডিএফ যুক্ত হলেই জীবনবৃত্তান্ত ডাউনলোড সক্রিয় হবে',
    },
    story: {
      titlePrefix: 'আমার',
      titleAccent: 'গল্প',
      subtitle: 'আমার জীবনযাত্রা — শিকড় থেকে স্বপ্নের পথে',
      chapters: [
        {
          id: 'roots',
          phase: 'অধ্যায় ০১ · শিকড়',
          title: 'আমার জন্ম ও শিকড়',
          summary: 'পশ্চিমবঙ্গের পূর্ব মেদিনীপুর জেলার কাঞ্চিচক গ্রামে আমার জন্ম ও বেড়ে ওঠা।',
          details:
            'কাঞ্চিচক গ্রামে বেড়ে ওঠা আমাকে সরলতা, ধৈর্য এবং মানুষের সঙ্গে মিলেমিশে কাজ করার মূল্যবোধ শিখিয়েছে, যা আজও আমার প্রতিটি কাজে অনুপ্রেরণা দেয়।',
        },
        {
          id: 'early-education',
          phase: 'অধ্যায় ০২ · প্রথম ধাপ',
          title: 'প্রাথমিক শিক্ষার শুরু',
          summary:
            'আইসিডিএস বিদ্যালয়ে প্রাক-প্রাথমিক শিক্ষা শুরু করি এবং কাঞ্চিচক প্রাথমিক বিদ্যালয়ে চতুর্থ শ্রেণি পর্যন্ত পড়াশোনা করি।',
          details:
            'আইসিডিএস কেন্দ্র থেকে আমার আনুষ্ঠানিক শিক্ষাজীবনের সূচনা হয় এবং কাঞ্চিচক প্রাথমিক বিদ্যালয়ে চতুর্থ শ্রেণি পর্যন্ত পড়ার মধ্য দিয়ে জানার আগ্রহ গড়ে ওঠে।',
        },
        {
          id: 'new-beginning',
          phase: 'অধ্যায় ০৩ · নতুন পরিবেশে মানিয়ে নেওয়া',
          title: 'একটি নতুন সূচনা',
          summary:
            'চতুর্থ শ্রেণির পর মামার বাড়িতে চলে যাই এবং জলচক নার্সারি স্কুলে পুনরায় চতুর্থ শ্রেণিতে ভর্তি হই।',
          details:
            'বয়সজনিত ভর্তির নিয়মের কারণে জলচক নার্সারি স্কুলে আবার চতুর্থ শ্রেণিতে ভর্তি হতে হয়। নতুন পরিবেশ, ইংরেজি ভাষা এবং একাধিক নতুন বিষয়ের সঙ্গে মানিয়ে নেওয়া শুরুতে বেশ কঠিন ছিল।',
        },
        {
          id: 'improvement',
          phase: 'অধ্যায় ০৪ · দৃঢ়তা ও উন্নতি',
          title: 'আমার উন্নতি (রোল ৫৭ থেকে ৪৭)',
          summary:
            'প্রথমে রোল নম্বর ৫৭ থাকলেও নিয়মিত পরিশ্রমের মাধ্যমে বার্ষিক পরীক্ষায় রোল নম্বর ৪৭-এ উন্নীত হই।',
          details:
            'প্রাথমিক বাধায় ভেঙে না পড়ে আমি প্রতিদিন নিয়মিত অনুশীলন চালিয়ে যাই। রোল ৫৭ থেকে ৪৭-এ উঠে আসা আমার আত্মবিশ্বাস ও অধ্যবসায়ের এক গুরুত্বপূর্ণ মোড় ছিল।',
        },
        {
          id: 'school-years',
          phase: 'অধ্যায় ০৫ · বিদ্যালয় জীবন',
          title: 'জলচক নাতেশ্বরী নেতাজী বিদ্যানিকেতন',
          summary:
            'পঞ্চম থেকে দ্বাদশ শ্রেণি পর্যন্ত এখানেই পড়াশোনা করে মাধ্যমিক ও উচ্চমাধ্যমিক (বিজ্ঞান বিভাগ, গণিত ব্যতীত) সম্পন্ন করি।',
          details:
            'জলচক নাতেশ্বরী নেতাজী বিদ্যানিকেতনে দীর্ঘ আট বছরে আমি মাধ্যমিক (দশম শ্রেণি) এবং উচ্চমাধ্যমিক (একাদশ-দ্বাদশ শ্রেণি, গণিত ছাড়া বিজ্ঞান বিভাগ) সাফল্যের সঙ্গে সম্পন্ন করি।',
        },
        {
          id: 'beyond-school',
          phase: 'অধ্যায় ০৬ · বাস্তব দক্ষতা অর্জন',
          title: 'পাঠ্যবইয়ের বাইরে শেখা',
          summary:
            'এপিএলএল থেকে কম্পিউটার শিক্ষার সার্টিফিকেট অর্জন করি এবং স্মার্ট ভ্যালু প্রাইভেট লিমিটেডে প্রায় ৬ মাস দলগত কাজ ও যোগাযোগ দক্ষতা শিখি।',
          details:
            'স্কুলের পড়াশোনার পাশাপাশি এপিএলএল কম্পিউটার এডুকেশনে ব্যবহারিক কম্পিউটার দক্ষতা অর্জন করি এবং স্মার্ট ভ্যালু প্রাইভেট লিমিটেডে প্রায় ছয় মাস নেটওয়ার্ক মার্কেটিং, যোগাযোগ, বক্তৃতা ও দলগত কাজের বাস্তব অভিজ্ঞতা লাভ করি।',
        },
        {
          id: 'college-today',
          phase: 'অধ্যায় ০৭ · বর্তমান অধ্যায়',
          title: 'ইআইআইএলএম-এ বিসিএ যাত্রা',
          summary:
            'বর্তমানে ইস্টার্ন ইনস্টিটিউট ফর ইন্টিগ্রেটেড লার্নিং ইন ম্যানেজমেন্টে বিসিএ (৩য় সেমিস্টার) অধ্যয়নরত।',
          details:
            'ভর্তির বছর: ২০২৫ (সম্ভাব্য)। বর্তমানে প্রাতিষ্ঠানিক বিসিএ শিক্ষার পাশাপাশি ওয়েব ডেভেলপমেন্ট, শিক্ষামূলক প্ল্যাটফর্ম এবং আধুনিক ওয়েব অ্যাপ্লিকেশন নির্মাণে কাজ করছি।',
        },
      ],
    },
    education: {
      titlePrefix: 'আমার',
      titleAccent: 'শিক্ষাজীবন',
      subtitle: 'আমার প্রাতিষ্ঠানিক শিক্ষার ধারাবাহিক যাত্রা',
      timeline: [
        {
          id: 'icds',
          institution: 'আইসিডিএস বিদ্যালয়',
          level: 'প্রাক-প্রাথমিক শিক্ষা',
          details: 'কাঞ্চিচকে শৈশবের প্রথম আনুষ্ঠানিক শিক্ষার হাতেখড়ি।',
        },
        {
          id: 'kanchichak-primary',
          institution: 'কাঞ্চিচক প্রাথমিক বিদ্যালয়',
          level: 'প্রাথমিক শিক্ষা — চতুর্থ শ্রেণি পর্যন্ত',
          details: 'পূর্ব মেদিনীপুরের কাঞ্চিচকে প্রাথমিক বিদ্যালয়ের শিক্ষা সম্পন্ন করি।',
        },
        {
          id: 'jalchak-nursery',
          institution: 'জলচক নার্সারি স্কুল',
          level: 'চতুর্থ শ্রেণি (পুনঃভর্তি) · রোল ৫৭ থেকে ৪৭',
          details:
            'বয়সজনিত নিয়মের কারণে পুনরায় চতুর্থ শ্রেণিতে ভর্তি হয়ে নিয়মিত পরিশ্রমে ইংরেজি ও নতুন বিষয়গুলোতে উল্লেখযোগ্য উন্নতি করি।',
        },
        {
          id: 'jalchak-nateswari',
          institution: 'জলচক নাতেশ্বরী নেতাজী বিদ্যানিকেতন',
          level: 'পঞ্চম থেকে দ্বাদশ শ্রেণি (মাধ্যমিক ও উচ্চমাধ্যমিক)',
          details:
            'বিজ্ঞান বিভাগ (গণিত ব্যতীত)। বিস্তারিত মার্কশিট ও সার্টিফিকেট যথাসময়ে যুক্ত করা হবে।',
        },
        {
          id: 'eiilm-bca',
          institution: 'ইস্টার্ন ইনস্টিটিউট ফর ইন্টিগ্রেটেড লার্নিং ইন ম্যানেজমেন্ট',
          level: 'ব্যাচেলর অফ কম্পিউটার অ্যাপ্লিকেশনস (বিসিএ)',
          details: 'ভর্তির বছর: ২০২৫ (সম্ভাব্য) · বর্তমানে ৩য় সেমিস্টারে অধ্যয়নরত।',
          status: 'বর্তমানে অধ্যয়নরত',
        },
      ],
      collegeHubKicker: 'বর্তমান কলেজ জীবন',
      collegeHubMeta: 'ব্যাচেলর অফ কম্পিউটার অ্যাপ্লিকেশনস (বিসিএ) · ৩য় সেমিস্টার · ভর্তি: ২০২৫ (সম্ভাব্য)',
      slots: [
        { title: 'কলেজের আলোকচিত্র', note: 'ক্যাম্পাস ও বিসিএ জীবনের স্মৃতি — যুক্ত করার জন্য প্রস্তুত' },
        { title: 'একাডেমিক নথি', note: 'সেমিস্টারের মার্কশিট — যুক্ত করার জন্য প্রস্তুত' },
        { title: 'সার্টিফিকেট ও অর্জন', note: 'সেমিনার, কর্মশালা ও পুরস্কার — যুক্ত করার জন্য প্রস্তুত' },
      ],
    },
    results: {
      titlePrefix: 'একাডেমিক',
      titleAccent: 'ফলাফল',
      subtitle: 'পরীক্ষার ফলাফল — যাচাইকৃত নথি প্রকাশ অনুযায়ী হালনাগাদ করা হবে',
      items: [
        {
          id: 'secondary-10',
          level: 'মাধ্যমিক (দশম শ্রেণি)',
          institution: 'জলচক নাতেশ্বরী নেতাজী বিদ্যানিকেতন',
          rows: [
            { label: 'নম্বর / শতাংশ', value: 'শীঘ্রই যুক্ত হবে' },
            { label: 'মার্কশিট ও সার্টিফিকেট', value: 'আপলোডের জন্য প্রস্তুত' },
          ],
        },
        {
          id: 'higher-secondary-12',
          level: 'উচ্চমাধ্যমিক (দ্বাদশ শ্রেণি)',
          institution: 'জলচক নাতেশ্বরী নেতাজী বিদ্যানিকেতন',
          stream: 'বিজ্ঞান বিভাগ (গণিত ব্যতীত)',
          rows: [
            { label: 'নম্বর / শতাংশ', value: 'শীঘ্রই যুক্ত হবে' },
            { label: 'মার্কশিট ও সার্টিফিকেট', value: 'আপলোডের জন্য প্রস্তুত' },
          ],
        },
        {
          id: 'bca-semesters',
          level: 'বিসিএ (সেমিস্টার ভিত্তিক)',
          institution: 'ইস্টার্ন ইনস্টিটিউট ফর ইন্টিগ্রেটেড লার্নিং ইন ম্যানেজমেন্ট',
          stream: 'ভর্তির বছর: ২০২৫ (সম্ভাব্য)',
          rows: [
            { label: '১ম সেমিস্টার', value: 'শীঘ্রই যুক্ত হবে' },
            { label: '২য় সেমিস্টার', value: 'শীঘ্রই যুক্ত হবে' },
            { label: '৩য় সেমিস্টার', value: 'বর্তমানে চলমান', isOngoing: true },
          ],
        },
      ],
    },
    certifications: {
      titlePrefix: 'প্রশিক্ষণ ও',
      titleAccent: 'সার্টিফিকেট',
      subtitle: 'আমার প্রশিক্ষণ ও শিক্ষাজীবনের সনদ — বিস্তারিত দেখতে যেকোনো কার্ডে ক্লিক করুন',
      items: [
        {
          id: 'apll',
          title: 'এপিএলএল – কম্পিউটার এডুকেশন',
          issuer: 'এপিএলএল শিক্ষামূলক প্ল্যাটফর্ম',
          summary:
            'বিদ্যালয়ের পড়াশোনার পাশাপাশি কম্পিউটার প্রশিক্ষণ কোর্স সম্পন্ন করে কম্পিউটার অ্যাপ্লিকেশনে বাস্তব দক্ষতা অর্জন করেছি।',
          details:
            'স্কুল জীবনের পাশাপাশি মৌলিক ও ব্যবহারিক কম্পিউটার দক্ষতা অর্জন করে এপিএলএল থেকে সনদ লাভ করেছি। সার্টিফিকেটের ছবি কনফিগারেশনে যুক্ত করলে এখানে প্রদর্শিত হবে।',
        },
        {
          id: 'smart-value-learning',
          title: 'স্মার্ট ভ্যালু প্রাইভেট লিমিটেড',
          issuer: 'ব্যবহারিক শিক্ষা ও দক্ষতা উন্নয়ন (~৬ মাস)',
          summary:
            'প্রায় ৬ মাসের শেখার যাত্রায় নেটওয়ার্ক মার্কেটিং-এর মৌলিক ধারণা, যোগাযোগ দক্ষতা এবং টিম বিল্ডিং শিখেছি।',
          details:
            'দলের সদস্যদের সঙ্গে সরাসরি কাজ করে যোগাযোগ, জনসম্মুখে কথা বলার আত্মবিশ্বাস এবং সহযোগিতামূলক নেতৃত্বের অভিজ্ঞতা অর্জন করেছি।',
        },
        {
          id: 'other-certificates',
          title: 'অন্যান্য সার্টিফিকেট',
          issuer: 'ভবিষ্যৎ একাডেমিক ও প্রযুক্তিগত সনদ',
          summary:
            'আগামী বিসিএ কর্মশালা, ওয়েব ডেভেলপমেন্ট কোর্স এবং অন্যান্য যাচাইকৃত সনদ এখানে যুক্ত করা হবে।',
          details:
            'নতুন সার্টিফিকেট অর্জিত হলেই এই অংশে ছবিসহ বিস্তারিত গ্যালারি যুক্ত করা যাবে।',
          isPlaceholder: true,
        },
      ],
      modalSlotTitle: 'সার্টিফিকেট ছবির স্থান',
      modalSlotHint: 'যাচাইকৃত সার্টিফিকেটের ছবি যুক্ত করলে সেটি এখানে পূর্ণ আকারে দেখা যাবে।',
    },
    experience: {
      titlePrefix: 'আমার',
      titleAccent: 'অভিজ্ঞতা',
      subtitle: 'এখন পর্যন্ত বাস্তব অভিজ্ঞতা থেকে যা শিখেছি',
      items: [
        {
          id: 'smart-value',
          organization: 'স্মার্ট ভ্যালু প্রাইভেট লিমিটেড',
          role: 'নেটওয়ার্ক মার্কেটিং শেখার যাত্রা',
          duration: 'সময়কাল: ~৬ মাস',
          highlights: [
            'নেটওয়ার্ক মার্কেটিং-এর মৌলিক নীতিগুলো শিখেছি।',
            'বাস্তবমুখী মার্কেটিং এবং কার্যকর যোগাযোগ দক্ষতা উন্নত করেছি।',
            'টিম বিল্ডিং এবং প্রাথমিক নেতৃত্বের গুণাবলি আয়ত্ত করেছি।',
            'জনসম্মুখে উপস্থাপনা এবং ব্যক্তিগত আত্মবিশ্বাস বাড়িয়েছি।',
            'দলের সদস্যদের সঙ্গে সমন্বয় করে কাজ করার বাস্তব অভিজ্ঞতা অর্জন করেছি।',
          ],
        },
      ],
      otherTitle: 'অন্যান্য অভিজ্ঞতা',
      otherDescription:
        'ভবিষ্যৎ ইন্টার্নশিপ, ফ্রিল্যান্সিং সহযোগিতা এবং একাডেমিক অভিজ্ঞতাগুলো পর্যায়ক্রমে এখানে যুক্ত করা হবে।',
    },
    skills: {
      titlePrefix: 'আমার',
      titleAccent: 'দক্ষতা',
      subtitle: 'প্রযুক্তিগত ও পেশাদার দক্ষতার সমন্বয়',
      technicalPrefix: 'প্রযুক্তিগত',
      technicalAccent: 'দক্ষতা',
      professionalPrefix: 'পেশাদার',
      professionalAccent: 'দক্ষতা',
      techCategories: {
        markup: 'মার্কআপ',
        styling: 'স্টাইলিং',
        language: 'প্রোগ্রামিং ভাষা',
        typedJs: 'টাইপড জাভাস্ক্রিপ্ট',
        frontend: 'ফ্রন্টএন্ড ইউআই',
        designSystem: 'ডিজাইন সিস্টেম',
        cloud: 'ক্লাউড ও হোস্টিং',
        versionControl: 'ভার্সন কন্ট্রোল',
        hosting: 'কোড প্ল্যাটফর্ম',
        deployment: 'ডিপ্লয়মেন্ট',
        editor: 'কোড এডিটর',
      },
      professionalItems: [
        { icon: 'megaphone', name: 'মার্কেটিং', detail: 'মৌলিক ধারণা ও প্রচার' },
        { icon: 'message', name: 'যোগাযোগ দক্ষতা', detail: 'স্পষ্ট ও গোছানো উপস্থাপনা' },
        { icon: 'users', name: 'টিম বিল্ডিং', detail: 'দলগতভাবে সমন্বিত কাজ' },
        { icon: 'award', name: 'নেতৃত্ব', detail: 'সহকর্মীদের দিকনির্দেশনা ও সহায়তা' },
        { icon: 'mic', name: 'পাবলিক স্পিকিং', detail: 'আত্মবিশ্বাসের সঙ্গে বক্তব্য উপস্থাপন' },
        { icon: 'lightbulb', name: 'সমস্যা সমাধান', detail: 'বাস্তবসম্মত ডিজিটাল চিন্তাভাবনা' },
      ],
    },
    projects: {
      titlePrefix: 'উল্লেখযোগ্য',
      titleAccent: 'প্রজেক্টসমূহ',
      subtitle: 'বাস্তব ওয়েব অ্যাপ্লিকেশন, শিক্ষামূলক প্ল্যাটফর্ম এবং লাইভ গিটহাব রিপোজিটরি',
      allOnGithub: 'গিটহাবে সব দেখুন',
      categories: {
        All: 'সবগুলো',
        'Educational Platform': 'শিক্ষামূলক প্ল্যাটফর্ম',
        'Web Application': 'ওয়েব অ্যাপ্লিকেশন',
        'E-Commerce': 'ই-কমার্স',
        'Open Source': 'ওপেন সোর্স',
      },
      liveDemo: 'লাইভ ডেমো',
      sourceCode: 'সোর্স কোড',
      githubCode: 'গিটহাব কোড',
      emptyPrefix: 'এই বিভাগে এখনো কোনো প্রজেক্ট যুক্ত হয়নি।',
      showAll: 'সব প্রজেক্ট দেখুন',
      openSourceFallbackDesc: 'SayanKumarPatra অ্যাকাউন্টে প্রকাশিত ওপেন সোর্স গিটহাব রিপোজিটরি।',
      featured: {
        'bca-study-point': {
          name: 'বিসিএ স্টাডি পয়েন্ট',
          description:
            'বিসিএ শিক্ষার্থীদের জন্য নির্মিত একটি ডিজিটাল শিক্ষামূলক প্ল্যাটফর্ম, যেখানে সেমিস্টারভিত্তিক পড়াশোনার উপকরণ সহজে পড়া যায়।',
          highlights: [
            'সেমিস্টার অনুযায়ী গোছানো পাঠ্য উপকরণ',
            'মোবাইল ও ডেস্কটপ-বান্ধব পাঠ অভিজ্ঞতা',
            'দ্রুত লোডিংয়ের জন্য ক্লাউড হোস্টিং',
          ],
        },
        giftkart: {
          name: 'গিফটকার্ট',
          description:
            'সহজ পণ্য খোঁজা, ক্যাটাগরি নির্বাচন এবং মসৃণ স্টোরফ্রন্ট অভিজ্ঞতার জন্য নির্মিত একটি রেসপন্সিভ ই-কমার্স ওয়েব ইন্টারফেস।',
          highlights: [
            'সম্পূর্ণ রেসপন্সিভ স্টোরফ্রন্ট লেআউট',
            'পরিচ্ছন্ন পণ্য প্রদর্শন ও নেভিগেশন',
            'কম্পোনেন্ট-ভিত্তিক আধুনিক ফ্রন্টএন্ড কাঠামো',
          ],
        },
        'portfolio-website': {
          name: 'ব্যক্তিগত পোর্টফোলিও ওয়েবসাইট',
          description:
            'আমার জীবনযাত্রা, শিক্ষা, দক্ষতা, প্রজেক্ট, লাইভ গিটহাব রিপোজিটরি, বহুভাষিক সমর্থন এবং ডার্ক ও লাইট থিমসহ ব্যক্তিগত ব্র্যান্ড ওয়েবসাইট।',
          highlights: [
            'সম্পূর্ণ ব্যক্তিগত জীবনগল্প ও ইন্টারেক্টিভ টাইমলাইন',
            'লাইভ গিটহাব পাবলিক রিপোজিটরি সংযুক্তি',
            'গিটহাব অ্যাকশনস ও ফায়ারবেস হোস্টিংয়ে স্বয়ংক্রিয় ডিপ্লয়মেন্ট',
          ],
        },
      },
      modal: {
        keyFocus: 'মূল বৈশিষ্ট্য',
        technologies: 'ব্যবহৃত প্রযুক্তি',
        openLiveDemo: 'লাইভ ডেমো দেখুন',
        viewOnGithub: 'গিটহাবে দেখুন',
      },
    },
    achievements: {
      titlePrefix: 'আমার',
      titleAccent: 'অর্জনসমূহ',
      subtitle: 'ব্যক্তিগত মাইলফলক, একাডেমিক অধ্যবসায় এবং আগামী সম্মানের প্রস্তুতি',
      items: [
        {
          id: 'roll-improvement',
          title: 'প্রাথমিক শিক্ষায় দৃঢ় উন্নতি (রোল ৫৭ থেকে ৪৭)',
          context: 'জলচক নার্সারি স্কুল · চতুর্থ শ্রেণি',
          description:
            'নতুন বিদ্যালয়ের পরিবেশে ইংরেজি ও অন্যান্য বিষয়ের প্রাথমিক বাধা কাটিয়ে প্রতিদিন নিয়মিত অনুশীলনের মাধ্যমে রোল নম্বর ৫৭ থেকে ৪৭-এ উন্নীত হই।',
        },
        {
          id: 'apll-cert-milestone',
          title: 'এপিএলএল কম্পিউটার এডুকেশন সার্টিফিকেট',
          context: 'বিদ্যালয় শিক্ষার পাশাপাশি',
          description:
            'নিয়মিত স্কুলের পড়াশোনার পাশাপাশি কাঠামোবদ্ধ কম্পিউটার প্রশিক্ষণ সম্পন্ন করে প্রাথমিক প্রযুক্তিগত ভিত্তি গড়ে তুলি।',
        },
        {
          id: 'future-milestones',
          title: 'আগামী একাডেমিক ও প্রজেক্ট মাইলফলক',
          context: 'বিসিএ যাত্রা ও ভবিষ্যৎ সম্মাননা',
          description:
            'ভবিষ্যতে অর্জিত কলেজের আলোকচিত্র, পুরস্কার, হ্যাকাথন সনদ এবং অন্যান্য সাফল্য এখানে তুলে ধরা হবে।',
          isPlaceholder: true,
        },
      ],
    },
    artisticJourney: {
      titlePrefix: 'আমার চিত্রকলা ও',
      titleAccent: 'শিল্পযাত্রা',
      subtitle: 'অঙ্কন, রঙের কাজ এবং সৃজনশীল প্রকাশের মাধ্যমে আমার শিল্পচর্চা',
      intro:
        'কোডিং এবং প্রাতিষ্ঠানিক শিক্ষার বাইরেও ছবি আঁকা ও রঙের কাজ আমার সৃজনশীল প্রকাশের এক প্রিয় মাধ্যম—যা আমার পর্যবেক্ষণ ক্ষমতা, ধৈর্য, রঙের সামঞ্জস্যবোধ এবং ভিজ্যুয়াল কম্পোজিশনকে সমৃদ্ধ করেছে এবং আমার ইউআই/ইউএক্স ডিজাইনেও অনুপ্রেরণা জোগায়।',
      highlights: [
        {
          title: 'ড্রয়িং ও স্কেচিং',
          detail: 'হাতে আঁকা ছবি, রেখাচিত্র, শেডিং এবং পর্যবেক্ষণভিত্তিক স্কেচ।',
        },
        {
          title: 'পেইন্টিং ও রঙের ব্যবহার',
          detail: 'রঙের সুষম সমন্বয়, তুলির কাজ এবং দৃশ্যমান গল্পবলা।',
        },
        {
          title: 'প্রতিযোগিতা ও সার্টিফিকেট',
          detail: 'বিভিন্ন অঙ্কন প্রতিযোগিতায় অংশগ্রহণ, পুরস্কার এবং যাচাইকৃত সার্টিফিকেট।',
        },
      ],
      tabs: {
        artworks: 'আঁকা ছবির গ্যালারি',
        competitions: 'প্রতিযোগিতা ও পুরস্কার',
        certificates: 'অঙ্কন সার্টিফিকেট',
      },
      mediumLabels: {
        All: 'সবগুলো',
        'Pencil Sketch': 'পেন্সিল স্কেচ',
        Painting: 'পেইন্টিং',
        'Portrait & Illustration': 'পোর্ট্রেট ও ইলাস্ট্রেশন',
      },
      cardClickArtworkHint: 'বিস্তারিত দেখতে ক্লিক করুন',
      cardClickCertHint: 'সার্টিফিকেটটি পূর্ণ আকারে দেখতে ক্লিক করুন',
      artworkFramePrefix: 'ছবির ফ্রেম',
      certPhotoLabel: 'অঙ্কন সার্টিফিকেটের ছবি',
      kindLabels: {
        artwork: 'আঁকা ছবি',
        competition: 'প্রতিযোগিতা ও পুরস্কার',
        certificate: 'অঙ্কন সার্টিফিকেট',
      },
      lightboxReadyTitle: 'আপনার উচ্চমানের ছবির জন্য প্রস্তুত',
      lightboxReadyDesc:
        'আপনার আসল ছবি বা সার্টিফিকেট ফাইলটি public/assets/art/ ফোল্ডারে যুক্ত করে কনফিগারেশনে লিংক দিলেই এখানে প্রদর্শিত হবে।',
      artworks: [
        {
          id: 'artwork-slot-1',
          title: 'পেন্সিল স্কেচ সংগ্রহ',
          medium: 'Pencil Sketch',
          year: 'যুক্ত করার জন্য প্রস্তুত',
          description:
            'হাতে আঁকা পেন্সিল স্কেচগুলো উচ্চ রেজোলিউশন ও লাইটবক্স ভিউসহ প্রদর্শনের জন্য নির্ধারিত স্থান।',
        },
        {
          id: 'artwork-slot-2',
          title: 'পেইন্টিং সংগ্রহ',
          medium: 'Painting',
          year: 'যুক্ত করার জন্য প্রস্তুত',
          description:
            'জলরঙ, প্যাস্টেল বা অ্যাক্রিলিক পেইন্টিংগুলো পরিচ্ছন্ন গ্যালারি ফ্রেমে সাজানোর স্থান।',
        },
        {
          id: 'artwork-slot-3',
          title: 'পোর্ট্রেট ও ইলাস্ট্রেশন',
          medium: 'Portrait & Illustration',
          year: 'যুক্ত করার জন্য প্রস্তুত',
          description:
            'পোর্ট্রেট অঙ্কন এবং সৃজনশীল ইলাস্ট্রেশন যুক্ত করে গ্যালারি সমৃদ্ধ করার স্থান।',
        },
      ],
      competitions: [
        {
          id: 'comp-slot-1',
          eventTitle: 'অঙ্কন প্রতিযোগিতায় অংশগ্রহণ',
          organizer: 'বিদ্যালয় / আঞ্চলিক চিত্রাঙ্কন প্রতিযোগিতা',
          recognition: 'অংশগ্রহণ ও পুরস্কারের বিবরণ — শীঘ্রই যুক্ত হবে',
          year: 'শীঘ্রই যুক্ত হবে',
          summary:
            'অংশগ্রহণকৃত বিভিন্ন অঙ্কন প্রতিযোগিতার নাম, আয়োজক প্রতিষ্ঠান, তারিখ এবং অর্জিত পুরস্কারের তথ্য এখানে সংরক্ষিত থাকবে।',
        },
        {
          id: 'comp-slot-2',
          eventTitle: 'পুরস্কার ও সম্মাননা প্রদর্শনী',
          organizer: 'চিত্রকলা ও অঙ্কন অনুষ্ঠান',
          recognition: 'পুরস্কারের ছবি ও বিবরণ — শীঘ্রই যুক্ত হবে',
          year: 'শীঘ্রই যুক্ত হবে',
          summary:
            'ট্রফি, পদক বা মঞ্চে সম্মাননা গ্রহণের ছবিগুলো এখানে পূর্ণ-স্ক্রিন ভিউয়ারে দেখার ব্যবস্থা থাকবে।',
        },
      ],
      certificates: [
        {
          id: 'draw-cert-slot-1',
          title: 'অঙ্কন প্রতিযোগিতার সার্টিফিকেট',
          issuer: 'আয়োজক / প্রতিষ্ঠানের নাম',
          year: 'শীঘ্রই যুক্ত হবে',
          details:
            'আপনার অঙ্কন সার্টিফিকেটের ছবি যুক্ত করলে সেটি এই গ্যালারি এবং ফুল-স্ক্রিন ভিউয়ারে পরিষ্কারভাবে দেখা যাবে।',
        },
        {
          id: 'draw-cert-slot-2',
          title: 'পেইন্টিং ও শিল্প সম্মাননা সনদ',
          issuer: 'শিল্প সংস্থা / অনুষ্ঠান',
          year: 'শীঘ্রই যুক্ত হবে',
          details:
            'অর্জিত সমস্ত অঙ্কন ও পেইন্টিং সার্টিফিকেট এখানে যুক্ত করা যাবে এবং প্রতিটি কার্ড থেকে পূর্ববর্তী ও পরবর্তী সনদ দেখা যাবে।',
        },
        {
          id: 'draw-cert-slot-3',
          title: 'অতিরিক্ত অঙ্কন সার্টিফিকেট',
          issuer: 'মেধা ও অংশগ্রহণ গ্যালারি',
          year: 'শীঘ্রই যুক্ত হবে',
          details:
            'ডেস্কটপ ও মোবাইল উভয় স্ক্রিনে সামঞ্জস্য রেখে যত খুশি অঙ্কন সার্টিফিকেট এখানে যুক্ত করা যাবে।',
        },
      ],
    },
    vision: {
      titlePrefix: 'আমার',
      titleAccent: 'লক্ষ্য',
      subtitle: 'কোথা থেকে শুরু করেছি, কী শিখেছি, আজ আমি কোথায় এবং আগামীতে কোথায় পৌঁছাতে চাই',
      pillars: [
        {
          step: 'আমার শুরু',
          title: 'বিনয় ও অধ্যবসায়ের ভিত্তি',
          text: 'কাঞ্চিচক গ্রামের আইসিডিএস বিদ্যালয় থেকে প্রাথমিক শিক্ষার বাধা অতিক্রম করা পর্যন্ত আমার শিকড় আমাকে মনে করিয়ে দেয়—নিয়মিত পরিশ্রমই ভাগ্য বদলায়।',
        },
        {
          step: 'বর্তমান অবস্থান',
          title: 'বিসিএ শিক্ষার্থী ও নির্মাতা',
          text: 'বর্তমানে ইআইআইএলএম-এ বিসিএ (৩য় সেমিস্টার) পড়ার পাশাপাশি সক্রিয়ভাবে আধুনিক ওয়েব অ্যাপ্লিকেশন ও শিক্ষামূলক প্ল্যাটফর্ম তৈরি করছি।',
        },
        {
          step: 'ভবিষ্যৎ লক্ষ্য',
          title: 'অর্থবহ ডিজিটাল প্রভাব তৈরি',
          text: 'আমার লক্ষ্য একজন দক্ষ সফটওয়্যার ইঞ্জিনিয়ার হিসেবে গড়ে ওঠা, যিনি শিক্ষার্থী, শিক্ষক এবং সমাজের জন্য সহজলভ্য ও উপকারী ডিজিটাল পণ্য তৈরি করবেন।',
        },
      ],
    },
    contact: {
      titlePrefix: 'যোগাযোগ',
      titleAccent: 'করুন',
      subtitle: 'আলোচনা ও নতুন কাজের জন্য সংযুক্ত হোন',
      mobileLabel: 'মোবাইল নম্বর',
      emailLabel: 'ইমেইল ঠিকানা',
      addressLabel: 'স্থায়ী ঠিকানা',
      addressFormatted:
        'গ্রাম: কাঞ্চিচক, ডাকঘর: জায়গীরচক, থানা: ময়না, জেলা: পূর্ব মেদিনীপুর, পশ্চিমবঙ্গ, পিন: ৭২১৬৪৪',
      connectHeading: 'সোশ্যাল মিডিয়ায় যুক্ত হোন',
      form: {
        nameLabel: 'পূর্ণ নাম',
        namePlaceholder: 'আপনার পূর্ণ নাম লিখুন',
        emailLabel: 'ইমেইল ঠিকানা',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'বিষয়',
        subjectPlaceholder: 'প্রজেক্ট, সহযোগিতা বা শুভেচ্ছা বার্তা',
        messageLabel: 'বার্তা',
        messagePlaceholder: 'আপনার বার্তা এখানে লিখুন...',
        submitButton: 'বার্তা পাঠান',
        errorMissing: 'অনুগ্রহ করে আপনার নাম, সঠিক ইমেইল ঠিকানা, বিষয় এবং বার্তা পূরণ করুন।',
        readyText:
          'আপনার বার্তাটি প্রস্তুত। সরাসরি সায়নকে পাঠাতে আপনার ইমেইল অ্যাপে খুলুন অথবা নিচে থেকে বার্তাটি কপি করুন।',
        openEmailApp: 'ইমেইল অ্যাপে খুলুন',
        copyMessage: 'বার্তা কপি করুন',
        copied: 'কপি হয়েছে',
      },
    },
    footer: {
      bio: 'পশ্চিমবঙ্গের পূর্ব মেদিনীপুর থেকে ইস্টার্ন ইনস্টিটিউট ফর ইন্টিগ্রেটেড লার্নিং ইন ম্যানেজমেন্টের বিসিএ (৩য় সেমিস্টার) শিক্ষার্থী, ওয়েব ডেভেলপার ও আজীবন শিক্ষার্থী।',
      exploreHeading: 'দ্রুত নেভিগেশন',
      socialHeading: 'সোশ্যাল প্রোফাইল',
      copyright: 'সায়ন কুমার পাত্র। সর্বস্বত্ব সংরক্ষিত।',
    },
  },

  hi: {
    common: {
      ownerFullName: 'सायन कुमार पात्र',
      collegeName: 'ईस्टर्न इंस्टीट्यूट फॉर इंटीग्रेटेड लर्निंग इन मैनेजमेंट (EIILM)',
      degreeName: 'बैचलर ऑफ कंप्यूटर एप्लीकेशन्स (BCA)',
      semesterLabel: 'तीसरा सेमेस्टर',
      admissionYear: '2025 (संभावित)',
      switchToLight: 'लाइट थीम चालू करें',
      switchToDark: 'डार्क थीम चालू करें',
      selectLanguage: 'भाषा चुनें',
      openMenu: 'नेविगेशन मेन्यू खोलें',
      closeMenu: 'नेविगेशन मेन्यू बंद करें',
      backToTop: 'शीर्ष पर लौटें',
      close: 'बंद करें',
      previous: 'पिछला',
      next: 'अगला',
    },
    nav: {
      home: 'होम',
      about: 'परिचय',
      aboutFull: 'मेरे बारे में',
      story: 'कहानी',
      storyFull: 'मेरी कहानी',
      education: 'शिक्षा',
      results: 'शैक्षणिक परिणाम',
      certifications: 'प्रमाणपत्र',
      experience: 'अनुभव',
      skills: 'कौशल',
      projects: 'प्रोजेक्ट्स',
      achievements: 'उपलब्धियां',
      drawing: 'चित्रकला',
      drawingFull: 'चित्रकला एवं कला यात्रा',
      vision: 'मेरा लक्ष्य',
      contact: 'संपर्क',
      letsConnect: 'संपर्क करें',
    },
    hero: {
      badge: 'फुल स्टैक डेवलपर · कंटेंट क्रिएटर',
      headline: 'नमस्ते, मैं सायन हूँ।',
      headlinePrefix: 'नमस्ते, मैं',
      headlineAccent: 'सायन हूँ।',
      description:
        'मैं एक फुल स्टैक डेवलपर, एआई-पावर्ड वाइब कोडर, ग्राफिक डिज़ाइनर और कंटेंट क्रिएटर हूँ।',
      welcomePill: 'मेरे पोर्टफोलियो में आपका स्वागत है।',
      hireMe: 'मुझसे जुड़ें',
      viewProjects: 'प्रोजेक्ट्स देखें',
      soundOn: 'आवाज़ चालू है',
      soundOff: 'आवाज़ चालू करें',
      replayVideo: 'फिर से देखें',
      scrollDownPrompt: 'आगे देखने के लिए नीचे स्क्रॉल करें',
      introVideoLabel: 'सायन कुमार पात्र का परिचय वीडियो',
      playIntro: 'परिचय चलाएं',
    },
    stats: {
      githubRepos: 'गिटहब रिपॉजिटरी',
      projects: 'प्रोजेक्ट्स',
      featuredProjects: 'प्रमुख प्रोजेक्ट्स',
      skills: 'कौशल',
      degreeShort: 'बीसीए',
      semester: 'तीसरा सेमेस्टर',
    },
    focusShowcase: {
      whatIDoPrefix: 'मैं क्या',
      whatIDoAccent: 'करता हूँ',
      techStackPrefix: 'टेक',
      techStackAccent: 'स्टैक',
      items: [
        { id: 'web-dev', label: 'वेब डेवलपमेंट' },
        { id: 'full-stack', label: 'फुल स्टैक' },
        { id: 'ai-vibe', label: 'एआई वाइब कोडिंग' },
        { id: 'graphic-design', label: 'ग्राफिक डिज़ाइन' },
        { id: 'content', label: 'कंटेंट क्रिएशन' },
        { id: 'problem-solving', label: 'समस्या समाधान' },
      ],
    },
    about: {
      titlePrefix: 'मेरे',
      titleAccent: 'बारे में',
      subtitle: 'मेरे बारे में अधिक जानें',
      greeting: 'मैं सायन कुमार पात्र हूँ',
      bio: 'पश्चिम बंगाल के पूर्व मेदिनीपुर से एक बीसीए छात्र, वेब डेवलपर और आजीवन शिक्षार्थी। मुझे तकनीक, रचनात्मक समस्या समाधान और उपयोगी डिजिटल उत्पाद बनाना पसंद है। मैं अपने व्यक्तिगत और शैक्षणिक सफर के हर पड़ाव से लगातार सीखते हुए आगे बढ़ रहा हूँ। कोडिंग के साथ-साथ मुझे ग्राफिक डिज़ाइन, वीडियो एडिटिंग और आधुनिक व सरल यूज़र इंटरफ़ेस बनाना भी पसंद है।',
      facts: [
        { key: 'from', label: 'निवास स्थान', value: 'पूर्व मेदिनीपुर' },
        { key: 'education', label: 'शिक्षा', value: 'बीसीए (तीसरा सेमेस्टर)' },
        {
          key: 'college',
          label: 'कॉलेज',
          value: 'ईस्टर्न इंस्टीट्यूट फॉर इंटीग्रेटेड लर्निंग इन मैनेजमेंट',
        },
        { key: 'interest', label: 'रुचि', value: 'वेब डेवलपमेंट, तकनीक और शिक्षा' },
      ],
      downloadCv: 'बायोडाटा डाउनलोड करें',
      readStory: 'मेरी कहानी पढ़ें',
      getInTouch: 'संपर्क करें',
      cvPendingNote: 'पीडीएफ जुड़ने के बाद डाउनलोड सक्रिय हो जाएगा',
    },
    story: {
      titlePrefix: 'मेरी',
      titleAccent: 'कहानी',
      subtitle: 'मेरी यात्रा — जड़ों से सपनों की ओर',
      chapters: [
        {
          id: 'roots',
          phase: 'अध्याय 01 · जड़ें',
          title: 'मेरा जन्म और पृष्ठभूमि',
          summary: 'पश्चिम बंगाल के पूर्व मेदिनीपुर जिले के कांचीचक गाँव में मेरा जन्म और पालन-पोषण हुआ।',
          details:
            'कांचीचक में बड़े होने ने मुझे सादगी, धैर्य और सामुदायिक सहयोग के मूल्य सिखाए, जो आज भी मेरे सीखने और काम करने के तरीके का मार्गदर्शन करते हैं।',
        },
        {
          id: 'early-education',
          phase: 'अध्याय 02 · पहला कदम',
          title: 'प्रारंभिक शिक्षा',
          summary:
            'आईसीडीएस स्कूल से प्रारंभिक शिक्षा शुरू की और कांचीचक प्राइमरी स्कूल में कक्षा 4 तक पढ़ाई की।',
          details:
            'मेरी बुनियादी स्कूली शिक्षा आईसीडीएस केंद्र से प्रारंभ हुई और कांचीचक प्राइमरी स्कूल में कक्षा 4 तक जारी रही, जहाँ सीखने के प्रति मेरी जिज्ञासा विकसित हुई।',
        },
        {
          id: 'new-beginning',
          phase: 'अध्याय 03 · नई शुरुआत',
          title: 'नए वातावरण में ढलना',
          summary:
            'कक्षा 4 के बाद ननिहाल गया और जलचक नर्सरी स्कूल में पुनः कक्षा 4 में प्रवेश लिया।',
          details:
            'आयु संबंधी प्रवेश नियमों के कारण मुझे जलचक नर्सरी स्कूल में दोबारा कक्षा 4 में दाखिला लेना पड़ा। नए माहौल, अंग्रेजी भाषा और कई नए विषयों के साथ तालमेल बिठाना शुरुआत में काफी चुनौतीपूर्ण था।',
        },
        {
          id: 'improvement',
          phase: 'अध्याय 04 · दृढ़ निश्चय',
          title: 'मेरा सुधार (रोल 57 से 47)',
          summary:
            'शुरू में रोल नंबर 57 मिला, फिर निरंतर परिश्रम से वार्षिक परिणाम में रोल नंबर 47 तक सुधार किया।',
          details:
            'शुरुआती कठिनाइयों से निराश होने के बजाय मैंने रोज़ाना अभ्यास और अनुशासन पर ध्यान दिया। रोल 57 से 47 तक पहुँचना मेरे आत्मविश्वास के लिए एक महत्वपूर्ण मोड़ साबित हुआ।',
        },
        {
          id: 'school-years',
          phase: 'अध्याय 05 · विद्यालय यात्रा',
          title: 'जलचक नातेश्वरी नेताजी विद्यायतन',
          summary:
            'कक्षा 5 से कक्षा 12 तक यहीं पढ़ाई की और माध्यमिक तथा उच्च माध्यमिक (विज्ञान संकाय, गणित के बिना) उत्तीर्ण किया।',
          details:
            'जलचक नातेश्वरी नेताजी विद्यायतन में आठ महत्वपूर्ण वर्षों के दौरान मैंने माध्यमिक (कक्षा 10) और उच्च माध्यमिक (कक्षा 11–12, गणित रहित विज्ञान संकाय) की शिक्षा पूर्ण की।',
        },
        {
          id: 'beyond-school',
          phase: 'अध्याय 06 · व्यावहारिक कौशल',
          title: 'स्कूल के बाहर का अनुभव',
          summary:
            'एपीएलएल से कंप्यूटर प्रमाणपत्र प्राप्त किया और स्मार्ट वैल्यू प्राइवेट लिमिटेड में लगभग 6 माह का टीमवर्क व संवाद अनुभव पाया।',
          details:
            'विद्यालय की पढ़ाई के साथ एपीएलएल कंप्यूटर एजुकेशन से कंप्यूटर कौशल सीखा और स्मार्ट वैल्यू प्राइवेट लिमिटेड में लगभग छह महीने नेटवर्क मार्केटिंग, संवाद, मंच संचालन और टीम सहयोग का व्यावहारिक अनुभव प्राप्त किया।',
        },
        {
          id: 'college-today',
          phase: 'अध्याय 07 · वर्तमान',
          title: 'ईआईआईएलएम में बीसीए यात्रा',
          summary:
            'वर्तमान में ईस्टर्न इंस्टीट्यूट फॉर इंटीग्रेटेड लर्निंग इन मैनेजमेंट से बीसीए (तीसरा सेमेस्टर) की पढ़ाई कर रहा हूँ।',
          details:
            'प्रवेश वर्ष: 2025 (संभावित)। आज मैं अपनी बीसीए पढ़ाई के साथ व्यावहारिक वेब डेवलपमेंट, शैक्षणिक प्लेटफॉर्म और आधुनिक वेब एप्लीकेशन के निर्माण पर कार्य कर रहा हूँ।',
        },
      ],
    },
    education: {
      titlePrefix: 'मेरी',
      titleAccent: 'शिक्षा',
      subtitle: 'मेरी शैक्षणिक यात्रा',
      timeline: [
        {
          id: 'icds',
          institution: 'आईसीडीएस विद्यालय',
          level: 'प्रारंभिक बाल्यावस्था शिक्षा (प्री-प्राइमरी)',
          details: 'कांचीचक में औपचारिक शिक्षा की ओर मेरा पहला कदम।',
        },
        {
          id: 'kanchichak-primary',
          institution: 'कांचीचक प्राइमरी स्कूल',
          level: 'प्राथमिक शिक्षा — कक्षा 4 तक',
          details: 'कांचीचक, पूर्व मेदिनीपुर में प्रारंभिक स्कूली शिक्षा पूर्ण की।',
        },
        {
          id: 'jalchak-nursery',
          institution: 'जलचक नर्सरी स्कूल',
          level: 'कक्षा 4 (पुनः प्रवेश) · रोल 57 से 47',
          details:
            'आयु संबंधी प्रवेश नियम के कारण पुनः कक्षा 4 में दाखिला लिया और निरंतर परिश्रम से अंग्रेजी व नए विषयों की चुनौतियों पर विजय पाई।',
        },
        {
          id: 'jalchak-nateswari',
          institution: 'जलचक नातेश्वरी नेताजी विद्यायतन',
          level: 'कक्षा 5 – 12 (माध्यमिक एवं उच्च माध्यमिक)',
          details:
            'विज्ञान संकाय (गणित के बिना)। विस्तृत अंकपत्र और प्रमाणपत्र समय के साथ जोड़े जाएंगे।',
        },
        {
          id: 'eiilm-bca',
          institution: 'ईस्टर्न इंस्टीट्यूट फॉर इंटीग्रेटेड लर्निंग इन मैनेजमेंट',
          level: 'बैचलर ऑफ कंप्यूटर एप्लीकेशन्स (बीसीए)',
          details: 'प्रवेश वर्ष: 2025 (संभावित) · वर्तमान में तीसरे सेमेस्टर में अध्ययनरत।',
          status: 'वर्तमान में अध्ययनरत',
        },
      ],
      collegeHubKicker: 'वर्तमान कॉलेज यात्रा',
      collegeHubMeta: 'बैचलर ऑफ कंप्यूटर एप्लीकेशन्स (बीसीए) · तीसरा सेमेस्टर · प्रवेश: 2025 (संभावित)',
      slots: [
        { title: 'कॉलेज की तस्वीरें', note: 'कैंपस और बीसीए के पल — जोड़ने के लिए तैयार' },
        { title: 'शैक्षणिक अभिलेख', note: 'सेमेस्टर अंकपत्र — जोड़ने के लिए तैयार' },
        { title: 'प्रमाणपत्र और उपलब्धियां', note: 'सेमिनार, कार्यशालाएं और पुरस्कार — जोड़ने के लिए तैयार' },
      ],
    },
    results: {
      titlePrefix: 'शैक्षणिक',
      titleAccent: 'परिणाम',
      subtitle: 'परीक्षा प्रदर्शन — प्रमाणित अभिलेख प्रकाशित होने पर अद्यतन किए जाएंगे',
      items: [
        {
          id: 'secondary-10',
          level: 'माध्यमिक (कक्षा 10)',
          institution: 'जलचक नातेश्वरी नेताजी विद्यायतन',
          rows: [
            { label: 'अंक / प्रतिशत', value: 'शीघ्र जोड़ा जाएगा' },
            { label: 'अंकपत्र और प्रमाणपत्र', value: 'अपलोड हेतु तैयार' },
          ],
        },
        {
          id: 'higher-secondary-12',
          level: 'उच्च माध्यमिक (कक्षा 12)',
          institution: 'जलचक नातेश्वरी नेताजी विद्यायतन',
          stream: 'विज्ञान संकाय (गणित के बिना)',
          rows: [
            { label: 'अंक / प्रतिशत', value: 'शीघ्र जोड़ा जाएगा' },
            { label: 'अंकपत्र और प्रमाणपत्र', value: 'अपलोड हेतु तैयार' },
          ],
        },
        {
          id: 'bca-semesters',
          level: 'बीसीए (सेमेस्टर अनुसार)',
          institution: 'ईस्टर्न इंस्टीट्यूट फॉर इंटीग्रेटेड लर्निंग इन मैनेजमेंट',
          stream: 'प्रवेश वर्ष: 2025 (संभावित)',
          rows: [
            { label: 'पहला सेमेस्टर', value: 'शीघ्र जोड़ा जाएगा' },
            { label: 'दूसरा सेमेस्टर', value: 'शीघ्र जोड़ा जाएगा' },
            { label: 'तीसरा सेमेस्टर', value: 'वर्तमान में जारी', isOngoing: true },
          ],
        },
      ],
    },
    certifications: {
      titlePrefix: 'प्रशिक्षण एवं',
      titleAccent: 'प्रमाणपत्र',
      subtitle: 'मेरा प्रशिक्षण और प्रमाणन — विवरण देखने के लिए किसी भी कार्ड पर क्लिक करें',
      items: [
        {
          id: 'apll',
          title: 'एपीएलएल – कंप्यूटर एजुकेशन',
          issuer: 'एपीएलएल शैक्षणिक मंच',
          summary:
            'स्कूली शिक्षा के साथ कंप्यूटर प्रशिक्षण पाठ्यक्रम पूर्ण कर कंप्यूटर अनुप्रयोगों का व्यावहारिक ज्ञान अर्जित किया।',
          details:
            'विद्यालय की पढ़ाई के साथ आवश्यक कंप्यूटर कौशल सीखकर एपीएलएल से आधिकारिक प्रमाणपत्र प्राप्त किया। प्रमाणपत्र की छवि कॉन्फ़िगरेशन में जोड़ते ही यहाँ प्रदर्शित होगी।',
        },
        {
          id: 'smart-value-learning',
          title: 'स्मার্ট वैल्यू प्राइवेट लिमिटेड',
          issuer: 'व्यावहारिक प्रशिक्षण एवं कौशल विकास (~6 माह)',
          summary:
            'लगभग 6 महीनों की सीखने की यात्रा में नेटवर्क मार्केटिंग की मूल बातें, संवाद कौशल और टीम निर्माण सीखा।',
          details:
            'टीम के सदस्यों के साथ काम करके व्यावहारिक संवाद, सार्वजनिक भाषण का आत्मविश्वास और सहयोगी नेतृत्व कौशल विकसित किया।',
        },
        {
          id: 'other-certificates',
          title: 'अन्य प्रमाणपत्र',
          issuer: 'भावी शैक्षणिक एवं तकनीकी प्रमाणपत्र',
          summary:
            'आगामी बीसीए कार्यशालाएं, वेब डेवलपमेंट पाठ्यक्रम और प्रमाणित सर्टिफिकेट यहाँ जोड़े जाएंगे।',
          details:
            'नए प्रमाणपत्र अर्जित होने पर उन्हें छवि गैलरी के रूप में यहाँ जोड़ा जा सकेगा।',
          isPlaceholder: true,
        },
      ],
      modalSlotTitle: 'प्रमाणपत्र छवि स्थान',
      modalSlotHint: 'प्रमाणित सर्टिफिकेट की छवि जोड़ने पर वह यहाँ पूर्ण आकार में दिखाई देगी।',
    },
    experience: {
      titlePrefix: 'मेरा',
      titleAccent: 'अनुभव',
      subtitle: 'अब तक के व्यावहारिक अनुभव से मैंने जो सीखा',
      items: [
        {
          id: 'smart-value',
          organization: 'स्मार्ट वैल्यू प्राइवेट लिमिटेड',
          role: 'नेटवर्क मार्केटिंग प्रशिक्षण यात्रा',
          duration: 'अवधि: ~6 माह',
          highlights: [
            'नेटवर्क मार्केटिंग के मूल सिद्धांतों को सीखा।',
            'व्यावहारिक मार्केटिंग और प्रभावी संवाद कौशल विकसित किया।',
            'टीम निर्माण और बुनियादी नेतृत्व कौशल सीखा।',
            'सार्वजनिक भाषण और व्यक्तिगत आत्मविश्वास में सुधार किया।',
            'टीम के सदस्यों के साथ मिलकर कार्य करने का व्यावहारिक अनुभव प्राप्त किया।',
          ],
        },
      ],
      otherTitle: 'अन्य अनुभव',
      otherDescription:
        'भविष्य की इंटर्नशिप, फ्रीलांस सहयोग और शैक्षणिक अनुभव करियर के विकास के साथ यहाँ जोड़े जाएंगे।',
    },
    skills: {
      titlePrefix: 'मेरे',
      titleAccent: 'कौशल',
      subtitle: 'तकनीकी और व्यावसायिक कौशल का संतुलित संगम',
      technicalPrefix: 'तकनीकी',
      technicalAccent: 'कौशल',
      professionalPrefix: 'व्यावसायिक',
      professionalAccent: 'कौशल',
      techCategories: {
        markup: 'मार्कअप',
        styling: 'स्टाइलिंग',
        language: 'प्रोग्रामिंग भाषा',
        typedJs: 'टाइप्ड जावास्क्रिप्ट',
        frontend: 'फ्रंटएंड यूआई',
        designSystem: 'डिज़ाइन सिस्टम',
        cloud: 'क्लाउड एवं होस्टिंग',
        versionControl: 'वर्ज़न कंट्रोल',
        hosting: 'कोड प्लेटफॉर्म',
        deployment: 'डिप्लॉयमेंट',
        editor: 'कोड एडिटर',
      },
      professionalItems: [
        { icon: 'megaphone', name: 'मार्केटिंग', detail: 'मूल सिद्धांत और प्रचार' },
        { icon: 'message', name: 'संवाद कौशल', detail: 'स्पष्ट एवं सुव्यवस्थित अभिव्यक्ति' },
        { icon: 'users', name: 'टीम निर्माण', detail: 'सहयोगी सामूहिक कार्य' },
        { icon: 'award', name: 'नेतृत्व', detail: 'साथियों का मार्गदर्शन एवं सहयोग' },
        { icon: 'mic', name: 'सार्वजनिक भाषण', detail: 'आत्मविश्वासपूर्ण प्रस्तुति' },
        { icon: 'lightbulb', name: 'समस्या समाधान', detail: 'व्यावहारिक डिजिटल चिंतन' },
      ],
    },
    projects: {
      titlePrefix: 'प्रमुख',
      titleAccent: 'प्रोजेक्ट्स',
      subtitle: 'वास्तविक वेब एप्लीकेशन, शैक्षणिक मंच और लाइव गिटहब रिपॉजिटरी',
      allOnGithub: 'गिटहब पर सभी देखें',
      categories: {
        All: 'सभी',
        'Educational Platform': 'शैक्षणिक मंच',
        'Web Application': 'वेब एप्लीकेशन',
        'E-Commerce': 'ई-कॉमर्स',
        'Open Source': 'ओपन सोर्स',
      },
      liveDemo: 'लाइव डेमो',
      sourceCode: 'सोर्स कोड',
      githubCode: 'गिटहब कोड',
      emptyPrefix: 'इस श्रेणी में अभी कोई प्रोजेक्ट सूचीबद्ध नहीं है।',
      showAll: 'सभी प्रोजेक्ट्स देखें',
      openSourceFallbackDesc: 'SayanKumarPatra खाते पर प्रकाशित ओपन सोर्स गिटहब रिपॉजिटरी।',
      featured: {
        'bca-study-point': {
          name: 'बीसीए स्टडी पॉइंट',
          description:
            'बीसीए छात्रों के लिए निर्मित एक डिजिटल अध्ययन मंच, जहाँ व्यवस्थित शैक्षणिक सामग्री सभी उपकरणों पर सरलता से पढ़ी जा सकती है।',
          highlights: [
            'सेमेस्टर के अनुसार व्यवस्थित अध्ययन सामग्री',
            'मोबाइल और डेस्कटॉप के लिए सरल पठन अनुभव',
            'तेज़ लोडिंग के लिए क्लाउड होस्टिंग',
          ],
        },
        giftkart: {
          name: 'गिफ्टकार्ट',
          description:
            'सहज उत्पाद खोज, श्रेणी नेविगेशन और सुगम स्टोरफ्रंट अनुभव पर केंद्रित एक रिस्पॉन्सिव ई-कॉमर्स वेब इंटरफेस।',
          highlights: [
            'पूर्णतः रिस्पॉन्सिव स्टोरफ्रंट लेआउट',
            'स्वच्छ उत्पाद प्रस्तुति और नेविगेशन',
            'कॉम्पोनेंट-आधारित आधुनिक फ्रंटएंड संरचना',
          ],
        },
        'portfolio-website': {
          name: 'व्यक्तिगत पोर्टफोलियो वेबसाइट',
          description:
            'मेरी जीवन कहानी, शिक्षा, कौशल, प्रोजेक्ट्स, लाइव गिटहब रिपॉजिटरी, बहुभाषी समर्थन और डार्क-लाइट थीम के साथ मेरी व्यक्तिगत ब्रांड वेबसाइट।',
          highlights: [
            'संपूर्ण व्यक्तिगत जीवन यात्रा और इंटरैक्टिव टाइमलाइन',
            'लाइव गिटहब पब्लिक रिपॉजिटरी एकीकरण',
            'गिटहब एक्शन और फायरबेस होस्टिंग द्वारा स्वचालित डिप्लॉयमेंट',
          ],
        },
      },
      modal: {
        keyFocus: 'मुख्य विशेषताएं',
        technologies: 'प्रयुक्त तकनीकें',
        openLiveDemo: 'लाइव डेमो खोलें',
        viewOnGithub: 'गिटहब पर देखें',
      },
    },
    achievements: {
      titlePrefix: 'मेरी',
      titleAccent: 'उपलब्धियां',
      subtitle: 'व्यक्तिगत पड़ाव, शैक्षणिक दृढ़ता और आगामी सम्मान के लिए समर्पित स्थान',
      items: [
        {
          id: 'roll-improvement',
          title: 'प्रारंभिक शिक्षा में उल्लेखनीय सुधार (रोल 57 से 47)',
          context: 'जलचक नर्सरी स्कूल · कक्षा 4',
          description:
            'नए स्कूल के माहौल में अंग्रेजी और अन्य विषयों की शुरुआती चुनौतियों को पार कर नियमित अभ्यास से रोल नंबर 57 से 47 तक प्रगति की।',
        },
        {
          id: 'apll-cert-milestone',
          title: 'एपीएलएल कंप्यूटर एजुकेशन प्रमाणपत्र',
          context: 'विद्यालय शिक्षा के साथ',
          description:
            'नियमित स्कूली अध्ययन के साथ व्यवस्थित कंप्यूटर प्रशिक्षण पूर्ण कर प्रारंभिक तकनीकी आधार मजबूत किया।',
        },
        {
          id: 'future-milestones',
          title: 'आगामी शैक्षणिक और प्रोजेक्ट उपलब्धियां',
          context: 'बीसीए यात्रा एवं भविष्य के पुरस्कार',
          description:
            'कॉलेज की तस्वीरें, पुरस्कार, हैकाथॉन प्रमाणपत्र और भविष्य की उपलब्धियों को प्रदर्शित करने का समर्पित स्थान।',
          isPlaceholder: true,
        },
      ],
    },
    artisticJourney: {
      titlePrefix: 'मेरी चित्रकला एवं',
      titleAccent: 'कला यात्रा',
      subtitle: 'रेखाचित्र, रंगकर्म और दृश्य अभिव्यक्ति के माध्यम से रचनात्मक यात्रा',
      intro:
        'कोडिंग और पढ़ाई के अलावा चित्रकला और पेंटिंग मेरी रचनात्मक अभिव्यक्ति का महत्वपूर्ण हिस्सा रहे हैं—जिन्होंने मेरी अवलोकन क्षमता, धैर्य, रंग संयोजन और दृश्य संतुलन को निखारा है, जो मेरे यूआई/यूएक्स डिज़ाइन को भी प्रेरित करता है।',
      highlights: [
        {
          title: 'ड्राइंग एवं स्केचिंग',
          detail: 'हाथ से बनाए गए रेखाचित्र, शेडिंग और अवलोकन आधारित रचनाएं।',
        },
        {
          title: 'पेंटिंग एवं रंग संयोजन',
          detail: 'संतुलित रंग सामंजस्य, ब्रशवर्क और दृश्य कथावाचन।',
        },
        {
          title: 'प्रतियोगिताएं एवं प्रमाणपत्र',
          detail: 'चित्रकला प्रतियोगिताओं में सहभागिता, सम्मान और प्रमाणित कला प्रमाणपत्र।',
        },
      ],
      tabs: {
        artworks: 'कलाकृति गैलरी',
        competitions: 'प्रतियोगिता एवं पुरस्कार',
        certificates: 'चित्रकला प्रमाणपत्र',
      },
      mediumLabels: {
        All: 'सभी',
        'Pencil Sketch': 'पेंसिल स्केच',
        Painting: 'पेंटिंग',
        'Portrait & Illustration': 'पोर्ट्रेट एवं इलस्ट्रेशन',
      },
      cardClickArtworkHint: 'विस्तृत दृश्य खोलने के लिए क्लिक करें',
      cardClickCertHint: 'प्रमाणपत्र को पूर्ण आकार में देखने के लिए क्लिक करें',
      artworkFramePrefix: 'कलाकृति फ्रेम',
      certPhotoLabel: 'चित्रकला प्रमाणपत्र छवि',
      kindLabels: {
        artwork: 'कलाकृति',
        competition: 'प्रतियोगिता एवं पुरस्कार',
        certificate: 'चित्रकला प्रमाणपत्र',
      },
      lightboxReadyTitle: 'आपकी उच्च-रिज़ॉल्यूशन छवि के लिए तैयार',
      lightboxReadyDesc:
        'अपनी छवि public/assets/art/ में जोड़ें और कॉन्फ़िगरेशन में imageUrl निर्धारित करें ताकि वह यहाँ प्रदर्शित हो सके।',
      artworks: [
        {
          id: 'artwork-slot-1',
          title: 'पेंसिल स्केच संग्रह',
          medium: 'Pencil Sketch',
          year: 'जोड़ने के लिए तैयार',
          description:
            'हाथ से बने पेंसिल स्केच को उच्च-रिज़ॉल्यूशन ज़ूम और लाइटबॉक्स के साथ दिखाने हेतु तैयार स्थान।',
        },
        {
          id: 'artwork-slot-2',
          title: 'पेंटिंग संग्रह',
          medium: 'Painting',
          year: 'जोड़ने के लिए तैयार',
          description:
            'वॉटरकलर, पेस्टल या एक्रेलिक पेंटिंग को स्वच्छ गैलरी फ्रेम में प्रस्तुत करने का स्थान।',
        },
        {
          id: 'artwork-slot-3',
          title: 'पोर्ट्रेट एवं इलस्ट्रेशन अध्ययन',
          medium: 'Portrait & Illustration',
          year: 'जोड़ने के लिए तैयार',
          description:
            'पोर्ट्रेट और रचनात्मक इलस्ट्रेशन जोड़कर कलाकृति गैलरी को विस्तारित करने का स्थान।',
        },
      ],
      competitions: [
        {
          id: 'comp-slot-1',
          eventTitle: 'चित्रकला प्रतियोगिता सहभागिता',
          organizer: 'विद्यालय / क्षेत्रीय कला प्रतियोगिता',
          recognition: 'सहभागिता एवं पुरस्कार विवरण — शीघ्र जोड़ा जाएगा',
          year: 'शीघ्र जोड़ा जाएगा',
          summary:
            'प्रमाणित चित्रकला प्रतियोगिताओं, आयोजक संस्था, तिथि और प्राप्त सम्मान का विवरण यहाँ दर्ज किया जाएगा।',
        },
        {
          id: 'comp-slot-2',
          eventTitle: 'कला पुरस्कार एवं सम्मान प्रदर्शनी',
          organizer: 'कला एवं चित्रकला आयोजन',
          recognition: 'पुरस्कार छवि एवं विवरण — शीघ्र जोड़ा जाएगा',
          year: 'शीघ्र जोड़ा जाएगा',
          summary:
            'ट्रॉफी, पदक या मंच सम्मान की तस्वीरों को पूर्ण-स्क्रीन व्यूअर में प्रदर्शित करने का स्थान।',
        },
      ],
      certificates: [
        {
          id: 'draw-cert-slot-1',
          title: 'चित्रकला प्रतियोगिता प्रमाणपत्र',
          issuer: 'आयोजक / संस्था का नाम',
          year: 'शीघ्र जोड़ा जाएगा',
          details:
            'अपने प्रमाणित चित्रकला प्रमाणपत्र की छवि अपलोड करें ताकि वह इस गैलरी और लाइटबॉक्स में स्पष्ट दिखे।',
        },
        {
          id: 'draw-cert-slot-2',
          title: 'पेंटिंग एवं कला सम्मान प्रमाणपत्र',
          issuer: 'कला संस्था / आयोजन',
          year: 'शीघ्र जोड़ा जाएगा',
          details:
            'सभी प्रमाणित चित्रकला एवं पेंटिंग प्रमाणपत्र यहाँ जोड़ें—प्रत्येक कार्ड पूर्ण-स्क्रीन व्यूअर में खुलता है।',
        },
        {
          id: 'draw-cert-slot-3',
          title: 'अतिरिक्त कला प्रमाणपत्र',
          issuer: 'योग्यता एवं सहभागिता गैलरी',
          year: 'शीघ्र जोड़ा जाएगा',
          details:
            'डेस्कटॉप और मोबाइल दोनों के लिए विस्तार योग्य प्रमाणपत्र गैलरी ग्रिड।',
        },
      ],
    },
    vision: {
      titlePrefix: 'मेरा',
      titleAccent: 'लक्ष्य',
      subtitle: 'मैंने कहाँ से शुरुआत की, क्या सीखा, आज मैं कहाँ हूँ और आगे कहाँ जाना चाहता हूँ',
      pillars: [
        {
          step: 'मेरी शुरुआत',
          title: 'विनम्रता और परिश्रम की नींव',
          text: 'कांचीचक गाँव के आईसीडीएस स्कूल से प्रारंभिक कठिनाइयों को पार करने तक मेरी जड़ें मुझे याद दिलाती हैं कि निरंतर प्रयास परिणाम बदल देता है।',
        },
        {
          step: 'वर्तमान स्थिति',
          title: 'बीसीए छात्र एवं निर्माता',
          text: 'वर्तमान में ईआईआईएलएम में बीसीए (तीसरा सेमेस्टर) की पढ़ाई के साथ आधुनिक वेब एप्लीकेशन और शैक्षणिक प्लेटफॉर्म बना रहा हूँ।',
        },
        {
          step: 'भावी दिशा',
          title: 'सार्थक डिजिटल प्रभाव का निर्माण',
          text: 'मेरा लक्ष्य एक कुशल सॉफ्टवेयर इंजीनियर बनना है जो छात्रों, शिक्षकों और समाज के लिए सुलभ व उपयोगी डिजिटल उत्पाद बनाए।',
        },
      ],
    },
    contact: {
      titlePrefix: 'संपर्क',
      titleAccent: 'करें',
      subtitle: 'आइए जुड़ें और साथ मिलकर कार्य करें',
      mobileLabel: 'मोबाइल',
      emailLabel: 'ईमेल',
      addressLabel: 'स्थायी पता',
      addressFormatted:
        'गाँव: कांचीचक, डाकघर: जागीरचक, थाना: मोयना, जिला: पूर्व मेदिनीपुर, पश्चिम बंगाल, पिन: 721644',
      connectHeading: 'सोशल मीडिया पर जुड़ें',
      form: {
        nameLabel: 'पूरा नाम',
        namePlaceholder: 'अपना पूरा नाम लिखें',
        emailLabel: 'ईमेल पता',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'विषय',
        subjectPlaceholder: 'प्रोजेक्ट, सहयोग या संदेश का विषय',
        messageLabel: 'संदेश',
        messagePlaceholder: 'अपना संदेश यहाँ लिखें...',
        submitButton: 'संदेश भेजें',
        errorMissing: 'कृपया अपना पूरा नाम, सही ईमेल पता, विषय और संदेश भरें।',
        readyText:
          'आपका संदेश सत्यापित और तैयार है। सीधे सायन को भेजने के लिए ईमेल ऐप में खोलें या नीचे से कॉपी करें।',
        openEmailApp: 'ईमेल ऐप में खोलें',
        copyMessage: 'संदेश कॉपी करें',
        copied: 'कॉपी किया गया',
      },
    },
    footer: {
      bio: 'पूर्व मेदिनीपुर, पश्चिम बंगाल से ईस्टर्न इंस्टीट्यूट फॉर इंटीग्रेटेड लर्निंग इन मैनेजमेंट के बीसीए (तीसरा सेमेस्टर) छात्र, वेब डेवलपर और आजीवन शिक्षार्थी।',
      exploreHeading: 'त्वरित लिंक',
      socialHeading: 'सोशल प्रोफाइल',
      copyright: 'सायन कुमार पात्र। सर्वाधिकार सुरक्षित।',
    },
  },
};
