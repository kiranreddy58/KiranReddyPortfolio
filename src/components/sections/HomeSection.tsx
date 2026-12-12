import { useEffect, useRef } from 'react';
import { ArrowRight, Download, Github, Linkedin, Code, Mail } from 'lucide-react';
import { InteractiveCard } from '../ui/InteractiveCard';

interface HomeSectionProps {
  onExploreWork: () => void;
  onContact: () => void;
}

export function HomeSection({ onExploreWork, onContact }: HomeSectionProps) {
  const avatarWrapRef = useRef<HTMLDivElement>(null);

  // Smooth mouse-following parallax + subtle 3D tilt for the hero avatar
  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (avatarWrapRef.current) {
        const moveX = currentX * 18;
        const moveY = currentY * 12;
        const rotY = currentX * 8;
        const rotX = -currentY * 6;
        avatarWrapRef.current.style.transform = `perspective(900px) translate3d(${moveX}px, ${moveY}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }

      animId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-20 max-w-7xl mx-auto z-10"
    >
      {/* Top Editorial Eyebrow Bar */}
      <div className="flex items-center justify-between border-b border-[#EAE5DC] pb-4 mb-8 text-xs font-mono tracking-widest text-[#78716C]">
        <div className="flex items-center space-x-2">
          <span className="uppercase">B.TECH CSE (AI &amp; ML) &bull; ANITS</span>
        </div>
        <div
          className="hidden sm:flex items-center space-x-2 text-[#C86D51] hover:text-[#B85D42] transition-colors cursor-pointer"
          onClick={onContact}
        >
          <span className="uppercase font-medium">OPEN TO FULL-TIME OPPORTUNITIES</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Editorial Masthead Headline */}
      <div className="w-full text-center mb-8 sm:mb-12 select-none">
        <h1 className="text-[14vw] sm:text-[11vw] font-black leading-none tracking-tighter text-[#1C1917] font-editorial uppercase opacity-95">
          PORTFOLIO
        </h1>
      </div>

      {/* Main Hero Split */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Clean Editorial Identity */}
        <div className="relative z-10 lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#78716C] block">
              HELLO, I'M
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold font-serif-luxury text-[#1C1917] tracking-tight leading-[1.08]">
              KIRAN REDDY
            </h2>
            <div className="text-xs sm:text-sm font-mono tracking-widest uppercase text-[#C86D51] font-semibold pt-1">
              AI/ML ENGINEER | GENERATIVE AI DEVELOPER
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#57534E] font-light leading-relaxed max-w-xl">
            I am a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at <span className="text-[#1C1917] font-medium">Anil Neerukonda Institute of Technology and Sciences (ANITS)</span>, Visakhapatnam (CGPA 8.17/10). I build intelligent applications using Machine Learning, Generative AI, Retrieval-Augmented Generation (RAG), and modern full-stack technologies.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              onClick={onExploreWork}
              className="px-7 py-3.5 rounded-full bg-[#1C1917] hover:bg-[#C86D51] text-white font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer flex items-center space-x-2"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onContact}
              className="px-7 py-3.5 rounded-full border border-[#D8D1C5] hover:border-[#C86D51] bg-white/60 backdrop-blur-sm text-[#1C1917] hover:text-[#C86D51] font-medium text-xs tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>Let&apos;s Connect</span>
            </button>

            <a
              href="/resume.pdf"
              download="Kiran_Reddy_Resume.pdf"
              className="px-6 py-3.5 rounded-full border border-[#D8D1C5] hover:border-[#C86D51] bg-[#F2ECE2]/60 backdrop-blur-sm text-[#1C1917] hover:text-[#C86D51] font-medium text-xs tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 hover:scale-105 active:scale-95"
            >
              <span>Download Resume</span>
              <Download className="w-3.5 h-3.5 text-[#C86D51]" />
            </a>
          </div>

          {/* Social Profiles */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-mono text-[#78716C]">
            <a
              href="https://github.com/kiranreddy58"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-2 hover:text-[#C86D51] transition-all hover:scale-105"
            >
              <Github className="w-4 h-4 text-[#1C1917]" />
              <span>GitHub</span>
            </a>
            <span className="text-[#D8D1C5]">&bull;</span>
            <a
              href="https://www.linkedin.com/in/karri-ganesh-ram-kiran-reddy-92589a325/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-2 hover:text-[#C86D51] transition-all hover:scale-105"
            >
              <Linkedin className="w-4 h-4 text-[#C86D51]" />
              <span>LinkedIn</span>
            </a>
            <span className="text-[#D8D1C5]">&bull;</span>
            <a
              href="https://leetcode.com/u/kiranreddy08/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-2 hover:text-[#C86D51] transition-all hover:scale-105"
            >
              <Code className="w-4 h-4 text-[#1C1917]" />
              <span>LeetCode</span>
            </a>
            <span className="text-[#D8D1C5]">&bull;</span>
            <a
              href="mailto:kiranreddy0580@gmail.com"
              className="flex items-center space-x-2 hover:text-[#C86D51] transition-all hover:scale-105"
            >
              <Mail className="w-4 h-4 text-[#C86D51]" />
              <span>Email</span>
            </a>
          </div>

          {/* Metric Highlight Cards in Semi-transparent Frosted Glass */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 max-w-xl">
            <InteractiveCard
              floatDelay={0}
              floatIntensity={3}
              className="p-4 text-center transition-all"
            >
              <div className="text-2xl font-bold font-editorial text-[#1C1917] tracking-tight">8.17</div>
              <div className="text-[10px] text-[#78716C] font-mono tracking-wider uppercase mt-0.5">ANITS CGPA</div>
            </InteractiveCard>

            <InteractiveCard
              floatDelay={0.8}
              floatIntensity={4}
              className="p-4 text-center transition-all"
            >
              <div className="text-2xl font-bold font-editorial text-[#C86D51] tracking-tight">2</div>
              <div className="text-[10px] text-[#78716C] font-mono tracking-wider uppercase mt-0.5">Internships</div>
            </InteractiveCard>

            <InteractiveCard
              floatDelay={1.6}
              floatIntensity={3}
              className="p-4 text-center transition-all"
            >
              <div className="text-2xl font-bold font-editorial text-[#1C1917] tracking-tight">98.05%</div>
              <div className="text-[10px] text-[#78716C] font-mono tracking-wider uppercase mt-0.5">ML Accuracy</div>
            </InteractiveCard>

            <InteractiveCard
              floatDelay={2.4}
              floatIntensity={4}
              className="p-4 text-center transition-all"
            >
              <div className="text-2xl font-bold font-editorial text-[#C86D51] tracking-tight">SIH &apos;25</div>
              <div className="text-[10px] text-[#78716C] font-mono tracking-wider uppercase mt-0.5">Top 10 / 200+</div>
            </InteractiveCard>
          </div>
        </div>

        {/* Right Column: Hero Avatar (subtle background behind text on smaller screens, right column on desktop) */}
        <div className="absolute inset-0 z-0 opacity-15 sm:opacity-20 lg:opacity-100 lg:static lg:z-auto lg:col-span-5 flex items-center justify-center min-h-[380px] sm:min-h-[440px] pointer-events-none select-none overflow-hidden lg:overflow-visible">
          <div
            ref={avatarWrapRef}
            className="relative will-change-transform flex items-center justify-center"
          >
            <img
              src="/reference_avatar.png"
              alt="Kiran Reddy Avatar"
              className="w-[320px] sm:w-[400px] lg:w-[430px] h-auto object-contain drop-shadow-[0_24px_40px_rgba(28,25,23,0.16)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
