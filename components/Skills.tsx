
import React from 'react';

interface SkillsProps {
  theme: 'dark' | 'light';
}

const Skills: React.FC<SkillsProps> = ({ theme }) => {
  const frontend = [
    { name: 'Vue.js / Pinia', level: 95, color: 'from-emerald-500 to-teal-400' },
    { name: 'React.js / Next.js', level: 90, color: 'from-blue-500 to-cyan-400' },
    { name: 'TypeScript', level: 85, color: 'from-blue-600 to-blue-400' },
    { name: 'Tailwind CSS', level: 92, color: 'from-cyan-500 to-blue-500' },
  ];

  const backend = [
    { name: 'Node.js / Express', level: 85, color: 'from-green-600 to-emerald-400' },
    { name: 'MongoDB / Mongoose', level: 85, color: 'from-emerald-700 to-emerald-500' },
    { name: 'GraphQL / Apollo', level: 80, color: 'from-pink-600 to-purple-400' },
    { name: 'System Architecture', level: 75, color: 'from-slate-600 to-slate-400' },
  ];

  return (
    <section id="skills" className="py-32 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center space-y-4">
          <h2 className="text-cyan-500 text-sm font-black tracking-[0.4em] uppercase">Architecture</h2>
          <h3 className={`text-5xl md:text-7xl font-black tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Modern <span className={theme === 'dark' ? 'text-slate-700 [-webkit-text-stroke:1px_white]' : 'text-slate-200 [-webkit-text-stroke:1px_#0f172a]'}>Stack.</span>
          </h3>
          <p className={`max-w-2xl mx-auto font-light text-lg ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            I craft digital experiences with precision, focusing on the hidden logic that drives scalable applications.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className={`space-y-12 backdrop-blur-xl p-10 rounded-[3rem] border shadow-2xl transition-colors duration-500 ${
            theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl backdrop-blur-md flex items-center justify-center border shadow-inner ${
                theme === 'dark' ? 'bg-white/10 text-cyan-400 border-white/10' : 'bg-slate-100 text-cyan-600 border-slate-200'
              }`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M12 17v4"/></svg>
              </div>
              <h4 className={`text-3xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Client-Side <span className="text-slate-500 italic font-medium">Excellence</span></h4>
            </div>

            <div className="space-y-10">
              {frontend.map((skill) => (
                <div key={skill.name} className="space-y-3 group">
                  <div className="flex justify-between items-end">
                    <span className={`font-bold group-hover:text-cyan-500 transition-colors tracking-wide ${theme === 'dark' ? 'text-slate-100' : 'text-slate-700'}`}>{skill.name}</span>
                    <span className="text-slate-500 text-[10px] font-mono font-black">{skill.level}%</span>
                  </div>
                  <div className={`h-2 w-full rounded-full overflow-hidden p-[1px] border ${
                    theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-200 border-slate-300'
                  }`}>
                    <div 
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(34,211,238,0.3)]`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`space-y-12 backdrop-blur-xl p-10 rounded-[3rem] border shadow-2xl transition-colors duration-500 ${
            theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl backdrop-blur-md flex items-center justify-center border shadow-inner ${
                theme === 'dark' ? 'bg-white/10 text-emerald-400 border-white/10' : 'bg-slate-100 text-emerald-600 border-slate-200'
              }`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>
              </div>
              <h4 className={`text-3xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Server-Side <span className="text-slate-500 italic font-medium">Logic</span></h4>
            </div>

            <div className="space-y-10">
              {backend.map((skill) => (
                <div key={skill.name} className="space-y-3 group">
                  <div className="flex justify-between items-end">
                    <span className={`font-bold group-hover:text-emerald-500 transition-colors tracking-wide ${theme === 'dark' ? 'text-slate-100' : 'text-slate-700'}`}>{skill.name}</span>
                    <span className="text-slate-500 text-[10px] font-mono font-black">{skill.level}%</span>
                  </div>
                  <div className={`h-2 w-full rounded-full overflow-hidden p-[1px] border ${
                    theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-200 border-slate-300'
                  }`}>
                    <div 
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(16,185,129,0.3)]`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {[
            { icon: '⚡', title: 'Ultra Fast', desc: 'Focusing on database optimization and cached response patterns.' },
            { icon: '🔒', title: 'Security First', desc: 'Rigorous implementation of OAuth2, JWT, and encrypted workflows.' },
            { icon: '🧱', title: 'Modular', desc: 'Clean, decoupled architecture that makes scaling a natural progression.' }
          ].map((item, i) => (
            <div key={i} className={`group p-10 rounded-[2.5rem] backdrop-blur-md border transition-all hover:-translate-y-2 shadow-xl ${
              theme === 'dark' ? 'bg-white/5 border-white/10 hover:border-white/20' : 'bg-white border-slate-200 hover:border-slate-300'
            }`}>
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h5 className={`font-black text-lg mb-3 uppercase tracking-widest ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{item.title}</h5>
              <p className={`text-sm leading-relaxed font-light ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
