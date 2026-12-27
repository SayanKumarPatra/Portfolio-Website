import { MotionConfig } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdminPortal } from './components/AdminPortal';
import { AllCertificatesPage } from './components/AllCertificatesPage';
import { AllProjectsPage } from './components/AllProjectsPage';
import { ArtisticJourneySection } from './components/ArtisticJourneySection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CurrentlyLearningSection } from './components/CurrentlyLearningSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FocusShowcase } from './components/FocusShowcase';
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
import { useGitHubRepos } from './hooks/useGitHubRepos';
import { initFirebaseAnalytics } from './lib/firebase';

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
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [showAllProjects, setShowAllProjects] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.location.hash === '#all-projects' : false
  );
  const [showAllCertificates, setShowAllCertificates] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.location.hash === '#all-certificates' : false
  );
  const [showAdmin, setShowAdmin] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.location.hash === '#admin' : false
  );
  const { repos, loading } = useGitHubRepos();
  const manualLockUntilRef = useRef<number>(0);

  useEffect(() => {
    void initFirebaseAnalytics();
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setShowAllProjects(window.location.hash === '#all-projects');
      setShowAllCertificates(window.location.hash === '#all-certificates');
      setShowAdmin(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  const handleOpenAllCertificates = () => {
    if (window.location.hash !== '#all-certificates') {
      window.history.pushState(null, '', '#all-certificates');
    }
    setShowAllCertificates(true);
  };

  const handleBackFromAllCertificates = () => {
    setShowAllCertificates(false);
    if (window.location.hash === '#all-certificates') {
      window.history.pushState(null, '', '#certifications');
    }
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
    if (showAllProjects || showAllCertificates || showAdmin) return;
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
  }, [showAllProjects, showAllCertificates, showAdmin]);

  if (showAdmin) {
    return (
      <MotionConfig reducedMotion="user">
        <AdminPortal onBack={handleBackFromAdmin} />
      </MotionConfig>
    );
  }

  if (showAllCertificates) {
    return (
      <MotionConfig reducedMotion="user">
        <AllCertificatesPage onBack={handleBackFromAllCertificates} />
      </MotionConfig>
    );
  }

  if (showAllProjects) {
    return (
      <MotionConfig reducedMotion="user">
        <AllProjectsPage
          repos={repos}
          loadingRepos={loading}
          onSelectProject={setSelectedProject}
          onBack={handleBackFromAllProjects}
        />
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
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
          <Hero onNavigate={handleNavigate} />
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
          <CertificationsSection onViewAll={handleOpenAllCertificates} />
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

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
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
