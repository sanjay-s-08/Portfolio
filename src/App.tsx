import { useState } from 'react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import CredentialsSection from './components/CredentialsSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import SkillsSection from './components/SkillsSection';

export default function App() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#090b0e] text-[#f4f4f5]">
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      <main>
        <Hero
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenProjectModal={() => setProjectModalOpen(true)}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onOpenModal={() => setProjectModalOpen(true)} />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
