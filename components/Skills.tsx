import React from 'react';

interface SkillsProps {
  theme: 'dark' | 'light';
}

const TechIcon = ({ name, className = "" }: { name: string; className?: string }) => {
  switch (name) {
    case 'Vue.js':
      return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21 2 4h4l6 10 6-10h4L12 21z"/></svg>;
    case 'React':
      return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="2"/><path d="M12 21.933c-3.957 0-7.162-4.444-7.162-9.933S8.043 2.067 12 2.067c3.957 0 7.162 4.444 7.162 9.933S15.957 21.933 12 21.933z"/><path d="M3.392 17.035c-1.978-3.427-1.978-8.47 0-11.897 1.979-3.427 6.398-4.438 9.873-2.257 3.475 2.181 4.417 6.828 2.103 10.39-2.314 3.562-6.733 4.573-10.208 2.392-3.475-2.181-4.417-6.828-2.103-10.39"/><path d="M20.608 17.035c1.978-3.427 1.978-8.47 0-11.897-1.979-3.427-6.398-4.438-9.873-2.257-3.475 2.181-4.417 6.828-2.103 10.39 2.314 3.562 6.733 4.573 10.208 2.392 3.475-2.181 4.417-6.828-2.103-10.39"/></svg>;
    case 'TypeScript':
      return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M14 10h4"/><path d="M16 10v8"/><path d="M7 10h4"/><path d="M9 10v8"/></svg>;
    case 'Node.js':
      return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 4.5 6.5v11L12 22l7.5-4.5v-11L12 2z"/><polyline points="12 22 12 13 4.5 8.5"/><polyline points="19.5 8.5 12 13"/></svg>;
    case 'GraphQL':
      return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="2"/><path d="M12 2v4"/><path d="M12 18v4"/><path d="M22 12h-4"/><path d="M6 12H2"/><path d="m19.07 4.93-2.83 2.83"/><path d="m7.76 16.24-2.83 2.83"/><path d="m4.93 4.93 2.83 2.83"/><path d="m16.24 16.24 2.83 2.83"/></svg>;
    case 'Database':
      return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>;
    case 'Architecture':
      return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="8" x="2" y="14" rx="2"/><rect width="8" height="8" x="14" y="14" rx="2"/><rect width="8" height="8" x="8" y="2" rx="2"/><path d="M12 10v4"/><path d="M6 14v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/></svg>;
    default:
      return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/></svg>;
  }
};

