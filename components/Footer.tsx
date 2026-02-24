import React from 'react';
import { Linkedin, Github, ChevronRight, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white dark:bg-[#0F172A] pt-32 pb-16 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-10">
              <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#0F172A] dark:bg-[#14B8A6] rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl">
                  C
                </div>
                <span className="text-2xl font-black font-heading dark:text-[#F8FAFC] tracking-tight">
                  CREATIVE<span className="text-[#14B8A6]">STUDIO</span>
                </span>
              </a>
            </div>
            <p className="text-xl text-slate-500 dark:text-[#94A3B8] mb-10 max-w-sm leading-relaxed">
              Crafting visual narratives for the next generation of culture-shaping brands.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.linkedin.com/in/olega-joshua-514275341/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 bg-[#F8FAFC] dark:bg-[#1E293B] rounded-[1.25rem] flex items-center justify-center text-slate-400 hover:bg-[#14B8A6] hover:text-white hover:scale-110 transition-all border border-slate-100 dark:border-slate-800"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="#" 
                className="w-14 h-14 bg-[#F8FAFC] dark:bg-[#1E293B] rounded-[1.25rem] flex items-center justify-center text-slate-400 hover:bg-[#14B8A6] hover:text-white hover:scale-110 transition-all border border-slate-100 dark:border-slate-800"
              >
                <Github size={24} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-black text-[#0F172A] dark:text-[#F8FAFC] mb-8 uppercase tracking-[0.2em] text-[10px]">Services</h4>
            <ul className="space-y-5">
              {[
                { name: 'Brand Identity', href: 'services' },
                { name: 'Social Mastery', href: 'services' },
                { name: 'Digital Strategy', href: 'services' },
                { name: 'Art Direction', href: 'services' }
              ].map((item) => (
                <li key={item.name}>
                  <a 
                    href={`#${item.href}`} 
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="text-slate-500 dark:text-[#94A3B8] hover:text-[#14B8A6] font-bold text-sm transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" /> {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-black text-[#0F172A] dark:text-[#F8FAFC] mb-8 uppercase tracking-[0.2em] text-[10px]">Navigation</h4>
            <ul className="space-y-5">
              {[
                { name: 'The Studio', href: 'home' },
                { name: 'About Artist', href: 'about' },
                { name: 'Selected Work', href: 'portfolio' },
                { name: 'Collaborate', href: 'contact' }
              ].map((item) => (
                <li key={item.name}>
                  <a 
                    href={`#${item.href}`} 
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="text-slate-500 dark:text-[#94A3B8] hover:text-[#14B8A6] font-bold text-sm transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" /> {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-[#F8FAFC] dark:bg-[#1E293B] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800">
              <h4 className="font-black text-[#0F172A] dark:text-[#F8FAFC] mb-4 uppercase tracking-[0.2em] text-[10px]">Studio Status</h4>
              <div className="flex items-center gap-3 text-emerald-500 font-bold text-sm mb-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Available for Bookings
              </div>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8] leading-relaxed mb-6">
                Currently taking on select projects for late Q4 2024.
              </p>
              <a 
                href="#contact" 
                onClick={(e) => scrollToSection(e, 'contact')}
                className="block w-full text-center bg-white dark:bg-[#0F172A] border-2 border-slate-200 dark:border-slate-800 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:border-[#14B8A6] transition-all dark:text-[#F8FAFC]"
              >
                Secure Slot
              </a>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-[#94A3B8]">
          <p>© {new Date().getFullYear()} Joshua Olega. Handcrafted with passion.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-[#14B8A6] transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-[#14B8A6] transition-colors">Terms of Artistry</a>
          </div>
          <div className="flex items-center gap-2">
            Designed with <Heart size={14} className="text-[#38BDF8] fill-[#38BDF8]" /> in Uganda
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;