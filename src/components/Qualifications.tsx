import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { QUALIFICATIONS } from '../data/qualifications';
import { PlaceholderImage } from './ui/PlaceholderImage';
import { motion } from 'motion/react';
import { Award, ShieldCheck } from 'lucide-react';

export default function Qualifications() {
  return (
    <section className="py-32 relative bg-brand-bg-medium overflow-hidden border-t border-white/5">
      {/* Structural matrix overlay */}
      <div className="absolute inset-0 museum-grid opacity-5 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-accent-gold/2 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <SectionHeading 
            number="09"
            title="专业能力，支撑项目完美落地"
            align="left"
            className="mb-0"
          />
          <p className="text-gray-400 max-w-sm font-light text-sm leading-relaxed">
            我们拥有完整的行业施工与设计资质，配备资深空间策展顾问团队与高新技术自研系统，为大型文博展馆、企业展示中心及数字化展项提供全链路保障。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {QUALIFICATIONS.map((qual, index) => (
            <motion.div 
              key={qual.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group border border-white/5 bg-brand-bg-deep/90 p-6 relative flex flex-col justify-between hover:border-brand-accent-gold/20 transition-all duration-300"
            >
              {/* Corner tech notch */}
              <div className="absolute -top-px -left-px w-2 h-2 border-t border-l border-white/10 group-hover:border-brand-accent-gold/40 transition-colors" />
              <div className="absolute -bottom-px -right-px w-2 h-2 border-b border-r border-white/10 group-hover:border-brand-accent-gold/40 transition-colors" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-2 border border-white/5 bg-white/[0.02] text-brand-accent-gold">
                    <Award className="w-5 h-5 opacity-80" />
                  </div>
                  <span className="font-mono text-[9px] text-gray-500 tracking-wider uppercase">
                    CERTIFIED NO. {qual.code}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-gray-200 text-sm font-medium tracking-wide">
                    {qual.title}
                  </h4>
                  <p className="text-[11px] text-gray-400 font-light">
                    {qual.type}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-brand-cyan" />
                  VALIDATED STATUS
                </span>
                <span className="text-brand-cyan/80">AUTHORIZED</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
