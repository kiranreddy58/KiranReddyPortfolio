import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/5 py-12 px-6 bg-[#07090e]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Identity & Tagline */}
        <div className="flex flex-col space-y-1 text-center md:text-left">
          <div className="text-sm font-bold font-display text-white tracking-wide">
            KARRI GANESH RAM KIRAN REDDY
          </div>
          <div className="text-xs text-neutral-400 font-mono">
            AI/ML Engineer &bull; Generative AI Developer &bull; Full-Stack Engineer
          </div>
          <div className="text-[11px] text-neutral-500 font-light pt-1">
            Building Intelligent Systems &bull; Developing AI-Powered Products &bull; Solving Real-World Problems
          </div>
        </div>

        {/* Center: Location */}
        <div className="text-xs font-mono text-neutral-400 text-center flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Visakhapatnam &bull; Andhra Pradesh, India</span>
        </div>

        {/* Right: Back to Top */}
        <div className="flex items-center space-x-4">
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 px-4 py-2 rounded-full glass-panel hover:bg-white/10 border border-white/10 text-xs text-neutral-300 hover:text-white transition-all cursor-pointer group shadow-md"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-neutral-500 gap-2">
        <div>
          &copy; {new Date().getFullYear()} Karri Ganesh Ram Kiran Reddy. All rights reserved.
        </div>
        <div>
          ANITS Visakhapatnam &bull; AI &amp; ML
        </div>
      </div>
    </footer>
  );
}
