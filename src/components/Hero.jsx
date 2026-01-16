import React from 'react';
import { Send, Download } from 'lucide-react';

const Hero = () => (
  <section id="home" className="min-h-screen pt-44 pb-20 px-6 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
      <div className="flex-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold mb-8">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Available for new opportunities
        </div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8 text-slate-900">
          ReactJS <br />Developer & <br /><span className="text-slate-400">UI Enthusiast</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-xl leading-relaxed mb-10">
          I'm Sanish Maharjan, a frontend developer passionate about creating responsive web applications using modern technologies like React.js and Tailwind CSS. Based in Lalitpur, Nepal.
        </p>
        <div className="flex flex-wrap gap-4">
          <a 
  href="/assets/pdf/1.pdf" 
  download="Sanish_Maharjan_CV.pdf"
  className="px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-2xl font-bold flex items-center gap-2 hover:bg-gray-50 transition no-underline"
>
  <Download size={18} /> Download CV
</a>
        </div>
      </div>
      <div className="relative">
  <div className="w-80 h-[28rem] rounded-[3rem] overflow-hidden shadow-2xl border-[4px] border-white bg-slate-100 
                  transition-all duration-500 ease-in-out hover:rotate-6 hover:scale-105 cursor-pointer">
    <img 
      src="/assets/img/1.jpg" 
      alt="Sanish Maharjan" 
      className="w-full h-full object-cover"
    />
  </div>
</div>
    </div>
  </section>
);
export default Hero;