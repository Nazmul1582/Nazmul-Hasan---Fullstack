import React, { useState } from 'react';
import { Project } from '../types';

interface ProjectsProps {
  theme: 'dark' | 'light';
}

const Projects: React.FC<ProjectsProps> = ({ theme }) => {
  const [filter, setFilter] = useState<'all' | 'frontend' | 'backend' | 'fullstack'>('all');

  const projects: Project[] = [
    {
      id: 'stay-finder',
      title: 'Stay Finder',
      description: 'A premium accommodation discovery platform featuring real-time booking availability and advanced location filtering.',
      techStack: ['React', 'Firebase', 'Tailwind CSS', 'Context API'],
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com/Nazmul1582/stay-finder',
      liveUrl: 'https://stay-finder-ed81c.web.app',
      category: 'fullstack'
    },
    {
      id: 'talent-pulse',
      title: 'Talent Pulse',
      description: 'Human resource management system designed for tracking applicant lifecycles and modern hiring workflows.',
      techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
      imageUrl: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com/Nazmul1582/talent-pulse',
      liveUrl: 'https://talent-pulse-2ba97.web.app',
      category: 'fullstack'
    },
    {
      id: 'signal-core',
      title: 'Signal Core API',
      description: 'High-performance backend architecture for real-time data streaming and distributed messaging services.',
      techStack: ['Node.js', 'Redis', 'WebSockets', 'Docker'],
      imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&w=1200&q=80',
      githubUrl: '#',
      category: 'backend'
    },
    {
      id: 'brand-shop',
      title: 'Brand Shop',
      description: 'Comprehensive e-commerce ecosystem with dynamic branding, secure payment gateways, and inventory management.',
      techStack: ['React', 'Express', 'MongoDB', 'Cloudinary'],
      imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com/Nazmul1582/brand-shop',
      liveUrl: 'https://brand-shop-1ffd7.web.app',
      category: 'fullstack'
    },
    {
      id: 'chat-app',
      title: 'React Chat App',
      description: 'A real-time communication platform built for speed and reliability, featuring instant presence and message sync.',
      techStack: ['React', 'Firebase', 'Tailwind', 'Framer Motion'],
      imageUrl: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com/Nazmul1582/react-chat-app',
      liveUrl: 'https://chat-app-nazmul.netlify.app',
      category: 'frontend'
    },
    {
      id: 'twitter-clone',
      title: 'Twitter Clone',
      description: 'Full-featured social media clone replicating core Twitter functionalities, from feeds to profile interactions.',
      techStack: ['React', 'Firebase', 'Material UI', 'Redux'],
      imageUrl: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com/Nazmul1582/twitter-clone',
      liveUrl: 'https://twitter-clone-nazmul.vercel.app',
      category: 'fullstack'
    },
    {
      id: 'food-website',
      title: 'Food Website',
      description: 'High-conversion restaurant interface featuring interactive menus and streamlined reservation systems.',
      techStack: ['React', 'CSS Modules', 'Netlify', 'API Integration'],
      imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com/Nazmul1582/food-website-with-react',
      liveUrl: 'https://food-website-nazmul.netlify.app',
      category: 'frontend'
    },
    {
      id: 'auth-sentinel',
      title: 'Auth Sentinel',
      description: 'Scalable authentication gateway supporting multi-tenant RBAC and encrypted session management.',
      techStack: ['Node.js', 'JWT', 'MongoDB', 'Bcrypt'],
      imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
      githubUrl: '#',
      category: 'backend'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-32 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24">
          <div className="space-y-6">
            <h2 className="text-emerald-500 text-sm font-black tracking-[0.4em] uppercase">The Portfolio</h2>
            <h3 className={`text-5xl md:text-7xl font-black tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Architected <span className="text-cyan-400">Works.</span></h3>
          </div>
          
          <div className={`flex ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'} backdrop-blur-xl p-2 rounded-[2rem] border shadow-2xl overflow-x-auto max-w-full`}>
            {['all', 'frontend', 'backend', 'fullstack'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all whitespace-nowrap ${
                  filter === f 
                  ? theme === 'dark' ? 'bg-white text-slate-950 shadow-lg scale-105' : 'bg-slate-900 text-white shadow-lg scale-105'
                  : theme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-900/5'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className={`group relative ${theme === 'dark' ? 'bg-white/5 border-white/10 hover:border-white/30' : 'bg-white border-slate-200 hover:border-slate-300'} backdrop-blur-2xl border rounded-[3rem] overflow-hidden transition-all duration-700 shadow-xl`}
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10"></div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-in-out"
                />
                <div className="absolute top-8 right-8 z-20">
                   <span className="px-5 py-2 bg-white/10 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-white/20">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-10 md:p-12 space-y-6 relative z-20">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h4 className={`text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'} group-hover:text-cyan-400 transition-colors tracking-tight`}>{project.title}</h4>
                  </div>
                  <div className="flex gap-3">
                    {project.githubUrl && project.githubUrl !== '#' && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className={`w-12 h-12 rounded-2xl ${theme === 'dark' ? 'bg-white/5 border-white/10 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'} border flex items-center justify-center hover:text-cyan-500 hover:scale-110 transition-all shadow-lg`}
                        title="GitHub Repository"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className={`w-12 h-12 rounded-2xl ${theme === 'dark' ? 'bg-white/5 border-white/10 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'} border flex items-center justify-center hover:text-emerald-500 hover:scale-110 transition-all shadow-lg`}
                        title="Live Deployment"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                      </a>
                    )}
                  </div>
                </div>
                
                <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'} text-lg font-light leading-relaxed`}>
                  {project.description}
                </p>
                
                <div className={`flex flex-wrap gap-3 pt-6 border-t ${theme === 'dark' ? 'border-white/10' : 'border-slate-100'}`}>
                  {project.techStack.map(tech => (
                    <span key={tech} className={`px-4 py-2 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'} rounded-xl text-[10px] font-mono font-bold text-cyan-400/80 tracking-tighter uppercase border`}>#{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <a 
            href="https://github.com/Nazmul1582" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`inline-flex items-center px-14 py-6 ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-slate-900 text-white hover:bg-slate-800'} backdrop-blur-xl border rounded-full font-black text-[10px] uppercase tracking-[0.4em] transition-all group shadow-2xl`}
          >
            View GitHub Artifacts
            <span className="inline-block ml-4 group-hover:translate-x-2 transition-transform">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
