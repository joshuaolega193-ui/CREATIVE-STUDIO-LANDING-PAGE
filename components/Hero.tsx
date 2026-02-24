import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-52 lg:pb-36 overflow-hidden bg-[#F8FAFC] dark:bg-[#0F172A]">
      {/* Decorative blobs using teal and sky blue */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-[#14B8A6]/10 dark:bg-[#14B8A6]/5 rounded-full blur-[100px] opacity-60 translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-10 left-10 -z-10 w-[300px] h-[300px] bg-[#38BDF8]/10 dark:bg-[#38BDF8]/5 rounded-full blur-[80px] opacity-40" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-bold tracking-[0.2em] text-[#14B8A6] uppercase bg-[#14B8A6]/10 dark:bg-[#14B8A6]/10 rounded-full border border-[#14B8A6]/20 dark:border-[#14B8A6]/20">
              <Sparkles size={14} className="animate-pulse" /> Joshua Olega Studio
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black font-heading tracking-tight text-[#0F172A] dark:text-[#F8FAFC] mb-8 leading-[0.95]">
              Design That <br />
              <span className="text-[#14B8A6] italic">Demands</span> Attention.
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-[#94A3B8] mb-12 max-w-xl leading-relaxed">
              I’m a creative director and social strategist crafting bold identities for brands that refuse to blend in. Let’s turn your vision into a digital landmark.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <a
                href="#portfolio"
                onClick={(e) => scrollToSection(e, 'portfolio')}
                className="group flex items-center justify-center gap-3 bg-[#0F172A] dark:bg-[#14B8A6] text-white px-10 py-5 rounded-2xl font-bold hover:bg-[#14B8A6] dark:hover:bg-[#14B8A6]/90 transition-all shadow-2xl shadow-[#14B8A6]/20 transform hover:-translate-y-1"
              >
                See My Work <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="flex items-center justify-center gap-2 bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] border-2 border-slate-200 dark:border-slate-800 px-10 py-5 rounded-2xl font-bold hover:border-[#14B8A6] dark:hover:border-[#14B8A6] transition-all shadow-xl shadow-slate-200/50 dark:shadow-none transform hover:-translate-y-1"
              >
                Get a Quote
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] transform -rotate-2 hover:rotate-0 transition-transform duration-700">
              <img
                src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop"
                alt="Joshua Olega Creative Direction"
                className="w-full h-full object-cover aspect-[3/4] scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent flex items-end p-10">
                <div className="text-[#F8FAFC]">
                  <p className="font-bold text-xl mb-1 text-[#38BDF8]">Authentic Artistry</p>
                  <p className="text-sm opacity-70 uppercase tracking-widest font-medium">Digital First • Strategy Driven</p>
                </div>
              </div>
            </div>
            
            {/* Backdrop blur card using dark gray */}
            <div className="absolute -bottom-10 -right-10 z-20 bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-[#1E293B]/50 transform rotate-3">
              <p className="text-4xl font-black text-[#14B8A6] mb-1 leading-none">125+</p>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-500 dark:text-[#94A3B8]">Successful Launches</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;