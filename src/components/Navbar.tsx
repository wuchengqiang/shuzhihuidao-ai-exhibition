import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { NAVIGATION } from '../data/navigation';
import { DIGITAL_HUMAN_DEMO_URL } from '../config/links';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Scroll Spy logic
      const sectionIds = ['hero', 'traditional-business', 'platform', 'digital-human', 'cases', 'about'];
      const scrollPosition = window.scrollY + 250; // offset to trigger slightly before crossing line

      // If at the absolute bottom of the page, highlight the last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 150) {
        setActiveSection('about');
        return;
      }

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initialize on mount
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-brand-bg-deep/90 backdrop-blur-xl border-b border-white/5 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Elegant Museum-Style Logo */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Outer golden thin ring */}
            <div className="absolute inset-0 rounded-none border border-brand-accent-gold/40 transform rotate-45 group-hover:rotate-90 transition-transform duration-700" />
            {/* Inner cyan active node */}
            <div className="w-2.5 h-2.5 bg-brand-cyan shadow-[0_0_10px_#5ee7e7]" />
          </div>
          <div className="flex flex-col">
            <span className="text-base tracking-[0.15em] font-medium text-[#f5f6f4]">修远苍擎</span>
            <span className="text-[8px] font-display text-brand-cyan/70 tracking-[0.25em] -mt-1 font-semibold uppercase">EXHIBIT INTEL</span>
          </div>
        </div>

        {/* Curation-style Center Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAVIGATION.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a 
                key={item.label} 
                href={item.href}
                className={`relative text-sm tracking-widest transition-colors py-1 group/nav ${
                  isActive ? 'text-brand-cyan font-medium' : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {/* Underline indicators */}
                <span className={`absolute bottom-0 left-0 h-px bg-brand-cyan transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0 group-hover/nav:w-full'
                }`} />
              </a>
            );
          })}
        </nav>

        {/* Clean Rectangular Action Trigger */}
        <div className="hidden md:flex items-center">
          <a 
            href={DIGITAL_HUMAN_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 rounded-sm border border-brand-cyan/30 text-brand-cyan text-xs tracking-wider uppercase font-medium hover:bg-brand-cyan/10 transition-all glow-cyan hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>在线体验数字人</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile toggle */}
        <button 
          className="md:hidden text-gray-300 p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-brand-bg-deep border-b border-white/5 p-6 md:hidden flex flex-col gap-5 shadow-2xl"
        >
          {NAVIGATION.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a 
                key={item.label} 
                href={item.href}
                className={`text-base tracking-widest transition-colors ${
                  isActive ? 'text-brand-cyan font-medium' : 'text-gray-300 hover:text-brand-cyan'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
          <a 
            href={DIGITAL_HUMAN_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 mt-2 rounded-sm border border-brand-cyan/30 text-brand-cyan text-sm tracking-widest hover:bg-brand-cyan/10 transition-all text-center"
          >
            <span>在线体验数字人</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      )}
    </header>
  );
}
