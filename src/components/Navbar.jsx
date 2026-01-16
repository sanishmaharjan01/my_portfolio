import React, { useState, useEffect } from 'react';
import { Home, User, Briefcase, Folder, Code, Mail } from 'lucide-react';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: Folder },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-fit">
      <div className="flex items-center gap-1 bg-white/80 backdrop-blur-lg border border-gray-100 p-1.5 rounded-2xl shadow-xl">
        {navItems.map((item) => (
          <button key={item.id} onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${activeSection === item.id ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-gray-100'}`}>
            <item.icon size={18} />
            <span className="text-sm font-bold hidden md:block">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
export default Navbar;