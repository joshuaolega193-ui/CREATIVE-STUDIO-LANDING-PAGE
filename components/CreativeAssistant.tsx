import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, X, Bot, User, Palette } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const CreativeAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "Hello! I'm Joshua's Creative Muse. Think of me as your bridge to the studio's brain. Need a fresh color palette, a tagline for your post, or just a creative spark? I'm ready when you are." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: "You are the 'Creative Muse' of Joshua Olega, a premium graphic designer and social media manager. Your tone is artistic, sophisticated, confident, and deeply human. You help clients brainstorm bold design ideas, viral content loops, and elite branding strategies. Use expressive, professional language. Keep responses concise but impactful. Never sound robotic.",
        },
      });

      const assistantMsg = response.text || "I'm sorry, I couldn't channel that creative energy right now.";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMsg }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "It seems my creative flow has hit a temporary block. Let's try that again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-10 right-10 z-40 bg-[#0F172A] dark:bg-[#14B8A6] text-white p-5 rounded-3xl shadow-[0_20px_50px_rgba(20,184,166,0.3)] hover:scale-110 transition-all transform group active:scale-95"
      >
        <Palette size={28} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute right-full mr-6 bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none border border-slate-100 dark:border-slate-800">
          Summon the Muse
        </span>
      </button>

      {/* Side Panel */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="relative w-full max-w-lg bg-white dark:bg-[#0F172A] h-full shadow-[0_0_100px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="p-8 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between bg-[#0F172A] dark:bg-[#0F172A] text-white relative">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-[#14B8A6] rounded-[1.25rem] flex items-center justify-center shadow-2xl shadow-[#14B8A6]/30">
                    <Sparkles size={28} />
                  </div>
                  <div>
                    <h3 className="font-black text-xl tracking-tight">The Muse</h3>
                    <p className="text-[10px] opacity-50 uppercase tracking-[0.2em] font-bold">Joshua's Creative Mind</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"
                >
                  <X size={24} />
                </button>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent opacity-30" />
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-10 scroll-smooth">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[90%] flex gap-5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg ${msg.role === 'user' ? 'bg-[#14B8A6]' : 'bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-100 dark:border-slate-800'}`}>
                        {msg.role === 'user' ? <User size={18} className="text-white" /> : <Bot size={18} className="text-[#14B8A6]" />}
                      </div>
                      <div className={`p-6 rounded-[2rem] text-base leading-relaxed font-medium ${
                        msg.role === 'user' 
                          ? 'bg-[#0F172A] text-white rounded-tr-none shadow-xl' 
                          : 'bg-[#F8FAFC] dark:bg-[#1E293B] dark:text-[#94A3B8] rounded-tl-none border border-slate-100 dark:border-slate-800 shadow-sm'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-[#F8FAFC] dark:bg-[#1E293B] p-6 rounded-[2rem] rounded-tl-none flex gap-3 border border-slate-100 dark:border-slate-800">
                      <div className="w-2 h-2 bg-[#14B8A6] rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <div className="w-2 h-2 bg-[#14B8A6] rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <div className="w-2 h-2 bg-[#14B8A6] rounded-full animate-bounce" />
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="p-8 bg-slate-50/50 dark:bg-[#0F172A] border-t border-slate-100 dark:border-slate-900">
                <div className="relative group">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Describe your brand's vibe..."
                    className="w-full pl-8 pr-16 py-6 bg-white dark:bg-[#1E293B] border-2 border-transparent focus:border-[#14B8A6] rounded-[1.75rem] shadow-xl outline-none dark:text-[#F8FAFC] font-bold transition-all"
                  />
                  <button
                    onClick={handleSend}
                    disabled={isLoading}
                    className="absolute right-3 top-3 bottom-3 px-5 bg-[#0F172A] dark:bg-[#14B8A6] text-white rounded-2xl hover:bg-[#14B8A6] disabled:opacity-50 transition-all flex items-center justify-center active:scale-95 shadow-xl"
                  >
                    <Send size={22} />
                  </button>
                </div>
                <div className="flex items-center justify-center gap-2 mt-6">
                  <span className="w-1 h-1 bg-[#14B8A6] rounded-full" />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#94A3B8]">
                    Artistry & Strategy Combined
                  </p>
                  <span className="w-1 h-1 bg-[#14B8A6] rounded-full" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CreativeAssistant;