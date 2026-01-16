import React from 'react';

const Experience = () => {
  const experiences = [
    {
      company: "SRIYOG Consulting",
      title: "ReactJS Intern",
      duration: "Sep 2024 - Dec 2024",
      achievements: [
        "Developed responsive web pages and components using React.js and Tailwind CSS",
        "Fixed bugs and improved mobile responsiveness based on design feedback",
        "Collaborated with team members using Git/GitHub and version control"
      ],
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Git"]
    }
  ];

  return (
    <section id="experience" className="py-32 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black text-slate-900 tracking-tight">Professional Journey</h2>
        </div>
        
        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-0">
          {experiences.map((exp, i) => (
            <div key={i} className="relative pl-12 pb-16">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-4 border-white shadow-sm" />
              
              {/* Experience Card */}
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md mb-4 inline-block">
                  Internship
                </span>
                <h3 className="text-2xl font-bold text-slate-900">{exp.title}</h3>
                <p className="text-slate-500 font-medium mb-6">{exp.company} • {exp.duration}</p>
                
                <ul className="space-y-3 mb-8">
                  {exp.achievements.map((a, idx) => (
                    <li key={idx} className="text-slate-600 text-sm flex gap-2">
                      <span className="text-slate-900 font-bold">↳</span> {a}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map(t => (
                    <span 
                      key={t} 
                      className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-bold border border-slate-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;