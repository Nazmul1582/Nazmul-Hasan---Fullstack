
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['hero', 'skills', 'experience', 'projects', 'contact'];
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#hero' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Work', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[101] transition-all duration-700 ${
      scrolled ? 'py-4' : 'py-8'
    }`}>
      <div className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${
        scrolled ? 'max-w-5xl' : 'max-w-7xl'
      }`}>
        <div className={`flex justify-between items-center transition-all duration-500 rounded-[2rem] px-8 py-3 ${
          scrolled 
          ? theme === 'dark' 
            ? 'bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]' 
            : 'bg-white/80 backdrop-blur-2xl border border-slate-200 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)]'
          : 'bg-transparent'
        }`}>
          <a href="#" className="text-2xl font-black tracking-tighter group flex items-center gap-2">
            <span className="bg-gradient-to-r from-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              NAZMUL
            </span>
          </a>

          <div className="hidden md:flex gap-2 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all duration-300 ${
                  activeSection === link.href.slice(1) 
                  ? theme === 'dark' ? 'text-white bg-white/10 shadow-inner' : 'text-slate-900 bg-slate-900/5' 
                  : theme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-900/5'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className={`w-px h-4 mx-2 ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`}></div>
            
            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95 ${
                theme === 'dark' ? 'bg-white/5 text-yellow-400 border border-white/10 hover:bg-white/10' : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
              }`}
            >
              {theme === 'dark' ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
              )}
            </button>

            <a 
              href="#contact" 
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black tracking-widest uppercase hover:scale-105 transition-all active:scale-95 shadow-lg ${
                theme === 'dark' ? 'bg-white text-slate-950 hover:bg-cyan-400' : 'bg-slate-900 text-white hover:bg-cyan-600'
              }`}
            >
              HIRE ME
            </a>
          </div>

          <button className={`md:hidden p-2 rounded-xl ${theme === 'dark' ? 'text-slate-400 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-100'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
