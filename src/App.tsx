import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import AboutSection from './components/AboutSection';
import AmbientBackdrop from './components/AmbientBackdrop';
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
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#f4f4f5]">
        <AmbientBackdrop />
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
    </MotionConfig>
  );
}
