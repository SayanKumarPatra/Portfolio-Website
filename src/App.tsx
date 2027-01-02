import { MotionConfig } from 'motion/react';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArtisticJourneySection } from './components/ArtisticJourneySection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CurrentlyLearningSection } from './components/CurrentlyLearningSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FocusShowcase } from './components/FocusShowcase';
import { FloatingOptionWheel } from './components/FloatingOptionWheel';
import { Footer } from './components/Footer';
import { GitHubActivitySection } from './components/GitHubActivitySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { StorySection } from './components/StorySection';
import { VisionSection } from './components/VisionSection';
import type { FeaturedProject } from './config/portfolio';
import { LanguageProvider } from './context/LanguageContext';
import { useContentProtection } from './hooks/useContentProtection';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import { initFirebaseAnalytics } from './lib/firebase';

// Code-split heavy sub-views so pdfjs-dist, tesseract.js, and the Folder WebGL engine
// are never downloaded or parsed during the initial homepage load.
const AdminPortal = lazy(() =>
  import('./components/AdminPortal').then((m) => ({ default: m.AdminPortal }))
);
const AllCertificatesPage = lazy(() =>
  import('./components/AllCertificatesPage').then((m) => ({ default: m.AllCertificatesPage }))
);
const AllProjectsPage = lazy(() =>
  import('./components/AllProjectsPage').then((m) => ({ default: m.AllProjectsPage }))
);
const CertificateFolderPage = lazy(() =>
  import('./components/CertificateFolderPage').then((m) => ({ default: m.CertificateFolderPage }))
);
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-[#07061B]"
      aria-busy="true"
    >
      <div className="w-7 h-7 rounded-full border-2 border-purple-500/30 border-t-purple-400 animate-spin" />
    </div>
  );
}

const TRACKED_SECTION_IDS = [
  'home',
  'about',
  'what-i-do',
  'skills',
  'learning',
  'projects',
  'github',
  'experience',
  'certifications',
  'story',
  'vision',
  'drawing',
  'contact',
] as const;

