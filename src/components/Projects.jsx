import React from 'react';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    { 
      name: "BK Masala", 
      category: "E-Commerce", 
      color: "bg-orange-50", // Soft background to make the logo pop
      logo: "/assets/img/logo.png",
      desc: "Developed Home, Product, and Recipe pages with SEO and Google Analytics.", 
      tech: ["React", "Tailwind", "SEO"], 
      link: "https://www.bkmasala.com.np/" 
    },
    { 
      name: "Universal Dashboard", 
      category: "Admin Panel", 
      color: "bg-indigo-50", 
      desc: "Admin system with CRUD operations and Zustand state management.", 
      tech: ["React", "Zustand", "Tailwind"] 
    },
    { 
      name: "Sriyog.com", 
      category: "Company Site", 
      color: "bg-green-50", 
      logo: "/assets/img/logo.svg",
      desc: "Transitioned to Next.js and TypeScript, delivering a global meeting scheduler.", 
      tech: ["Next.js", "TypeScript", "Tailwind"], 
      link: "https://sriyog.com/" 
    }
  ];

  return (
    <section id="projects" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Fixed typo: Internship */}
        <h2 className="text-5xl font-black text-center mb-20 text-slate-900">Internship Projects</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
              
              {/* Card Header with Logo */}
              <div className={`h-64 ${project.color} relative flex items-center justify-center p-12 overflow-hidden`}>
                <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm z-10">
                  {project.category}
                </div>
                
                {project.logo ? (
                  <img 
                    src={project.logo} 
                    alt={`${project.name} logo`}
                    className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  // Fallback for projects without logos
                  <div className="text-slate-300 font-bold text-4xl tracking-tighter uppercase opacity-50">
                    {project.name}
                  </div>
                )}
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{project.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 bg-slate-50 text-slate-400 rounded-lg text-[10px] font-bold">
                      {t}
                    </span>
                  ))}
                </div>

                {project.link ? (
                  <a href={project.link} target="_blank" rel="noreferrer" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition shadow-lg shadow-slate-200">
                    View Project <ExternalLink size={16} />
                  </a>
                ) : (
                  <div className="w-full bg-slate-100 text-slate-400 py-4 rounded-2xl font-bold text-center">
                    In Development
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

export default Projects;