import { useMemo } from 'react';
import { AboutEducation } from './components/AboutEducation';
import { Achievements } from './components/Achievements';
import { CertificationsAndClubs } from './components/CertificationsAndClubs';
import { ContactFooter } from './components/ContactFooter';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { NAV_ITEMS } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds, 'about');

  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#4B5563]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:ig-gradient focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <AboutEducation />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <CertificationsAndClubs />
        <ContactFooter />
      </main>
    </div>
  );
}
