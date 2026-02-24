import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_ITEMS } from '../constants';
import { PortfolioCategory } from '../types';
import { ExternalLink, X, FolderOpen, ArrowUpRight } from 'lucide-react';

const DRIVE_LINK = "https://drive.google.com/drive/folders/1uHS_BYFnl5ymGD9AqihpbQqrwBShNeLK?usp=drive_link";

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<PortfolioCategory>(PortfolioCategory.ALL);
  const [selectedItem, setSelectedItem] = useState<typeof PORTFOLIO_ITEMS[0] | null>(null);

  const filteredItems = filter === PortfolioCategory.ALL 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  const handleOpenPortfolio = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(DRIVE_LINK, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="portfolio" className="py-28 bg-white dark:bg-[#0F172A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-10">
          <div className="max-w-xl">
            <span className="text-[#14B8A6] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">The Gallery</span>
            <h3 className="text-5xl font-black font-heading text-[#0F172A] dark:text-[#F8FAFC] leading-tight">Proof of <span className="text-[#14B8A6] italic">Concept</span>.</h3>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {Object.values(PortfolioCategory).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-2xl text-xs font-black tracking-widest uppercase transition-all ${
                  filter === cat
                    ? 'bg-[#0F172A] dark:bg-[#14B8A6] text-white shadow-2xl'
                    : 'bg-[#F8FAFC] dark:bg-[#1E293B] text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-[2.5rem] bg-[#F8FAFC] dark:bg-[#1E293B] shadow-xl cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-[#0F172A]/0 group-hover:bg-[#14B8A6]/40 transition-colors duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 bg-white text-slate-950 p-5 rounded-full shadow-2xl">
                      <ArrowUpRight size={28} className="text-[#14B8A6]" />
                    </div>
                  </div>
                </div>
                
                <div className="p-10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black text-[#14B8A6] dark:text-[#14B8A6] uppercase tracking-[0.3em] mb-3 block">
                      {item.category}
                    </span>
                    <h4 className="text-3xl font-black text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-24 text-center">
          <button
            onClick={handleOpenPortfolio}
            className="group relative inline-flex items-center gap-4 bg-[#0F172A] dark:bg-[#14B8A6] text-white px-14 py-6 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-[#14B8A6] transition-all shadow-3xl hover:shadow-[#14B8A6]/30 transform hover:-translate-y-2"
          >
            <FolderOpen size={24} className="group-hover:rotate-12 transition-transform" /> 
            Explore the Deep Vault
            <span className="absolute -top-3 -right-3 bg-[#38BDF8] text-white text-[10px] px-2 py-1 rounded-lg shadow-lg">New Assets</span>
          </button>
        </div>
      </div>

      {/* Lightbox - Updated colors */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-[#0F172A]/95 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-6xl bg-white dark:bg-[#1E293B] rounded-[3rem] overflow-hidden shadow-3xl z-10"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-8 right-8 p-3 bg-black/50 text-white rounded-2xl hover:bg-black/80 transition-all z-20 backdrop-blur-md"
              >
                <X size={28} />
              </button>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
                <div className="lg:col-span-7 bg-slate-100 dark:bg-black flex items-center justify-center overflow-hidden">
                  <img src={selectedItem.url} alt={selectedItem.title} className="w-full h-full object-cover" />
                </div>
                <div className="lg:col-span-5 p-12 md:p-16 flex flex-col justify-center bg-white dark:bg-[#1E293B]">
                  <span className="text-xs font-black text-[#14B8A6] dark:text-[#14B8A6] uppercase tracking-[0.3em] mb-6 block">
                    {selectedItem.category}
                  </span>
                  <h2 className="text-5xl font-black text-[#0F172A] dark:text-[#F8FAFC] mb-8 leading-tight">
                    {selectedItem.title}
                  </h2>
                  <p className="text-xl text-slate-600 dark:text-[#94A3B8] mb-12 leading-relaxed">
                    {selectedItem.description}
                  </p>
                  <div className="space-y-5">
                    <button 
                      onClick={handleOpenPortfolio}
                      className="w-full flex items-center justify-center gap-3 bg-[#0F172A] dark:bg-[#14B8A6] text-white py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#14B8A6] transition-all shadow-2xl shadow-[#14B8A6]/20"
                    >
                      View Full High-Res Files <ExternalLink size={20} />
                    </button>
                    <button 
                      onClick={() => setSelectedItem(null)}
                      className="w-full text-slate-400 font-bold hover:text-[#14B8A6] transition-colors py-4 uppercase tracking-widest text-xs"
                    >
                      Close Project
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;