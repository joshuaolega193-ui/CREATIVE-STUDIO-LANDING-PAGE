import React from 'react';
import { motion } from 'framer-motion';
import { Award, Camera, Palette, Send, Quote } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-28 bg-white dark:bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5]">
                  <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=400&auto=format&fit=crop" alt="Workspace" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[1/1] bg-[#14B8A6] flex items-center justify-center p-8 text-white">
                  <Quote size={48} className="opacity-20 absolute top-4 left-4" />
                  <p className="text-xl font-bold leading-tight relative z-10">
                    Design is the silent ambassador of your brand.
                  </p>
                </div>
              </div>
              <div className="space-y-6 pt-12">
                <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[1/1]">
                  <img src="https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=400&auto=format&fit=crop" alt="Creative process" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5]">
                  <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop" alt="Abstract Art" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            
            {/* Decorative blob using teal */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-full bg-[#14B8A6]/5 dark:bg-[#14B8A6]/10 rounded-full blur-[120px]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <span className="text-[#14B8A6] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Meet Joshua Olega</span>
              <h3 className="text-5xl font-black font-heading text-[#0F172A] dark:text-[#F8FAFC] mb-8 leading-tight">
                Crafting Visual Stories <br />That <span className="text-[#14B8A6] italic underline decoration-[#38BDF8]/30">Linger</span>.
              </h3>
              <p className="text-xl text-slate-600 dark:text-[#94A3B8] leading-relaxed mb-6">
                I don’t just "do design." I partner with ambitious humans to build visual worlds that capture attention and command respect. With over half a decade in the creative trenches, my mission is to turn your business into a lifestyle.
              </p>
              <p className="text-lg text-slate-500 dark:text-[#94A3B8]/60 leading-relaxed">
                Based in Kampala, working globally. I blend technical precision with artistic intuition to solve complex business problems through thoughtful aesthetics.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Palette size={20} />, title: 'Brand Sculptor', desc: 'Detail-obsessed artistry' },
                { icon: <Send size={20} />, title: 'Social Alchemist', desc: 'Strategy turned viral' },
                { icon: <Award size={20} />, title: 'Design Mentor', desc: 'Industry certified expert' },
                { icon: <Camera size={20} />, title: 'Visual Chronicler', desc: 'Storytelling in frames' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-5 p-5 bg-[#F8FAFC] dark:bg-[#1E293B] rounded-2xl border border-transparent hover:border-[#14B8A6]/20 transition-all group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white dark:bg-[#0F172A] rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <div className="text-[#14B8A6]">{item.icon}</div>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-[#94A3B8]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <div className="flex items-center gap-6 p-6 bg-[#14B8A6] text-white rounded-[2rem] shadow-xl shadow-[#14B8A6]/20">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/50 flex-shrink-0">
                  <img src="https://i.pravatar.cc/150?u=joshua" alt="Joshua" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-lg font-bold">"Your brand is a story—let's make sure it's a bestseller."</p>
                  <p className="text-xs uppercase tracking-widest font-bold opacity-70 mt-1">— Joshua Olega</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;