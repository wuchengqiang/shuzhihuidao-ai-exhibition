import React from 'react';
import { cn } from '../../utils/cn';

interface PlaceholderImageProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string;
  className?: string;
}

export function PlaceholderImage({ text = '真实项目图片待替换', className, ...props }: PlaceholderImageProps) {
  return (
    <div 
      className={cn(
        "relative flex flex-col items-center justify-center bg-gradient-to-br from-[#070e17] via-[#050a11] to-[#04080e] border border-brand-cyan/15 overflow-hidden group/placeholder select-none", 
        className
      )}
      {...props}
    >
      {/* Blueprint Grid lines */}
      <div className="absolute inset-0 museum-grid opacity-30 pointer-events-none" />
      
      {/* Light volumetric backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-brand-cyan/5 blur-3xl pointer-events-none group-hover/placeholder:scale-125 transition-transform duration-1000" />
      
      {/* Corner brackets */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-brand-cyan/40 pointer-events-none" />
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-brand-cyan/40 pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-brand-cyan/40 pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-brand-cyan/40 pointer-events-none" />

      {/* Spatial Crosshair Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-px bg-white/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-px bg-white/10" />

      <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
        <span className="font-display text-[10px] tracking-[0.25em] text-brand-cyan/70 font-semibold uppercase">
          EXHIBITION BLUEPRINT
        </span>
        <span className="text-sm font-light text-gray-400 tracking-wide">
          {text}
        </span>
        <span className="font-display text-[9px] text-gray-600 tracking-widest mt-1">
          SYS-COORD: 30°39'N / 104°04'E
        </span>
      </div>
    </div>
  );
}
