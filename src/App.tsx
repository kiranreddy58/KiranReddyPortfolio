import { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PortfolioCanvas } from './components/canvas/PortfolioCanvas';
import { Navbar } from './components/ui/Navbar';
import { CustomCursor } from './components/ui/CustomCursor';
import { CollidingLoader } from './components/intro/CollidingLoader';
import { HomeSection } from './components/sections/HomeSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ConnectSection } from './components/sections/ConnectSection';
import { Footer } from './components/ui/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Mouse tracking normalized [-1, 1]
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMouse({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 2. Scroll and Section Detection
  useEffect(() => {
    const updateScrollMetrics = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      setScrollProgress(progress);

      if (progress < 0.18) {
        setActiveSection('home');
      } else if (progress < 0.40) {
        setActiveSection('about');
      } else if (progress < 0.65) {
        setActiveSection('skills');
      } else if (progress < 0.85) {
        setActiveSection('projects');
      } else {
        setActiveSection('connect');
      }
    };

    window.addEventListener('scroll', updateScrollMetrics, { passive: true });
    window.addEventListener('resize', updateScrollMetrics);
    updateScrollMetrics();

    return () => {
      window.removeEventListener('scroll', updateScrollMetrics);
      window.removeEventListener('resize', updateScrollMetrics);
    };
  }, []);

  // Smooth scroll navigation
  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C86D51]/20 selection:text-[#1C1917]"
    >
      {/* Loading Screen: Letters from corners collide, spark, and bounce on every refresh */}
      {isLoading && (
        <CollidingLoader onComplete={() => setIsLoading(false)} />
      )}

      {/* Luxury Custom Pointer */}
      <CustomCursor />

      {/* Persistent 3D Upper-Body Avatar & Storytelling Cap Canvas */}
      <PortfolioCanvas
        scrollProgress={scrollProgress}
        mouse={mouse}
      />

      {/* Top Clean Minimal Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* 5 Main Portfolio Sections */}
      <main className="relative z-10 space-y-24">
        <HomeSection
          onExploreWork={() => handleNavigate('projects')}
          onContact={() => handleNavigate('connect')}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ConnectSection />
      </main>

      {/* Minimal Clean Footer */}
      <Footer />
    </div>
  );
}

export default App;
