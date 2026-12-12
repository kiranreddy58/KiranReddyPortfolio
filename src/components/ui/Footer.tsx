import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[#EAE5DC] py-10 px-6 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
          <span className="text-xs font-bold text-[#1C1917] tracking-wider font-serif-luxury">
            KIRAN REDDY
          </span>
          <span className="text-xs text-[#D8D1C5]">&bull;</span>
          <span className="text-xs text-[#78716C] font-mono">
            AI/ML Engineer | Generative AI Developer
          </span>
        </div>

        <div className="flex items-center space-x-4 text-xs font-mono text-[#78716C]">
          <a href="https://github.com/kiranreddy58" target="_blank" rel="noreferrer" className="hover:text-[#C86D51] transition-colors">
            GitHub
          </a>
          <span className="text-[#D8D1C5]">&middot;</span>
          <a href="https://www.linkedin.com/in/karri-ganesh-ram-kiran-reddy-92589a325/" target="_blank" rel="noreferrer" className="hover:text-[#C86D51] transition-colors">
            LinkedIn
          </a>
          <span className="text-[#D8D1C5]">&middot;</span>
          <a href="https://leetcode.com/u/kiranreddy08/" target="_blank" rel="noreferrer" className="hover:text-[#C86D51] transition-colors">
            LeetCode
          </a>
          <span className="text-[#D8D1C5]">&middot;</span>
          <a href="mailto:kiranreddy0580@gmail.com" className="hover:text-[#C86D51] transition-colors">
            Email
          </a>
        </div>

        <div className="flex items-center space-x-6 text-xs font-mono text-[#78716C]">
          <span>&copy; 2026 Karri Ganesh Ram Kiran Reddy. All Rights Reserved.</span>
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-[#1C1917] hover:text-[#C86D51] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#C86D51]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
