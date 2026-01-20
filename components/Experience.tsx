
import React from 'react';

// Added interface to fix Prop assignment error in App.tsx
interface ExperienceProps {
  theme: 'dark' | 'light';
}

const Experience: React.FC<ExperienceProps> = ({ theme }) => {
  return (
    <section id="experience" className="py-32 px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="mb-24 space-y-4">
          <h2 className="text-cyan-500 text-sm font-black tracking-[0.4em] uppercase">The Road So Far</h2>
          {/* Made text color dynamic based on theme */}
          <h3 className={`text-5xl font-black tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Industry <span className="text-emerald-400">Chapters.</span></h3>
        </div>

        <div className={`relative border-l-2 ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'} pl-12 ml-6 space-y-24`}>
          <div className="relative">
            {/* Dynamic border color for timeline point */}
            <div className={`absolute -left-[61px] top-0 w-8 h-8 rounded-full bg-cyan-500 border-8 ${theme === 'dark' ? 'border-[#020617]' : 'border-slate-50'} shadow-[0_0_25px_rgba(6,182,212,0.6)]`}></div>
            <div className="space-y-6">
              <div className={`inline-block px-4 py-1.5 rounded-xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'} backdrop-blur-md border text-cyan-400 font-mono text-[10px] font-black uppercase tracking-widest`}>
                2022 — Present
              </div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  {/* Dynamic title color */}
                  <h4 className={`text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Senior Web Developer</h4>
                  <p className="text-slate-400 font-bold tracking-widest uppercase text-xs mt-1">Leading Software Solutions Ltd.</p>
                </div>
              </div>
              <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'} text-lg leading-relaxed font-light`}>
                Leading the frontend strategy for enterprise-grade SaaS products. Spearheading the migration from REST to GraphQL, resulting in a 40% boost in initial load times.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Vue 3', 'GraphQL', 'Pinia', 'Enterprise UI', 'Code Reviews'].map(tag => (
                  <span key={tag} className={`px-3 py-1.5 rounded-xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'} backdrop-blur-sm text-slate-400 text-[10px] font-bold border tracking-tighter uppercase`}>{tag}</span>
                ))}
              </div>
              <div className={`mt-8 p-8 rounded-[2.5rem] ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'} backdrop-blur-xl border shadow-2xl`}>
                 <p className={`italic ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'} font-light leading-relaxed text-lg`}>
                   "Nazmul has a rare ability to bridge the gap between pixel-perfect design and complex data orchestration."
                 </p>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Dynamic border color for timeline point */}
            <div className={`absolute -left-[61px] top-0 w-8 h-8 rounded-full ${theme === 'dark' ? 'bg-white/10 border-[#020617]' : 'bg-slate-200 border-slate-50'} border-8`}></div>
            <div className="space-y-6">
              <div className={`inline-block px-4 py-1.5 rounded-xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'} backdrop-blur-md border text-slate-500 font-mono text-[10px] font-black uppercase tracking-widest`}>
                2021 — 2022
              </div>
              <div>
                {/* Dynamic title color */}
                <h4 className={`text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Fullstack Innovator</h4>
                <p className="text-slate-400 font-bold tracking-widest uppercase text-xs mt-1">Freelance / Research & Development</p>
              </div>
              <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'} text-lg leading-relaxed font-light`}>
                Mastered the MERN stack while delivering bespoke e-commerce solutions. Focused intensely on state management patterns and asynchronous API design.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Node.js', 'Express', 'React', 'MongoDB', 'Redux'].map(tag => (
                  <span key={tag} className={`px-3 py-1.5 rounded-xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'} backdrop-blur-sm text-slate-400 text-[10px] font-bold border tracking-tighter uppercase`}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
