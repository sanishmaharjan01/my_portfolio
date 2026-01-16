import React from 'react';
import { Mail, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-6xl font-black text-slate-900 tracking-tighter mb-8">
              Let's work <br /><span className="text-slate-400">together.</span>
            </h2>
            <p className="text-slate-500 text-lg mb-12 max-w-md">
              Have a project in mind? Reach out and let's build something extraordinary.
            </p>
            <div className="grid gap-4">
              <a href="mailto:maharjansanish958@gmail.com" className="group flex items-center gap-4 p-6 bg-slate-50 rounded-3xl border border-transparent hover:border-blue-200 hover:bg-blue-50 transition-all">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition">
                  <Mail className="text-blue-600" size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Me</p>
                  <p className="text-slate-900 font-bold">maharjansanish958@gmail.com</p>
                </div>
              </a>
              <a href="tel:+9779840285411" className="group flex items-center gap-4 p-6 bg-slate-50 rounded-3xl border border-transparent hover:border-emerald-200 hover:bg-emerald-50 transition-all">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition">
                  <Phone className="text-emerald-600" size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Call Me</p>
                  <p className="text-slate-900 font-bold">+977-9840285411</p>
                </div>
              </a>
            </div>
          </div>
          <div className="bg-slate-900 p-10 rounded-[3rem] text-white">
            <h3 className="text-2xl font-bold mb-8">Quick Message</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Name</label>
                  <input type="text" className="w-full bg-slate-800 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Sanish Maharjan" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email</label>
                  <input type="email" className="w-full bg-slate-800 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="abc@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Message</label>
                <textarea rows="4" className="w-full bg-slate-800 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="How can I help you?"></textarea>
              </div>
              <button type="button" className="w-full bg-white text-slate-900 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-400 hover:text-white transition-all shadow-xl shadow-blue-500/10">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;