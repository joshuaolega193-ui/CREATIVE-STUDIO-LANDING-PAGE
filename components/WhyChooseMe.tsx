import React from 'react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_ME } from '../constants';

const WhyChooseMe: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-white dark:bg-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-[#14B8A6] font-bold tracking-widest uppercase text-sm mb-4">Why Work With Me</h2>
            <h3 className="text-4xl md:text-5xl font-black font-heading text-[#0F172A] dark:text-[#F8FAFC] mb-8 leading-tight">Elevating Your Brand Beyond Expectations</h3>
            
            <div className="space-y-10">
              {WHY_CHOOSE_ME.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-[#14B8A6]/10 dark:bg-[#14B8A6]/10 rounded-2xl flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-2">{feature.title}</h4>
                    <p className="text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-[#0F172A]">
              <img src="https://picsum.photos/seed/choose/800/1000" alt="Process" className="w-full h-auto" />
              <div className="absolute inset-0 bg-[#14B8A6]/10 mix-blend-multiply" />
            </div>
            {/* Floating stats */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white dark:bg-[#0F172A] rounded-full shadow-2xl flex flex-col items-center justify-center p-4 transform rotate-12 border-4 border-[#14B8A6]/10 dark:border-[#14B8A6]/30">
              <span className="text-4xl font-black text-[#14B8A6]">99%</span>
              <span className="text-[10px] font-bold text-slate-500 dark:text-[#94A3B8] uppercase text-center">Satisfaction</span>
            </div>
            <div className="absolute -bottom-10 -left-10 bg-[#14B8A6] text-white p-8 rounded-[2.5rem] shadow-2xl max-w-[260px] transform -rotate-2">
              <p className="text-xl font-bold mb-2 leading-tight">Ready to Sculpt Your Vision?</p>
              <p className="text-sm opacity-80 mb-6">Let's craft something remarkable today.</p>
              <a href="#contact" className="inline-block bg-white text-[#14B8A6] px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all">Let's Talk</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;