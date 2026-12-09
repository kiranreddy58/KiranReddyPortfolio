import { ArrowRight, ExternalLink, Github, Linkedin, Code } from 'lucide-react';
import { InteractiveCard } from '../ui/InteractiveCard';

interface HomeSectionProps {
  onExploreWork: () => void;
  onContact: () => void;
}

export function HomeSection({ onExploreWork, onContact }: HomeSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-20 max-w-7xl mx-auto z-10"
    >
      {/* Top Editorial Eyebrow Bar */}
      <div className="flex items-center justify-between border-b border-[#EAE5DC] pb-4 mb-8 text-xs font-mono tracking-widest text-[#78716C]">
        <div className="flex items-center space-x-2">
          <span className="uppercase">AI/ML ENGINEER &bull; GENERATIVE AI</span>
        </div>
        <div
          className="hidden sm:flex items-center space-x-2 text-[#C86D51] hover:text-[#B85D42] transition-colors cursor-pointer"
          onClick={onContact}
        >
          <span className="uppercase font-medium">AVAILABLE FOR FULL-TIME ROLES</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Editorial Masthead Headline */}
      <div className="w-full text-center mb-8 sm:mb-12 select-none overflow-hidden">
        <h1 className="text-[14vw] sm:text-[11vw] font-black leading-none tracking-tighter text-[#1C1917] font-editorial uppercase opacity-95">
          PORTFOLIO
        </h1>
      </div>

      {/* Main Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Clean Editorial Identity */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#78716C] block">
              HELLO, I'M
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold font-serif-luxury text-[#1C1917] tracking-tight leading-[1.08]">
              KIRAN REDDY
            </h2>
            <div className="text-xs sm:text-sm font-mono tracking-widest uppercase text-[#C86D51] font-semibold pt-1">
              AI/ML ENGINEER &bull; GENERATIVE AI DEVELOPER
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#57534E] font-light leading-relaxed max-w-xl">
            Computer Science undergraduate specializing in Artificial Intelligence &amp; Machine Learning at <span className="text-[#1C1917] font-medium">ANITS Visakhapatnam</span> (CGPA 8.17). Engineering end-to-end RAG systems, predictive ML architectures, and high-performance intelligent software.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              onClick={onExploreWork}
              className="px-7 py-3.5 rounded-full bg-[#1C1917] hover:bg-[#C86D51] text-white font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer flex items-center space-x-2"
            >
              <span>Selected Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onContact}
              className="px-7 py-3.5 rounded-full border border-[#D8D1C5] hover:border-[#C86D51] bg-white/40 backdrop-blur-sm text-[#1C1917] hover:text-[#C86D51] font-medium text-xs tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>Get in Touch</span>
            </button>

            <a
              href="https://www.studybrainai.me"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-full border border-[#D8D1C5] hover:border-[#C86D51] bg-[#F2ECE2]/40 backdrop-blur-sm text-[#1C1917] font-medium text-xs tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 hover:scale-105 active:scale-95"
            >
              <span>Live AI Demo</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C86D51]" />
            </a>
          </div>

          {/* Social Profiles */}
          <div className="flex items-center space-x-6 pt-2 text-xs font-mono text-[#78716C]">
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
              <div className="text-2xl font-bold font-editorial text-[#C86D51] tracking-tight">7+</div>
              <div className="text-[10px] text-[#78716C] font-mono tracking-wider uppercase mt-0.5">Production AI</div>
            </InteractiveCard>

            <InteractiveCard
              floatDelay={1.6}
              floatIntensity={3}
              className="p-4 text-center transition-all"
            >
              <div className="text-2xl font-bold font-editorial text-[#1C1917] tracking-tight">99.94%</div>
              <div className="text-[10px] text-[#78716C] font-mono tracking-wider uppercase mt-0.5">Fraud ML Acc</div>
            </InteractiveCard>

            <InteractiveCard
              floatDelay={2.4}
              floatIntensity={4}
              className="p-4 text-center transition-all"
            >
              <div className="text-2xl font-bold font-editorial text-[#C86D51] tracking-tight">SIH '25</div>
              <div className="text-[10px] text-[#78716C] font-mono tracking-wider uppercase mt-0.5">Finalist Lead</div>
            </InteractiveCard>
          </div>
        </div>

        {/* Right Column: Clean Terracotta Circle & 3D Cap Viewport */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] pointer-events-none">
          <div
            className="w-[280px] sm:w-[360px] h-[280px] sm:h-[360px] rounded-full bg-[#C86D51] shadow-2xl transition-transform duration-700 ease-out opacity-90"
            style={{
              boxShadow: '0 25px 60px -15px rgba(200, 109, 81, 0.4)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
