import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Graphic Design',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Studio Inquiry: ${formData.service} - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Service: ${formData.service}\n\n` +
      `Message:\n${formData.message}`
    );
    window.location.href = `mailto:joshuaolega193@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-28 bg-[#F8FAFC] dark:bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="max-w-xl">
            <span className="text-[#14B8A6] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">New Projects</span>
            <h3 className="text-5xl md:text-6xl font-black font-heading text-[#0F172A] dark:text-[#F8FAFC] mb-10 leading-tight">
              Ready to <br /><span className="text-[#14B8A6] italic">Disrupt</span> Your Market?
            </h3>
            <p className="text-xl text-slate-600 dark:text-[#94A3B8] mb-16 leading-relaxed">
              I’m currently accepting new bookings for late 2024. Reach out and let’s see if we’re a good fit for each other.
            </p>

            <div className="space-y-10">
              {[
                { icon: <Mail size={24} className="text-[#14B8A6]" />, title: 'Email the Studio', content: 'joshuaolega193@gmail.com', link: 'mailto:joshuaolega193@gmail.com' },
                { icon: <Phone size={24} className="text-[#14B8A6]" />, title: 'Direct Line', content: '+256 768 017 826', link: 'tel:0768017826' },
                { icon: <MapPin size={24} className="text-[#14B8A6]" />, title: 'Studio HQ', content: 'Hybrid • Kampala, Uganda', link: '#' }
              ].map((item, idx) => (
                <a key={idx} href={item.link} className="flex items-center gap-8 group">
                  <div className="w-16 h-16 bg-white dark:bg-[#1E293B] rounded-3xl flex items-center justify-center shadow-lg border border-slate-100 dark:border-slate-800 group-hover:scale-110 group-hover:bg-[#14B8A6] group-hover:text-white transition-all duration-500">
                    <div className="group-hover:text-white transition-colors">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">{item.title}</p>
                    <p className="text-xl font-black text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#14B8A6] transition-colors">{item.content}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
              <a
                href="https://wa.me/256768017826"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-[#25D366] text-white px-10 py-5 rounded-3xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-green-500/20 hover:scale-105 transition-all"
              >
                <MessageCircle size={24} /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-[#1E293B] p-10 md:p-16 rounded-[3.5rem] shadow-[0_32px_128px_-16px_rgba(0,0,0,0.1)] border border-white dark:border-slate-800"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 gap-8">
                <div className="relative group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Alexander McQueen"
                    className="w-full px-8 py-5 bg-[#F8FAFC] dark:bg-[#0F172A] border-2 border-transparent rounded-2xl focus:border-[#14B8A6] focus:bg-white dark:focus:bg-[#0F172A] outline-none text-[#0F172A] dark:text-[#F8FAFC] font-bold transition-all placeholder:text-slate-400 dark:placeholder:text-[#94A3B8]/30"
                  />
                </div>
                <div className="relative group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="e.g. design@client.com"
                    className="w-full px-8 py-5 bg-[#F8FAFC] dark:bg-[#0F172A] border-2 border-transparent rounded-2xl focus:border-[#14B8A6] focus:bg-white dark:focus:bg-[#0F172A] outline-none text-[#0F172A] dark:text-[#F8FAFC] font-bold transition-all placeholder:text-slate-400 dark:placeholder:text-[#94A3B8]/30"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">Service Required</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full px-8 py-5 bg-[#F8FAFC] dark:bg-[#0F172A] border-2 border-transparent rounded-2xl focus:border-[#14B8A6] focus:bg-white dark:focus:bg-[#0F172A] outline-none text-[#0F172A] dark:text-[#F8FAFC] font-bold transition-all cursor-pointer appearance-none"
                >
                  <option>Visual Identity & Design</option>
                  <option>Digital Presence & Growth</option>
                  <option>Brand Artistry & Strategy</option>
                  <option>Full Studio Partnership</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">Your Brief</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell me about your dream brand..."
                  className="w-full px-8 py-5 bg-[#F8FAFC] dark:bg-[#0F172A] border-2 border-transparent rounded-2xl focus:border-[#14B8A6] focus:bg-white dark:focus:bg-[#0F172A] outline-none text-[#0F172A] dark:text-[#F8FAFC] font-bold transition-all placeholder:text-slate-400 dark:placeholder:text-[#94A3B8]/30 resize-none"
                />
              </div>
              <button
                type="submit"
                className="group w-full bg-[#0F172A] dark:bg-[#14B8A6] text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 hover:bg-[#14B8A6] transition-all shadow-3xl shadow-[#14B8A6]/20"
              >
                Send Studio Inquiry <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;