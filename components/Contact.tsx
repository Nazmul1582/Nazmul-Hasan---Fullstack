
import React from 'react';

// Added interface to fix Prop assignment error in App.tsx
interface ContactProps {
  theme: 'dark' | 'light';
}

const Contact: React.FC<ContactProps> = ({ theme }) => {
  return (
    <section id="contact" className="py-40 px-6 relative overflow-hidden scroll-mt-20">
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] ${theme === 'dark' ? 'bg-blue-900/5' : 'bg-blue-200/20'} rounded-full blur-[200px] pointer-events-none`}></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-32">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-emerald-500 text-sm font-black tracking-[0.4em] uppercase">Collaborate</h2>
              {/* Dynamic heading colors */}
              <h3 className={`text-6xl md:text-8xl font-black tracking-tighter leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                Let's Build <br />
                <span className={`${theme === 'dark' ? 'text-slate-700 [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]' : 'text-slate-200 [-webkit-text-stroke:1px_#0f172a]'}`}>The Next</span> <br />
                Major Scale.
              </h3>
            </div>
            
            <p className={`text-xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'} font-light leading-relaxed max-w-lg`}>
              I am currently open to high-impact opportunities in backend architecture. If you value clean code and systematic scaling, we should talk.
            </p>

            <div className="space-y-8 pt-8">
              <div className="flex items-center gap-8 group cursor-pointer">
                <div className={`w-16 h-16 rounded-[1.5rem] ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'} backdrop-blur-md border flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-400/10 group-hover:border-cyan-500/50 transition-all duration-500 shadow-xl`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H17.5C20 5 22 7 22 9.5Z"/><path d="m2 9.5 10 6 10-6"/></svg>
                </div>
                <div>
                  <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Direct Communication</h5>
                  {/* Dynamic email color */}
                  <p className={`text-xl font-bold hover:text-cyan-400 transition-colors ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>hello@nazmul.dev</p>
                </div>
              </div>
              
              <div className="flex items-center gap-8 group cursor-pointer">
                <div className={`w-16 h-16 rounded-[1.5rem] ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'} backdrop-blur-md border flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-400/10 group-hover:border-emerald-500/50 transition-all duration-500 shadow-xl`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Current Base</h5>
                  {/* Dynamic location color */}
                  <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-[3rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className={`relative ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'} backdrop-blur-3xl border p-10 md:p-14 rounded-[3.5rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]`}>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Full Identity</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className={`w-full ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'} border rounded-2xl px-6 py-5 text-sm focus:outline-none focus:border-cyan-400/50 transition-all placeholder:text-slate-400`}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@nexus.com" 
                      className={`w-full ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'} border rounded-2xl px-6 py-5 text-sm focus:outline-none focus:border-cyan-400/50 transition-all placeholder:text-slate-400`}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Project Vision</label>
                  <textarea 
                    rows={5} 
                    placeholder="Briefly describe the challenge or scope..." 
                    className={`w-full ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'} border rounded-[2.5rem] px-6 py-6 text-sm focus:outline-none focus:border-cyan-400/50 transition-all resize-none placeholder:text-slate-400`}
                  ></textarea>
                </div>
                {/* Dynamic button style */}
                <button className={`w-full py-6 rounded-[2.5rem] font-black tracking-[0.4em] uppercase text-xs transition-all active:scale-[0.98] shadow-2xl ${theme === 'dark' ? 'bg-white text-slate-950 hover:bg-cyan-400' : 'bg-slate-900 text-white hover:bg-cyan-600'}`}>
                  Initialize Contact
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
