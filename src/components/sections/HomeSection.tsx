import { ArrowRight, MapPin, ExternalLink, Github, Linkedin, Code } from 'lucide-react';
import { InteractiveCard } from '../ui/InteractiveCard';

interface HomeSectionProps {
  onExploreWork: () => void;
  onContact: () => void;
}

export function HomeSection({ onExploreWork, onContact }: HomeSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 py-28 max-w-7xl mx-auto z-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto">
        {/* Left Column: Hero Identity & Direct Actions */}
        <div className="lg:col-span-8 space-y-7">
          {/* Status & Location Pill */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-panel border border-white/10 text-xs text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[11px] tracking-wide text-neutral-200">
                Available for AI/ML &amp; SDE Roles
              </span>
            </div>

            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full glass-panel border border-white/10 text-[11px] text-neutral-400 font-mono">
              <MapPin className="w-3 h-3 text-slate-400" />
              <span>Visakhapatnam, Andhra Pradesh, India</span>
            </div>
          </div>

          {/* Title & Name */}
          <div className="space-y-3">
            <div className="text-xs sm:text-sm font-mono tracking-widest text-slate-400 uppercase">
              AI/ML Engineer &bull; Generative AI &bull; Full-Stack
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] font-display">
              KARRI GANESH <br />
              <span className="text-gradient">RAM KIRAN REDDY</span>
            </h1>

            <p className="text-lg sm:text-xl text-neutral-300 font-light max-w-2xl leading-snug">
              Building Intelligent Systems <span className="text-slate-500">&bull;</span> Developing AI-Powered Products <span className="text-slate-500">&bull;</span> Solving Real-World Problems
            </p>
          </div>

          <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed max-w-xl">
            Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at <span className="text-white font-medium">ANITS Visakhapatnam</span> (CGPA 8.17). Experienced in engineering end-to-end RAG pipelines, predictive maintenance architectures, financial fraud classification, and production full-stack software.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3.5 pt-1">
            <button
              onClick={onExploreWork}
              className="px-7 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-all duration-300 shadow-md cursor-pointer flex items-center space-x-2"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onContact}
              className="px-7 py-3 rounded-full glass-panel hover:bg-white/10 border border-white/15 hover:border-slate-300 text-white font-medium text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center space-x-2"
            >
              <span>Contact Me</span>
            </button>

            <a
              href="https://www.studybrainai.me"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-full glass-panel border border-white/10 hover:border-white/30 text-slate-300 hover:text-white font-medium text-xs tracking-wider uppercase transition-all duration-300 flex items-center space-x-1.5"
            >
              <span>Live AI App</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Social Profiles */}
          <div className="flex items-center space-x-4 pt-1 text-xs font-mono text-neutral-400">
            <a
              href="https://github.com/kiranreddy58"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4 text-white" />
              <span>GitHub</span>
            </a>
            <span className="text-white/20">&bull;</span>
            <a
              href="https://www.linkedin.com/in/karri-ganesh-ram-kiran-reddy-92589a325/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4 text-blue-400" />
              <span>LinkedIn</span>
            </a>
            <span className="text-white/20">&bull;</span>
            <a
              href="https://leetcode.com/u/kiranreddy08/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 hover:text-white transition-colors"
            >
              <Code className="w-4 h-4 text-amber-400" />
              <span>LeetCode</span>
            </a>
          </div>

          {/* Performance Highlight Metrics (Movable Cards) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 max-w-xl">
            <InteractiveCard className="p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-bold font-display text-white">8.17</div>
              <div className="text-[10px] text-neutral-400 font-mono tracking-tight uppercase">ANITS CGPA</div>
            </InteractiveCard>

            <InteractiveCard className="p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-bold font-display text-slate-200">7+</div>
              <div className="text-[10px] text-neutral-400 font-mono tracking-tight uppercase">AI Products</div>
            </InteractiveCard>

            <InteractiveCard className="p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-bold font-display text-slate-200">99.94%</div>
              <div className="text-[10px] text-neutral-400 font-mono tracking-tight uppercase">Fraud ML Acc</div>
            </InteractiveCard>

            <InteractiveCard className="p-3.5 text-center">
              <div className="text-xl sm:text-2xl font-bold font-display text-slate-200">SIH '25</div>
              <div className="text-[10px] text-neutral-400 font-mono tracking-tight uppercase">Finalist Lead</div>
            </InteractiveCard>
          </div>
        </div>

        {/* Right Column: Left open for the 3D Upper-Body Avatar and Docked Cap */}
        <div className="lg:col-span-4 hidden lg:block" />
      </div>
    </section>
  );
}
