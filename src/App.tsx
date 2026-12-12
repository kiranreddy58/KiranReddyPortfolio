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
  const [activeSection, setActiveSection] = useState('home');
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Mouse tracking normalized [-1, 1] without triggering React re-renders
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 2. Scroll and Accurate Section Detection
  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'connect'];

    const updateScrollMetrics = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      scrollProgressRef.current = progress;

      const triggerY = window.innerHeight * 0.42;
      let nextSection = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          nextSection = id;
        }
      }

      setActiveSection((prev) => (prev === nextSection ? prev : nextSection));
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
        scrollProgressRef={scrollProgressRef}
        mouseRef={mouseRef}
      />

      {/* Top Clean Minimal Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* 5 Main Portfolio Sections */}
      <main className="relative z-10 space-y-12 sm:space-y-24">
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
