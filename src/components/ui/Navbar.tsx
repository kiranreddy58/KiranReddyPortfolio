import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About & Exp' },
    { id: 'skills', label: 'AI & Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'connect', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Flagship Brand */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-left group cursor-pointer flex items-center space-x-3"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 border border-white/15 flex items-center justify-center font-display font-bold text-xs text-white shadow-md">
            KR
          </div>
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-bold tracking-wider text-white group-hover:text-slate-300 transition-colors font-display">
              KARRI GANESH RAM KIRAN REDDY
            </span>
            <span className="text-[10px] font-mono text-neutral-400 tracking-tight hidden sm:inline">
              AI/ML ENGINEER &bull; GENERATIVE AI &bull; FULL-STACK
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 px-4 py-1.5 rounded-full glass-panel border border-white/10 shadow-xl backdrop-blur-xl bg-[#080a0f]/80">
          {sections.map((s) => {
            const isActive = activeSection === s.id;
            return (
              <button
                key={s.id}
                onClick={() => handleNavClick(s.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white bg-white/15 shadow-sm border border-white/10 font-semibold'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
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
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-white hover:bg-neutral-200 text-black font-semibold text-xs tracking-wide transition-all duration-300 shadow-md cursor-pointer"
          >
            Hire Me
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-full glass-panel border border-white/10 text-neutral-300 hover:text-white"
            aria-label="Open Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 p-4 rounded-2xl glass-panel border border-white/10 backdrop-blur-2xl shadow-2xl bg-[#080b12]/95 space-y-2">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => handleNavClick(s.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeSection === s.id
                  ? 'bg-white/15 text-white font-semibold'
                  : 'text-neutral-300 hover:bg-white/5'
              }`}
            >
              {s.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('connect')}
            className="w-full mt-2 py-2.5 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase text-center"
          >
            Hire Me / Contact
          </button>
        </div>
      )}
    </header>
  );
}
