import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { PLATFORM_SYSTEMS } from '../data/platform';
import { motion } from 'motion/react';
import { BRAND } from '../config/brand';
import { Cpu, Layers, Activity, HelpCircle } from 'lucide-react';

const SYSTEM_DESCRIPTIONS = [
  "智能数字人讲解与高维度多模态展陈终端的无缝联结，实现展览从被观看走向实时双向对话。",
  "以大语言模型与多模态AI算法深度整合海量文博档案，实现文案自动提炼、高真音频渲染与展陈资产智能调度。",
  "打破传统多媒体孤岛，通过统一AI物联网网关一键联调展厅灯光、多点触控台、滑轨屏与大型环幕屏。"
];

export default function Platform() {
  return (
    <section id="platform" className="py-32 relative bg-brand-bg-medium overflow-hidden">
      
      {/* Abstract Background Atmospheric Elements */}
      <div className="absolute inset-0 museum-grid opacity-20 pointer-events-none" />
      <div className="absolute -top-40 right-10 w-[500px] h-[500px] bg-brand-blue/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[600px] h-[600px] bg-brand-cyan/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Curatorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-32">
          <SectionHeading 
            number="05"
            title="修远苍擎 AI 展览展示云平台"
            subtitle="整合全链路 AI 大模型与先进物联网中控网关，构建一站式、可灵活升级、全域物联调度的现代展馆核心数字大脑。"
          />
        </div>

        {/* Connected Showroom Layout */}
        <div className="space-y-48 relative">
          
          {/* Ongoing Digital Light Flow Connector (Vertical line) */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-brand-cyan/40 via-brand-blue/20 to-brand-accent-gold/40 hidden md:block" />

          {PLATFORM_SYSTEMS.map((sys, index) => {
            const isEven = index % 2 === 0;
            const coreValue = SYSTEM_DESCRIPTIONS[index];
            
            return (
              <motion.div 
                key={sys.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`relative flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-20 items-center`}
              >
                
                {/* Visual Graphics Column (Simulating real modern hardware engine schematic) */}
                <div className="flex-1 w-full relative">
                  
                  {/* Huge Room Identifier */}
                  <div className="absolute -top-16 -left-4 font-display text-[150px] font-bold text-white/[0.02] select-none leading-none pointer-events-none">
                    ROOM {sys.id}
                  </div>

                  <div className="relative h-[380px] w-full bg-[#050d15]/80 border border-white/5 rounded-none p-8 flex items-center justify-center overflow-hidden">
                    
                    {/* Background faint mesh layout */}
                    <div className="absolute inset-0 opacity-10 museum-grid pointer-events-none" />
                    
                    {/* Dynamic Graphic Asset based on room index */}
                    {index === 0 && (
                      <div className="relative w-48 h-48 flex items-center justify-center">
                        {/* Orbiting particles */}
                        <div className="absolute inset-0 rounded-full border border-brand-cyan/20 animate-spin" style={{ animationDuration: '12s' }} />
                        <div className="absolute w-36 h-36 rounded-full border border-brand-cyan/30 border-dashed animate-reverse-spin" style={{ animationDuration: '8s' }} />
                        <div className="absolute w-24 h-24 rounded-full border border-white/10 flex items-center justify-center">
                          <Cpu className="w-8 h-8 text-brand-cyan" />
                        </div>
                        {/* Interactive floating dots */}
                        <span className="absolute top-2 left-6 w-1.5 h-1.5 bg-brand-cyan rounded-full shadow-[0_0_8px_#5ee7e7]" />
                        <span className="absolute bottom-6 right-2 w-2 h-2 bg-brand-accent-gold rounded-full shadow-[0_0_8px_#c9bba4]" />
                      </div>
                    )}

                    {index === 1 && (
                      <div className="relative w-48 h-48 flex items-center justify-center">
                        {/* Layered servers schematic */}
                        <div className="space-y-3 relative z-10">
                          {[1, 2, 3].map((l) => (
                            <div key={l} className="w-28 h-6 bg-brand-bg-deep/90 border border-brand-blue/30 flex items-center justify-between px-3">
                              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                              <div className="w-12 h-1 bg-white/20 rounded-full" />
                              <div className="w-3 h-1 bg-brand-blue/40 rounded-full" />
                            </div>
                          ))}
                        </div>
                        {/* Radiating digital wave lines */}
                        <div className="absolute w-44 h-44 rounded-full border border-brand-blue/15 animate-ping" style={{ animationDuration: '4s' }} />
                      </div>
                    )}

                    {index === 2 && (
                      <div className="relative w-48 h-48 flex items-center justify-center">
                        {/* Radar Scan graphic */}
                        <div className="absolute inset-0 rounded-full border border-brand-accent-gold/20 flex items-center justify-center">
                          <div className="w-32 h-32 rounded-full border border-brand-accent-gold/30 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full border border-brand-accent-gold/40 flex items-center justify-center">
                              <Activity className="w-6 h-6 text-brand-accent-gold animate-pulse" />
                            </div>
                          </div>
                        </div>
                        {/* Rotating scanner beam */}
                        <div className="absolute w-full h-full border-t border-brand-accent-gold/30 rounded-full animate-spin" style={{ animationDuration: '6s' }} />
                      </div>
                    )}

                    {/* Edge coordinates label */}
                    <div className="absolute bottom-3 right-4 font-display text-[9px] text-gray-500 tracking-widest">
                      [ LATENCY: &lt;15MS // SEC_FLOW ]
                    </div>
                  </div>
                </div>

                {/* Content Column */}
                <div className="flex-1 space-y-6">
                  
                  {/* Digital light marker for connection node */}
                  <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-brand-cyan bg-brand-bg-deep z-20 ${
                    isEven 
                      ? 'md:left-1/2 md:-translate-x-1/2' 
                      : 'md:left-1/2 md:-translate-x-1/2'
                  }`}>
                    <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full mx-auto mt-0.5 animate-pulse" />
                  </div>

                  <div className="inline-flex items-center gap-3">
                    <span className="font-display text-xs text-brand-cyan tracking-widest uppercase font-semibold">
                      SYSTEM 0{sys.id}
                    </span>
                    <span className="h-px w-6 bg-brand-cyan/20" />
                    <span className="text-xs text-gray-400 font-light font-display">CLOUD INTEGRATION</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-normal text-white">
                    {sys.title}
                  </h3>

                  <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">
                    {coreValue}
                  </p>

                  {/* Clean curation pills (Fine borders instead of high-pill buttons) */}
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {sys.features.map(feature => (
                      <span 
                        key={feature} 
                        className="px-3.5 py-1.5 text-xs text-gray-300 border border-white/5 bg-[#0a1523] rounded-none hover:border-brand-cyan/40 transition-colors"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
