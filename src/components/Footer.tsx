import React from 'react';
import { BRAND } from '../config/brand';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-brand-bg-deep relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="text-xs text-gray-500 flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-6">
          <span className="font-sans font-light tracking-wide">{BRAND.copyright}</span>
          <span className="hidden md:inline text-white/10">|</span>
          <a href="#" className="hover:text-brand-cyan transition-colors font-sans font-light">{BRAND.icp}</a>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-gray-500 font-mono tracking-widest uppercase">
          <span>SYSTEM VERSION // VER 2026.1</span>
          <span className="text-white/10">|</span>
          <span>{BRAND.platformName}</span>
        </div>
      </div>
    </footer>
  );
}
