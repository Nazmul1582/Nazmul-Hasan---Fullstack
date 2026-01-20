import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import AIChat from './components/AIChat';
import SEO from './components/SEO';
import CustomCursor from './components/CustomCursor';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'bg-[#020617] text-slate-50' : 'bg-slate-50 text-slate-900'} relative selection:bg-cyan-500/30`}>
      {/* Custom Mouse Cursor */}
      <CustomCursor theme={theme} />
      
      {/* Dynamic Metadata and SEO management */}
      <SEO />

      {/* Dynamic Background with Mesh Gradients */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className={`absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[140px] animate-glow ${theme === 'dark' ? 'bg-blue-900/10' : 'bg-blue-200/40'}`}></div>
        <div className={`absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[140px] animate-glow ${theme === 'dark' ? 'bg-emerald-900/10' : 'bg-emerald-200/40'}`} style={{ animationDelay: '4s' }}></div>
        <div className={`absolute top-[30%] right-[10%] w-[40%] h-[40%] rounded-full blur-[120px] animate-glow ${theme === 'dark' ? 'bg-indigo-900/5' : 'bg-indigo-100/30'}`} style={{ animationDelay: '2s' }}></div>
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="relative">
        <Hero theme={theme} />
        <Skills theme={theme} />
        <Experience theme={theme} />
        <Projects theme={theme} />
        <Contact theme={theme} />
      </main>

      <footer className={`py-20 px-6 border-t transition-colors duration-500 ${theme === 'dark' ? 'border-slate-900 bg-slate-950/90' : 'border-slate-200 bg-white/90'} backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-black tracking-tighter bg-gradient-to-r from-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              Nazmul.Hasan
            </h2>
            <p className={`text-sm mt-2 font-mono ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
              &lt;Engineering the future of backend /&gt;
            </p>
          </div>
          <div className={`flex gap-10 text-sm font-bold tracking-widest uppercase ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
            <a href="#" className="hover:text-cyan-500 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-cyan-500 transition-colors">GitHub</a>
            <a href="#" className="hover:text-cyan-500 transition-colors">Twitter</a>
          </div>
          <div className={`text-xs font-mono ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
            © {new Date().getFullYear()} Md. Nazmul Hasan. Handcrafted with React.
          </div>
        </div>
      </footer>

      {/* Floating Action Button for AI Chat */}
      <button 
        onClick={() => setIsChatOpen(!isChatOpen)}
        className={`fixed bottom-8 right-8 z-50 p-4 rounded-full shadow-2xl transition-all duration-500 group overflow-hidden ${
          isChatOpen ? 'bg-red-500 rotate-90 scale-90' : 'bg-gradient-to-br from-cyan-500 via-blue-600 to-emerald-500 hover:scale-110 active:scale-95'
        }`}
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        <div className="relative flex items-center gap-2">
          {isChatOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 8-9.04 9.06a2.82 2.82 0 1 0 3.98 3.98L16 12"/><circle cx="17" cy="7" r="5"/></svg>
              <span className="hidden lg:block pr-2 font-bold text-xs uppercase tracking-tighter text-white">Talk to my AI</span>
            </>
          )}
        </div>
      </button>

      {/* AIChat Component */}
      <AIChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} theme={theme} />
    </div>
  );
};

export default App;