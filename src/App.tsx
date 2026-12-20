import { useState } from 'react';
import type { ProjectItem } from './data/portfolio';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Stack } from './components/Stack';
import { Journey } from './components/Journey';
import { Lab } from './components/Lab';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-[#070709] text-[#EDEFF3]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#dfd0b2] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#070709]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Projects onSelectProject={setSelectedProject} />
        <Stack />
        <Journey />
        <Lab />
        <Contact />
      </main>

      <Footer />

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
