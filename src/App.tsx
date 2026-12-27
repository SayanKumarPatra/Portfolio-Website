import { MotionConfig } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArtisticJourneySection } from './components/ArtisticJourneySection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CertificationsSection } from './components/CertificationsSection';
import ClickSpark from './components/ClickSpark';
import { ContactSection } from './components/ContactSection';
import { CurrentlyLearningSection } from './components/CurrentlyLearningSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FocusShowcase } from './components/FocusShowcase';
import { Footer } from './components/Footer';
import { GitHubActivitySection } from './components/GitHubActivitySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { StorySection } from './components/StorySection';
import { VisionSection } from './components/VisionSection';
import type { FeaturedProject } from './config/portfolio';
import { LanguageProvider } from './context/LanguageContext';
import { useGitHubRepos } from './hooks/useGitHubRepos';

const TRACKED_SECTION_IDS = [
  'home',
  'about',
  'skills',
  'what-i-do',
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
  const { repos, loading } = useGitHubRepos();
  const manualLockUntilRef = useRef<number>(0);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    // Briefly pause scroll-observer override while smooth scroll finishes
    manualLockUntilRef.current = Date.now() + 750;
  };

  useEffect(() => {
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
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark
        sparkColor={['#c084fc', '#818cf8', '#00e1ee', '#ffffff']}
        shape="line"
        sparkCount={8}
        sparkSize={7}
        sparkWidth={1.5}
        sparkRadius={16}
        duration={360}
        randomness={0.15}
        glow={0.2}
      >
        <div className="portfolio-canvas min-h-screen flex flex-col overflow-x-clip">
        {/* 1. Header and menu */}
        <Header activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="flex-1">
          {/* 01. Hero Section */}
          <Hero onNavigate={handleNavigate} />
          {/* 02. About Me */}
          <AboutSection />
          {/* 03. Technical Skills (grouped: My Skills, Categories, Tools, What I Do, Learning) */}
          <div data-section-group="technical-skills">
            <SkillsSection />
            <FocusShowcase />
            <CurrentlyLearningSection />
          </div>
          {/* 04. Featured Projects */}
          <ProjectsSection repos={repos} onSelectProject={setSelectedProject} />
          {/* 05. GitHub Activity */}
          <GitHubActivitySection repos={repos} loadingRepos={loading} />
          {/* 06. My Experience */}
          <ExperienceSection />
          {/* 07. Certificates */}
          <CertificationsSection />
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
        <MobileBottomNav activeSection={activeSection} onNavigate={handleNavigate} />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        </div>
      </ClickSpark>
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
