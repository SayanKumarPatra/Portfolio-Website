import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AcademicResultsSection } from './components/AcademicResultsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ArtisticJourneySection } from './components/ArtisticJourneySection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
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

export default function App() {
  // Active navigation state updates ONLY on explicit user click/tap (never on page scroll)
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const { repos, loading } = useGitHubRepos();

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-canvas min-h-screen flex flex-col text-white selection:bg-[#812BFF] selection:text-white overflow-x-clip">
        <Header activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="flex-1">
          <Hero onNavigate={handleNavigate} />
          <StatsBar repoCount={repos.length} loadingRepos={loading} />
          <AboutSection onNavigate={handleNavigate} />
          <StorySection />
          <EducationSection />
          <AcademicResultsSection />
          <CertificationsSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection repos={repos} onSelectProject={setSelectedProject} />
          <AchievementsSection />
          <ArtisticJourneySection />
          <VisionSection />
          <ContactSection />
        </main>

        <Footer onNavigate={handleNavigate} />
        <MobileBottomNav activeSection={activeSection} onNavigate={handleNavigate} />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
