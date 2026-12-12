import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'connect', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 py-3.5 sm:py-4 bg-[#FAF7F2]/80 backdrop-blur-md border-b border-[#EAE5DC]/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand in Reference Image Editorial Style */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-left group cursor-pointer flex items-center space-x-3 transition-transform duration-300 hover:scale-105"
        >
          <div className="w-9 h-9 rounded-xl bg-[#C86D51] text-white flex items-center justify-center font-display font-bold text-xs shadow-md transition-colors group-hover:bg-[#1C1917]">
            KR
          </div>
          <img
            src="/reference_avatar.png"
            alt="Kiran Reddy"
            className="w-9 h-9 rounded-full object-cover border border-[#EAE5DC] bg-[#F2ECE2] shadow-sm"
          />
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-wide text-[#1C1917] font-serif-luxury group-hover:text-[#C86D51] transition-colors">
              KIRAN REDDY
            </span>
            <span className="text-[10px] font-mono text-[#78716C] tracking-wider">
              AI/ML ENGINEER
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 px-3 py-1.5 rounded-full border border-[#EAE5DC] shadow-[0_4px_20px_rgba(40,30,20,0.04)] backdrop-blur-2xl bg-[#FAF7F2]/90">
          {sections.map((s) => {
            const isActive = activeSection === s.id;
            return (
              <button
                key={s.id}
                onClick={() => handleNavClick(s.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'text-white bg-[#C86D51] shadow-sm font-semibold scale-105'
                    : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#F2ECE2] hover:scale-105'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handleNavClick('connect')}
            className="hidden sm:inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#C86D51] text-white font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl border border-[#EAE5DC] bg-[#FAF7F2] text-[#1C1917] hover:text-[#C86D51] transition-all cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 p-4 rounded-2xl border border-[#EAE5DC] backdrop-blur-3xl shadow-2xl bg-[#FAF7F2]/95 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => handleNavClick(s.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeSection === s.id
                  ? 'bg-[#C86D51] text-white font-semibold'
                  : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#F2ECE2]'
              }`}
            >
              {s.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('connect')}
            className="w-full mt-2 py-3 rounded-xl bg-[#1C1917] text-white font-semibold text-xs uppercase tracking-wider text-center block"
          >
            Let's Talk
          </button>
        </div>
      )}
    </header>
  );
}
