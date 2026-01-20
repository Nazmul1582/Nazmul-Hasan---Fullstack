
import React from 'react';

interface ExperienceProps {
  theme: 'dark' | 'light';
}

const Experience: React.FC<ExperienceProps> = ({ theme }) => {
  const experiences = [
    {
      company: "Bponi",
      role: "Web Developer",
      location: "Gulshan, Dhaka, Bangladesh",
      period: "Feb 2024 — Present",
      duration: "2 yrs",
      type: "Full-time",
      description: "Leading frontend development and architectural scaling. Specializing in highly responsive interfaces using Tailwind CSS and optimizing data fetching layers with GraphQL to ensure seamless user experiences.",
      skills: ["Tailwind CSS", "GraphQL", "Vue.js", "State Management", "Performance Optimization"],
      isCurrent: true
    },
    {
      company: "bdCalling IT Ltd",
      role: "Web Developer",
      location: "Dhaka, Bangladesh",
      period: "Jan 2024 — Feb 2024",
      duration: "2 mos",
      type: "Full-time",
      description: "Contributed to high-velocity React projects, focusing on component modularity and efficient styling workflows within a fast-paced agency environment.",
      skills: ["React", "Tailwind CSS", "Component Architecture", "API Integration"],
      isCurrent: false
    }
  ];

  return (
    <section id="experience" className="py-32 px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="mb-24 space-y-4">
          <h2 className="text-cyan-500 text-sm font-black tracking-[0.4em] uppercase">The Road So Far</h2>
          <h3 className={`text-5xl font-black tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Industry <span className="text-emerald-400">Chapters.</span></h3>
        </div>

        <div className={`relative border-l-2 ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'} pl-12 ml-6 space-y-24`}>
          {experiences.map((exp, index) => (
            <div key={index} className="relative group">
              {/* Timeline Point */}
              <div className={`absolute -left-[61px] top-0 w-8 h-8 rounded-full border-8 transition-all duration-500 ${
                exp.isCurrent 
                  ? `bg-cyan-500 ${theme === 'dark' ? 'border-[#020617]' : 'border-slate-50'} shadow-[0_0_25px_rgba(6,182,212,0.6)]` 
                  : `${theme === 'dark' ? 'bg-white/10 border-[#020617]' : 'bg-slate-200 border-slate-50'}`
              } group-hover:scale-125`}></div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <div className={`inline-block px-4 py-1.5 rounded-xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'} backdrop-blur-md border ${exp.isCurrent ? 'text-cyan-400' : 'text-slate-500'} font-mono text-[10px] font-black uppercase tracking-widest`}>
                    {exp.period} • {exp.duration}
                  </div>
                  <div className={`text-[10px] font-bold uppercase tracking-widest ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
                    {exp.type}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <h4 className={`text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'} group-hover:text-cyan-400 transition-colors`}>
                      {exp.role}
                    </h4>
                    <div className="flex items-center gap-2 mt-2">
                       <span className="text-emerald-500 font-black tracking-widest uppercase text-xs">{exp.company}</span>
                       <span className={`w-1 h-1 rounded-full ${theme === 'dark' ? 'bg-white/20' : 'bg-slate-300'}`}></span>
                       <span className="text-slate-500 font-medium text-xs flex items-center gap-1">
                         <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                         {exp.location}
                       </span>
                    </div>
                  </div>
                </div>

                <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'} text-lg leading-relaxed font-light max-w-3xl`}>
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.skills.map(tag => (
                    <span 
                      key={tag} 
                      className={`px-3 py-1.5 rounded-xl transition-all duration-300 ${
                        theme === 'dark' 
                          ? 'bg-white/5 border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30' 
                          : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-cyan-600 hover:border-cyan-500/30'
                      } backdrop-blur-sm text-[10px] font-bold border tracking-tighter uppercase`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {exp.isCurrent && (
                  <div className={`mt-8 p-8 rounded-[2.5rem] ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'} backdrop-blur-xl border shadow-2xl relative overflow-hidden group/quote`}>
                     <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                     <p className={`italic ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'} font-light leading-relaxed text-lg relative z-10`}>
                       "Dedicated to pushing the boundaries of web architecture, currently focused on bridging high-fidelity frontend design with scalable backend logic."
                     </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