function PortfolioShell() {
  useContentProtection();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [showAllProjects, setShowAllProjects] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.location.hash === '#all-projects' : false
  );
  const [showAllCertificates, setShowAllCertificates] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.location.hash === '#all-certificates' : false
  );
  const [certRoute, setCertRoute] = useState<{ folderId: string; certId?: string } | null>(() => {
    if (typeof window === 'undefined') return null;
    const match = window.location.hash.match(/^#certificates\/([^/]+)(?:\/([^/]+))?$/);
    return match ? { folderId: decodeURIComponent(match[1]), certId: match[2] ? decodeURIComponent(match[2]) : undefined } : null;
  });
  const certOriginRef = useRef<'home' | 'all-certificates'>('home');
  const [showAdmin, setShowAdmin] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.location.hash === '#admin' : false
  );
  const { repos, loading } = useGitHubRepos();
  const manualLockUntilRef = useRef<number>(0);
  const hasLeftHomeRef = useRef<boolean>(
    typeof window !== 'undefined' &&
      (window.location.hash === '#certifications' ||
        window.location.hash === '#all-certificates' ||
        window.location.hash === '#all-projects' ||
        window.location.hash === '#admin' ||
        /^#certificates\//.test(window.location.hash))
  );
  if (showAllProjects || showAllCertificates || certRoute || showAdmin) {
    hasLeftHomeRef.current = true;
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void initFirebaseAnalytics();
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      const hash = window.location.hash;
      setShowAllProjects(hash === '#all-projects');
      setShowAllCertificates(hash === '#all-certificates');
      setShowAdmin(hash === '#admin');
      const match = hash.match(/^#certificates\/([^/]+)(?:\/([^/]+))?$/);
      setCertRoute(
        match
          ? {
              folderId: decodeURIComponent(match[1]),
              certId: match[2] ? decodeURIComponent(match[2]) : undefined,
            }
          : null
      );
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleOpenAllCertificates = () => {
    if (window.location.hash !== '#all-certificates') {
      window.history.pushState(null, '', '#all-certificates');
    }
    setCertRoute(null);
    setShowAllCertificates(true);
  };

  const handleBackFromAllCertificates = () => {
    setCertRoute(null);
    setShowAllCertificates(false);
    if (window.location.hash === '#all-certificates') {
      window.history.pushState(null, '', '#certifications');
    }
    window.requestAnimationFrame(() => {
      document.getElementById('certifications')?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  };

  const handleOpenCertificateFolder = (folderId: string, origin: 'home' | 'all-certificates') => {
    certOriginRef.current = origin;
    const nextHash = `#certificates/${encodeURIComponent(folderId)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setShowAllCertificates(false);
    setCertRoute({ folderId });
  };

  const handleSelectCertificateInFolder = (folderId: string, certId: string) => {
    const nextHash = `#certificates/${encodeURIComponent(folderId)}/${encodeURIComponent(certId)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setCertRoute({ folderId, certId });
  };

  const handleBackToFolder = (folderId: string) => {
    const nextHash = `#certificates/${encodeURIComponent(folderId)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setCertRoute({ folderId });
  };

  const handleBackFromCertificateFolder = () => {
    setCertRoute(null);
    if (certOriginRef.current === 'all-certificates') {
      window.history.pushState(null, '', '#all-certificates');
      setShowAllCertificates(true);
      return;
    }
    setShowAllCertificates(false);
    window.history.pushState(null, '', '#certifications');
    window.requestAnimationFrame(() => {
      document.getElementById('certifications')?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  };

  const handleBackFromAdmin = () => {
    setShowAdmin(false);
    if (window.location.hash === '#admin') {
      window.history.pushState(null, '', '#home');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenAllProjects = () => {
    setSelectedProject(null);
    if (window.location.hash !== '#all-projects') {
      window.history.pushState(null, '', '#all-projects');
    }
    setShowAllProjects(true);
  };

  const handleBackFromAllProjects = () => {
    setSelectedProject(null);
    setShowAllProjects(false);
    if (window.location.hash === '#all-projects') {
      window.history.pushState(null, '', '#projects');
    }
    window.requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    // Briefly pause scroll-observer override while smooth scroll finishes
    manualLockUntilRef.current = Date.now() + 750;
  };

  useEffect(() => {
    if (showAllProjects || showAllCertificates || certRoute || showAdmin) return;
    const sections = TRACKED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const updateFromScroll = () => {
      if (Date.now() < manualLockUntilRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      // Pick the section whose top is closest to the upper-middle viewport focus band
      const focusLine = window.innerHeight * 0.34;
      let bestId = '';
      let bestScore = Number.POSITIVE_INFINITY;

      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 80 || rect.top > window.innerHeight) continue;
        const distance =
          rect.top <= focusLine && rect.bottom >= focusLine
            ? 0
            : Math.min(Math.abs(rect.top - focusLine), Math.abs(rect.bottom - focusLine));
        const ratioBoost = (visibleRatios.get(el.id) ?? 0) * 40;
        const score = distance - ratioBoost;
        if (score < bestScore) {
          bestScore = score;
          bestId = el.id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.intersectionRatio);
        }
        updateFromScroll();
      },
      {
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
        rootMargin: '-12% 0px -45% 0px',
      }
    );

    sections.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    updateFromScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateFromScroll);
    };
  }, [showAllProjects, showAllCertificates, certRoute, showAdmin]);

  if (showAdmin) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<RouteLoadingFallback />}>
          <AdminPortal onBack={handleBackFromAdmin} />
        </Suspense>
      </MotionConfig>
    );
  }

  if (certRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<RouteLoadingFallback />}>
          <CertificateFolderPage
            folderId={certRoute.folderId}
            initialCertId={certRoute.certId}
            onSelectCert={(certId) =>
              handleSelectCertificateInFolder(certRoute.folderId, certId)
            }
            onBackToFolder={() => handleBackToFolder(certRoute.folderId)}
            onBack={handleBackFromCertificateFolder}
          />
        </Suspense>
      </MotionConfig>
    );
  }

  if (showAllCertificates) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<RouteLoadingFallback />}>
          <AllCertificatesPage
            onOpenFolder={(folderId) => handleOpenCertificateFolder(folderId, 'all-certificates')}
            onBack={handleBackFromAllCertificates}
          />
        </Suspense>
      </MotionConfig>
    );
  }

  if (showAllProjects) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<RouteLoadingFallback />}>
          <AllProjectsPage
            repos={repos}
            loadingRepos={loading}
            onSelectProject={setSelectedProject}
            onBack={handleBackFromAllProjects}
          />
          {selectedProject && (
            <CaseStudyModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-canvas min-h-screen flex flex-col overflow-x-clip">
        {/* 1. Header and menu */}
        <Header activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="flex-1">
          {/* 01. Hero Section */}
          <Hero onNavigate={handleNavigate} skipAutoPlay={hasLeftHomeRef.current} />
          {/* 02. About Me */}
          <AboutSection />
          {/* 03. Technical Skills (grouped: What I Do, My Skills, Learning) */}
          <div data-section-group="technical-skills">
            <FocusShowcase />
            <SkillsSection />
            <CurrentlyLearningSection />
          </div>
          {/* 04. Featured Projects */}
          <ProjectsSection
            repos={repos}
            onViewAll={handleOpenAllProjects}
          />
          {/* 05. GitHub Activity */}
          <GitHubActivitySection repos={repos} loadingRepos={loading} />
          {/* 06. My Experience */}
          <ExperienceSection />
          {/* 07. Certificates */}
          <CertificationsSection
            onOpenFolder={(folderId) => handleOpenCertificateFolder(folderId, 'home')}
            onViewAll={handleOpenAllCertificates}
          />
          {/* 08. My Story & Mission (grouped: My Story & My Vision) */}
          <div data-section-group="story-and-mission">
            <StorySection />
            <VisionSection />
          </div>
          {/* Art Gallery (auto-hidden while only placeholders exist; preserved intact) */}
          <ArtisticJourneySection />
          {/* 10. Let's Connect */}
          <ContactSection />
        </main>

        {/* 17. Footer */}
        <Footer onNavigate={handleNavigate} />

        {/* Right-edge Swipeable Option Wheel Navigation */}
        <FloatingOptionWheel activeSection={activeSection} onNavigate={handleNavigate} />

        {selectedProject && (
          <Suspense fallback={null}>
            <CaseStudyModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
