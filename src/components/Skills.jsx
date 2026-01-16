import React from 'react';
import { Monitor, Server, Database, Code } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Monitor className="text-blue-500" size={24} />,
      skills: [
        { name: "React.js", level: "Advanced" },
        { name: "Next.js", level: "Intermediate" },
        { name: "JavaScript", level: "Advanced" },
        { name: "Tailwind CSS", level: "Intermediate" }
      ]
    },
    {
      title: "Backend/DB",
      icon: <Server className="text-emerald-500" size={24} />,
      skills: [
        { name: ".NET", level: "Intermediate" },
        { name: "MySQL", level: "Intermediate" },
        { name: "C++", level: "Intermediate" }
      ]
    },
    {
      title: "Tools",
      icon: <Database className="text-purple-500" size={24} />,
      skills: [
        { name: "GitHub", level: "Advanced" },
        { name: "VS Code", level: "Expert" },
        { name: "Trello", level: "Advanced" }
      ]
    },
    {
      title: "Soft Skills",
      icon: <Code className="text-orange-500" size={24} />,
      skills: [
        { name: "Problem Solving", level: "High" },
        { name: "Collaboration", level: "High" },
        { name: "Adaptability", level: "High" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-32 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-slate-900 tracking-tight">Technical Proficiency</h2>
          <p className="text-slate-500 mt-4 italic">Always learning, always growing</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-6">{cat.title}</h3>
              <div className="space-y-4">
                {cat.skills.map((skill, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-slate-600 font-medium text-sm">{skill.name}</span>
                    <span className="px-2.5 py-1 bg-slate-900 text-white text-[9px] font-black uppercase rounded-lg tracking-tighter">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;