const Skills: React.FC<SkillsProps> = ({ theme }) => {
  const categories = [
    {
      title: "Backend Core",
      subtitle: "The Logical Heart",
      techs: ["Node.js", "Express", "GraphQL", "REST APIs"],
      color: "from-emerald-500/20 to-teal-500/20",
      accent: "text-emerald-400",
      icon: "Node.js",
      description: "Building resilient microservices and performant data gateways."
    },
    {
      title: "Frontend Mastery",
      subtitle: "Fluid Experiences",
      techs: ["Vue.js", "React", "Next.js", "Pinia"],
      color: "from-cyan-500/20 to-blue-500/20",
      accent: "text-cyan-400",
      icon: "Vue.js",
      description: "Crafting reactive, pixel-perfect interfaces with state-of-the-art tooling."
    },
    {
      title: "Data Persistence",
      subtitle: "Memory Systems",
      techs: ["MongoDB", "PostgreSQL", "Redis", "Mongoose"],
      color: "from-indigo-500/20 to-purple-500/20",
      accent: "text-indigo-400",
      icon: "Database",
      description: "Designing optimized schemas and ensuring high-availability data flow."
    },
    {
      title: "DevOps & Tools",
      subtitle: "Deployment Engine",
      techs: ["Docker", "Git / GitHub", "CI/CD", "AWS Basics"],
      color: "from-orange-500/20 to-amber-500/20",
      accent: "text-orange-400",
      icon: "Architecture",
      description: "Streamlining the bridge between code and cloud production."
    }
  ];

  return (
    <section id="skills" className="py-32 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center space-y-4">
          <h2 className="text-cyan-500 text-sm font-black tracking-[0.4em] uppercase">The Arsenal</h2>
          <h3 className={`text-5xl md:text-7xl font-black tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Modern <span className={theme === 'dark' ? 'text-slate-700 [-webkit-text-stroke:1px_white]' : 'text-slate-200 [-webkit-text-stroke:1px_#0f172a]'}>Stack.</span>
          </h3>
          <p className={`max-w-2xl mx-auto font-light text-lg ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            Transitioning from visual excellence to architectural depth. Here is how I orchestrate full-stack digital products.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div 
              key={idx}
              className={`group relative p-8 rounded-[2.5rem] border transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between h-full overflow-hidden ${
                theme === 'dark' 
                  ? 'bg-white/5 border-white/10 hover:border-white/20' 
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-xl'
              }`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cat.color} blur-[60px] -translate-y-1/2 translate-x-1/2`}></div>
              
              <div className="relative z-10 space-y-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner transition-colors duration-500 ${
                  theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                }`}>
                  <TechIcon name={cat.icon} className={cat.accent} />
                </div>
                
                <div className="space-y-1">
                  <h4 className={`text-xs font-black uppercase tracking-widest ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>{cat.subtitle}</h4>
                  <h5 className={`text-2xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{cat.title}</h5>
                </div>

                <p className={`text-sm leading-relaxed font-light ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {cat.description}
                </p>
              </div>

              <div className="relative z-10 pt-8 flex flex-wrap gap-2">
                {cat.techs.map((t, i) => (
                  <span 
                    key={i} 
                    className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-tighter border transition-all duration-300 ${
                      theme === 'dark' 
                        ? 'bg-white/5 border-white/5 text-slate-300 group-hover:border-white/10' 
                        : 'bg-slate-50 border-slate-200 text-slate-600 group-hover:border-slate-300'
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Feature Highlights - Bottom Row */}
        <div className="mt-12 grid lg:grid-cols-3 gap-6">
            <div className={`col-span-1 lg:col-span-2 p-10 rounded-[3rem] border backdrop-blur-md flex flex-col md:flex-row items-center gap-10 transition-all duration-500 ${
                theme === 'dark' ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-slate-900 text-white shadow-2xl'
            }`}>
                <div className="flex-1 space-y-4">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-widest">Architectural Focus</div>
                    <h4 className="text-3xl font-black tracking-tighter">System Scalability & Performance</h4>
                    <p className={`text-sm font-light leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-slate-300'}`}>
                        My current trajectory is dedicated to mastering distributed systems and high-throughput backend services. I believe great software isn't just about what people see, but how elegantly it processes what they don't.
                    </p>
                </div>
                <div className="hidden md:flex gap-4">
                    <div className="w-24 h-40 bg-gradient-to-t from-cyan-600 to-blue-500 rounded-3xl animate-pulse"></div>
                    <div className="w-24 h-40 bg-gradient-to-t from-emerald-600 to-teal-500 rounded-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
            </div>

            <div className={`p-10 rounded-[3rem] border backdrop-blur-md flex flex-col justify-center gap-6 transition-all duration-500 ${
                theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-xl'
            }`}>
                <div className="space-y-4">
                    <h4 className={`text-xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Current Mission</h4>
                    <div className="space-y-2">
                        <div className="flex items-center gap-3 text-sm font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                            <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}>Transitioning to Backend Mastery</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}>Distributed Systems Research</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                            <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}>Database Design Patterns</span>
                        </div>
                    </div>
                </div>
                <div className={`h-1 w-full rounded-full ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-100'}`}>
                    <div className="h-full w-[85%] bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
                </div>
                <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest text-center">Backend Transition Progress: 85%</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
