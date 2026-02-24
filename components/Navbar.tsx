import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = ['home', 'services', 'about', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#14B8A6] rounded-lg flex items-center justify-center text-white font-bold text-xl">
                C
              </div>
              <span className={`text-xl font-bold font-heading ${darkMode ? 'text-[#F8FAFC]' : 'text-[#0F172A]'}`}>
                CREATIVE<span className="text-[#14B8A6]">STUDIO</span>
              </span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-medium transition-colors hover:text-[#14B8A6] relative py-1 ${
                  activeSection === link.href.substring(1) 
                  ? 'text-[#14B8A6] after:content-[""] after:block after:w-full after:h-0.5 after:bg-[#14B8A6] after:absolute after:-bottom-1 after:left-0' 
                  : (darkMode ? 'text-[#94A3B8]' : 'text-slate-600')
                }`}
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-colors ${darkMode ? 'bg-[#1E293B] text-[#38BDF8]' : 'bg-slate-100 text-slate-600'}`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="bg-[#14B8A6] text-white px-6 py-2 rounded-full font-medium hover:bg-[#14B8A6]/90 transition-all transform hover:scale-105 shadow-lg shadow-[#14B8A6]/20"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-colors ${darkMode ? 'bg-[#1E293B] text-[#38BDF8]' : 'bg-slate-100 text-slate-600'}`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${darkMode ? 'text-[#F8FAFC]' : 'text-[#0F172A]'}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-[#0F172A] absolute w-full left-0 top-full border-t border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-4 shadow-2xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`block px-3 py-4 text-lg font-medium rounded-lg ${
                  activeSection === link.href.substring(1) 
                  ? 'bg-teal-50 text-[#14B8A6] dark:bg-[#14B8A6]/20 dark:text-[#14B8A6]' 
                  : 'text-slate-700 dark:text-[#94A3B8] hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 px-3">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="block w-full text-center bg-[#14B8A6] text-white px-6 py-3 rounded-xl font-medium shadow-xl shadow-[#14B8A6]/20"
              >
                Get a Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;