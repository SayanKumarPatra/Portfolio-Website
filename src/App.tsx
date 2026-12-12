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
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { useGitHubRepos } from './hooks/useGitHubRepos';

function PortfolioShell() {
  // Active navigation state updates strictly on explicit user click/tap (never on page scroll)
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const { repos, loading } = useGitHubRepos();

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-canvas min-h-screen flex flex-col overflow-x-clip">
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

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
