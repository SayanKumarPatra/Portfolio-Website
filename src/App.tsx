import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AcademicResultsSection } from './components/AcademicResultsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GitHubSection } from './components/GitHubSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { StatsBar } from './components/StatsBar';
import { StorySection } from './components/StorySection';
import { VisionSection } from './components/VisionSection';
import type { FeaturedProject } from './config/portfolio';
import { useGitHubRepos } from './hooks/useGitHubRepos';

const SECTION_IDS = [
  'home',
  'about',
  'story',
  'education',
  'results',
  'certifications',
  'experience',
  'skills',
  'projects',
  'github',
  'achievements',
  'vision',
  'contact',
] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const { repos, loading, error } = useGitHubRepos();

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -58% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-canvas min-h-screen flex flex-col text-white selection:bg-[#812BFF] selection:text-white">
        <Header activeSection={activeSection} />

        <main className="flex-1">
          <Hero />
          <StatsBar repoCount={repos.length} loadingRepos={loading} />
          <AboutSection />
          <StorySection />
          <EducationSection />
          <AcademicResultsSection />
          <CertificationsSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection repos={repos} onSelectProject={setSelectedProject} />
          <GitHubSection repos={repos} loading={loading} error={error} />
          <AchievementsSection />
          <VisionSection />
          <ContactSection />
        </main>

        <Footer />
        <MobileBottomNav activeSection={activeSection} />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
