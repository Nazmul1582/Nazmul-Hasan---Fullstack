
import React from 'react';

interface HeroProps {
  theme: 'dark' | 'light';
}

const Hero: React.FC<HeroProps> = ({ theme }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        
        <div className="space-y-10 z-10">
          <div className={`inline-flex items-center gap-3 px-4 py-1.5 rounded-full backdrop-blur-md border text-[10px] font-black tracking-[0.2em] uppercase ${
            theme === 'dark' ? 'bg-white/5 border-white/10 text-cyan-400' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-600'
          }`}>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
            </span>
            Architecting Backend Solutions
          </div>
          
          <h1 className={`text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Md. Nazmul <br />
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500 bg-clip-text text-transparent">Hasan.</span>
          </h1>
          
          <p className={`text-xl max-w-xl leading-relaxed font-light ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            A software engineer with <span className={theme === 'dark' ? 'text-slate-100' : 'text-slate-900 font-semibold'}>2 years</span> of shipping high-impact interfaces, now focusing on building <span className="text-emerald-500 font-semibold italic underline decoration-emerald-500/30 underline-offset-4">scalable, logic-heavy backend systems</span>.
          </p>

          <div className="flex flex-wrap gap-5 pt-4">
            <a 
              href="#projects" 
              className="px-10 py-5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all flex items-center gap-3 group"
            >
              Explore Projects
              <svg className="group-hover:translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a 
              href="#skills" 
              className={`px-10 py-5 backdrop-blur-xl border rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                theme === 'dark' ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-slate-200/50 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              My Stack
            </a>
          </div>

          <div className={`grid grid-cols-3 gap-8 pt-12 border-t ${theme === 'dark' ? 'border-white/5' : 'border-slate-200'}`}>
            <div className="space-y-1">
              <span className={`text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>2Y+</span>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest leading-none">Experience</p>
            </div>
            <div className="space-y-1">
              <span className={`text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>15+</span>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest leading-none">Projects</p>
            </div>
            <div className="space-y-1">
              <span className={`text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>∞</span>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest leading-none">Curiosity</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 hidden lg:block">
          <div className="relative w-full aspect-square max-w-[500px] ml-auto">
            <div className={`absolute inset-0 backdrop-blur-2xl border rounded-[3.5rem] overflow-hidden shadow-2xl group transition-all duration-700 hover:scale-[1.02] ${
              theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/90 border-slate-200'
            }`}>
              <div className="p-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="space-y-3">
                    <div className="w-16 h-1.5 bg-cyan-500 rounded-full"></div>
                    <div className="w-24 h-1.5 bg-cyan-500/40 rounded-full"></div>
                  </div>
                  <div className={`px-3 py-1.5 rounded-xl border mono text-[10px] font-bold backdrop-blur-md ${
                    theme === 'dark' ? 'bg-white/5 border-white/10 text-cyan-400' : 'bg-slate-100 border-slate-200 text-cyan-600'
                  }`}>
                    VUE.JS / PINIA
                  </div>
                </div>

                <div className="relative group/card">
                   <div className="absolute -inset-4 bg-emerald-500/10 rounded-2xl blur-2xl opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
                   <div className={`relative z-10 backdrop-blur-xl p-8 rounded-3xl border shadow-2xl mono text-xs leading-relaxed ${
                     theme === 'dark' ? 'bg-black/40 border-white/10 text-emerald-400' : 'bg-slate-900 border-slate-800 text-emerald-300'
                   }`}>
                      <div className="flex gap-2 mb-4 border-b border-white/5 pb-2">
                         <div className="w-2 h-2 rounded-full bg-red-500/30"></div>
                         <div className="w-2 h-2 rounded-full bg-yellow-500/30"></div>
                         <div className="w-2 h-2 rounded-full bg-green-500/30"></div>
                      </div>
                      <pre className="overflow-x-auto">
{`class Developer {
  constructor() {
    this.name = "Nazmul";
    this.focus = "Backend";
    this.mode = "Scaling...";
  }

  async build() {
    return await architecture.deploy();
  }
}`}
                      </pre>
                   </div>
                </div>

                <div className="flex justify-between items-end">
                   <div className="flex -space-x-4">
                      {['V', 'R', 'N', 'G'].map((char, i) => (
                        <div key={i} className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center text-xs font-black shadow-xl backdrop-blur-lg text-white ${
                          i % 2 === 0 ? 'bg-cyan-600/40 border-cyan-400/20' : 'bg-emerald-600/40 border-emerald-400/20'
                        }`}>{char}</div>
                      ))}
                   </div>
                   <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">Server Status</span>
                      <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-mono font-bold">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"></div>
                        ACTIVE_NODE_ID_7
                      </div>
                   </div>
                </div>
              </div>
            </div>
            
            <div className={`absolute -top-10 -right-10 p-6 backdrop-blur-2xl rounded-3xl border shadow-2xl animate-bounce ${
              theme === 'dark' ? 'bg-white/5 border-white/10 shadow-black' : 'bg-white border-slate-200'
            }`} style={{animationDuration: '6s'}}>
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 15h2"/><path d="M13 9h2"/></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
