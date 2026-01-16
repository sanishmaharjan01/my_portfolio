import React from 'react';
import { MapPin, User } from 'lucide-react';

const About = () => (
  <section id="about" className="py-32 px-6 bg-white">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
      <div className="space-y-8">
        <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.9]">Driven by <br /><span className="text-slate-400">Logic & Design.</span></h2>
        <p className="text-xl text-slate-500 leading-relaxed max-w-lg">Bachelor of Computer Application student at Academia International College with a focus on modern UI and technical rigor.</p>
        <div className="flex gap-4 items-center pt-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100"><MapPin className="text-slate-900" size={24} /></div>
          <div><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Based In</p><p className="text-slate-900 font-bold text-lg">Lalitpur, Nepal</p></div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 group hover:bg-slate-900 transition-all duration-500">
          <h4 className="text-slate-900 font-black text-4xl mb-2 group-hover:text-white transition">4+</h4>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest group-hover:text-slate-400 transition">Months Internship</p>
        </div>
        <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 group hover:bg-blue-600 transition-all duration-500">
          <h4 className="text-slate-900 font-black text-4xl mb-2 group-hover:text-white transition">4+</h4>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest group-hover:text-blue-100 transition">Projects Built</p>
        </div>
        <div className="md:col-span-2 p-10 bg-slate-900 rounded-[3rem] text-white overflow-hidden relative">
          <h4 className="text-2xl font-bold mb-4 italic">"Quality is not an act, it is a habit."</h4>
          <p className="text-slate-400 text-sm">Bridging business needs with technical execution.</p>
          <div className="absolute -right-10 -bottom-10 opacity-10"></div>
        </div>
      </div>
    </div>
  </section>
);
export default About;