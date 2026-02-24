import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<typeof SERVICES[0] | null>(null);

  const handleGetStarted = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setSelectedService(null);
    const element = document.getElementById('contact');
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <section id="services" className="py-28 bg-[#F8FAFC] dark:bg-[#0F172A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="max-w-3xl mb-20">
          <span className="text-[#14B8A6] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">How I Can Help</span>
          <h2 className="text-5xl md:text-6xl font-black font-heading text-[#0F172A] dark:text-[#F8FAFC] mb-8 leading-tight">
            I Turn Ideas Into <br /><span className="text-[#14B8A6]">Iconic</span> Brands.
          </h2>
          <p className="text-xl text-slate-600 dark:text-[#94A3B8] leading-relaxed">
            From the first stroke of a logo to the final frame of a viral campaign, I provide the strategic creative firepower you need to dominate your market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SERVICES.map((service, index) => {
            const Icon = (Icons as any)[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={() => setSelectedService(service)}
                className="group cursor-pointer relative p-10 bg-white dark:bg-[#1E293B] rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:border-[#14B8A6] hover:shadow-2xl hover:shadow-[#14B8A6]/10 transition-all duration-500"
              >
                {/* Subtle Floating Index */}
                <div className="absolute top-10 right-10 text-6xl font-black text-slate-100 dark:text-slate-800/10 group-hover:text-[#14B8A6]/10 transition-colors pointer-events-none">
                  0{index + 1}
                </div>

                <div className="relative z-10">
                  <div className="w-16 h-16 bg-[#0F172A] dark:bg-[#14B8A6] text-white rounded-[1.25rem] flex items-center justify-center mb-10 shadow-xl group-hover:rotate-6 transition-transform duration-500">
                    {Icon && <Icon size={32} />}
                  </div>
                  <h4 className="text-2xl font-black text-[#0F172A] dark:text-[#F8FAFC] mb-4 group-hover:text-[#14B8A6] transition-colors">{service.title}</h4>
                  <p className="text-slate-600 dark:text-[#94A3B8] mb-10 leading-relaxed text-lg">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center gap-2 font-black text-sm text-[#14B8A6] dark:text-[#14B8A6] uppercase tracking-widest group-hover:gap-4 transition-all">
                    The Process <Icons.ArrowRight size={18} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Service Modal - Updated colors */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-[#0F172A]/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-[#1E293B] rounded-[3rem] p-10 md:p-14 shadow-3xl z-10 overflow-hidden border border-white/10"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-10 right-10 p-2 text-slate-400 hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors"
              >
                <Icons.X size={28} />
              </button>

              <div className="flex items-center gap-6 mb-12">
                <div className="w-20 h-20 bg-[#14B8A6] text-white rounded-3xl flex items-center justify-center shadow-2xl shadow-[#14B8A6]/20">
                  {React.createElement((Icons as any)[selectedService.icon], { size: 36 })}
                </div>
                <h3 className="text-4xl font-black text-[#0F172A] dark:text-[#F8FAFC]">{selectedService.title}</h3>
              </div>

              <div className="space-y-10">
                <p className="text-xl text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {selectedService.description}
                </p>
                
                <div>
                  <h4 className="font-black text-[#0F172A] dark:text-[#F8FAFC] mb-6 uppercase tracking-widest text-xs">Included in the package:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedService.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-4 bg-[#F8FAFC] dark:bg-[#0F172A] rounded-2xl border border-transparent hover:border-[#14B8A6]/30 transition-all">
                        <Icons.CheckCircle2 size={20} className="text-[#14B8A6]" />
                        <span className="text-sm font-bold text-slate-700 dark:text-[#F8FAFC]">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-10 flex flex-col sm:flex-row gap-5">
                  <a
                    href="#contact"
                    onClick={handleGetStarted}
                    className="flex-[2] bg-[#0F172A] dark:bg-[#14B8A6] text-white text-center py-5 rounded-2xl font-bold hover:bg-[#14B8A6] dark:hover:bg-[#14B8A6]/90 transition-all shadow-xl shadow-[#14B8A6]/20"
                  >
                    Start a New Project
                  </a>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-[#F8FAFC] py-5 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;