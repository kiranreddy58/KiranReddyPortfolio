import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[#EAE5DC] py-10 px-6 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-bold text-[#1C1917] tracking-wider font-serif-luxury">
            KIRAN REDDY
          </span>
          <span className="text-xs text-[#D8D1C5]">&bull;</span>
          <span className="text-xs text-[#78716C] font-mono">
            AI/ML Engineer &bull; Generative AI
          </span>
        </div>

        <div className="flex items-center space-x-6 text-xs font-mono text-[#78716C]">
          <span>&copy; {new Date().getFullYear()} Karri Ganesh Ram Kiran Reddy</span>
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-[#1C1917] hover:text-[#C86D51] transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#C86D51]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
