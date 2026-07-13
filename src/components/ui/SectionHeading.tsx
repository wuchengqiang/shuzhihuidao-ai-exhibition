import React from 'react';
import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  id?: string;
  title: string;
  subtitle?: string;
  number?: string;
  className?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ id, title, subtitle, number, className, align = 'center' }: SectionHeadingProps) {
  return (
    <div className={cn("mb-16", align === 'center' ? 'text-center mx-auto' : 'text-left', className)}>
      {number && (
        <div className={cn("inline-flex items-center gap-3 mb-4", align === 'center' ? 'justify-center' : '')}>
          <span className="h-px w-6 bg-brand-cyan/40" />
          <span className="font-display font-medium text-xs tracking-[0.25em] text-brand-cyan/80 uppercase">
            CHAPTER {number}
          </span>
          <span className="h-px w-6 bg-brand-cyan/40" />
        </div>
      )}
      <h2 
        id={id} 
        className="text-3xl md:text-5xl font-normal tracking-tight mb-6 text-[#f5f6f4] leading-[1.15]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-gray-400 max-w-3xl text-base md:text-lg font-light leading-relaxed", align === 'center' ? 'mx-auto' : '')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
