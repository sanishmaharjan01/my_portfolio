import React from 'react';
import { Github, Linkedin, Instagram, Mail, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    // Changed bg-slate-900 to bg-white/30 with backdrop-blur
    <footer className="bg-white/30 backdrop-blur-md text-slate-900 pt-24 pb-12 px-6 border-t border-white/50">
      <div className="max-w-7xl mx-auto">
        {/* Top Section: Big CTA */}
        <div className="grid lg:grid-cols-2 gap-12 pb-20 border-b border-slate-200">
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
              Ready to bring your <br />
              <span className="text-blue-600">ideas to life?</span>
            </h2>
            <a 
              href="mailto:maharjansanish958@gmail.com" 
              className="inline-flex items-center gap-2 text-xl font-bold hover:text-blue-600 transition-colors group"
            >
              Get in touch <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Navigation</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><button onClick={() => document.getElementById('home')?.scrollIntoView({behavior:'smooth'})} className="hover:text-slate-900 transition">Home</button></li>
                <li><button onClick={() => document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})} className="hover:text-slate-900 transition">Projects</button></li>
                <li><button onClick={() => document.getElementById('about')?.scrollIntoView({behavior:'smooth'})} className="hover:text-slate-900 transition">About</button></li>
              </ul>
            </div>
            <div className="space-y-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Socials</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="https://github.com/sanishmaharjan01" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition">GitHub</a></li>
                <li><a href="https://www.linkedin.com/in/sanish-mhzrn01/" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition">LinkedIn</a></li>
                <li><a href="https://www.instagram.com/theuserispotato_0.o/" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition">Instagram</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section: Branding & Copyright */}
        <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-2xl font-black tracking-tighter text-slate-900">SANISH.</h2>
            <p className="text-slate-400 text-xs mt-2 uppercase tracking-[0.2em]">React Developer • Lalitpur, NP</p>
          </div>

          <div className="flex gap-4">
            {/* Adjusted button backgrounds to be light glass style */}
            <a href="https://github.com/sanishmaharjan01" target="_blank" rel="noreferrer" className="p-3 bg-white/50 border border-white/80 rounded-full hover:bg-slate-900 hover:text-white transition-all duration-300 shadow-sm">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/sanish-mhzrn01/" target="_blank" rel="noreferrer" className="p-3 bg-white/50 border border-white/80 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm">
              <Linkedin size={18} />
            </a>
            <a href="https://www.instagram.com/theuserispotato_0.o/" target="_blank" rel="noreferrer" className="p-3 bg-white/50 border border-white/80 rounded-full hover:bg-pink-600 hover:text-white transition-all duration-300 shadow-sm">
              <Instagram size={18} />
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} Handcrafted by Sanish
            </p>
            <button 
              onClick={scrollToTop}
              className="text-[10px] uppercase font-bold tracking-widest text-slate-400 hover:text-slate-900 mt-2 transition"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;