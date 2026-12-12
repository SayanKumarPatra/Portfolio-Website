import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeGithubSection } from './components/ResumeGithubSection';
import { SkillsSection } from './components/SkillsSection';
import { TechStrip } from './components/TechStrip';
import type { ProjectItem } from './config/portfolio';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'resume', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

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
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleOpenTemplateModal = () => {
    setSelectedProject(null);
    setModalOpen(true);
  };

  const handleSelectProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface-container-lowest text-dark-on-surface font-body">
      {/* Unified Hero & Sticky Top Navigation Wrapper */}
      <div className="hero-atmosphere border-b border-dark-outline-variant">
        <Header activeSection={activeSection} />
        <Hero />
      </div>

      {/* Technologies I Work With Strip */}
      <TechStrip />

      <main className="flex-1">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          onOpenCaseStudyTemplate={handleOpenTemplateModal}
          onSelectProject={handleSelectProject}
        />
        <ResumeGithubSection />
        <ContactSection />
      </main>

      <Footer />

      <CaseStudyModal
        open={modalOpen}
        project={selectedProject}
        onClose={handleCloseModal}
      />
    </div>
  );
}
