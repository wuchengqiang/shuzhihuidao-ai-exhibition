import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { TRADITIONAL_BUSINESS } from '../data/business';
import { PlaceholderImage } from './ui/PlaceholderImage';
import { motion } from 'motion/react';

export default function TraditionalBusiness() {
  const [b1, b2, b3, b4] = TRADITIONAL_BUSINESS;

  return (
    <section id="traditional-business" className="py-32 relative bg-brand-bg-medium overflow-hidden">
      
      {/* Background fine grids & light flow */}
      <div className="absolute inset-0 museum-grid opacity-15 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Fine-line coordinate design header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 pb-8 border-b border-white/5">
          <SectionHeading 
            number="03"
            title="构建承载内容的真实空间"
            align="left"
            className="mb-0"
          />
          <div className="text-right text-xs font-mono text-gray-500 mt-4 md:mt-0 tracking-[0.2em] uppercase">
            <span>SPATIAL CONSTRUCTS & INFRASTRUCTURE</span>
            <div className="text-brand-cyan mt-1">SCALE: 1:1 REAL落地</div>
          </div>
        </div>

        {/* Curation asymmetrical layout flow */}
        <div className="space-y-32">

          {/* Section 1 & 2: Asymmetric Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            
            {/* Business 1: 展馆工程 - 60% Wide Large Canvas */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="lg:col-span-7 group"
            >
              <div className="relative h-[480px] w-full overflow-hidden border border-white/5 bg-[#03060f]">
                <PlaceholderImage 
                  text="国家级/省市级党建廉洁馆、博物馆、纪念馆项目实景" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                />
                
                {/* Curator's label (Floating Gallery Tag) */}
                <div className="absolute left-6 bottom-6 bg-[#040813]/95 border border-brand-cyan/20 p-5 max-w-sm backdrop-blur-md">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-brand-cyan font-mono text-xs font-semibold">{b1.id}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                    <span className="font-display text-[10px] text-gray-400 tracking-[0.2em] uppercase">MUSEUM ENGINEERING</span>
                  </div>
                  <h4 className="text-xl font-medium text-white mb-2">{b1.title}</h4>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">{b1.description}</p>
                </div>
              </div>
            </motion.div>

            {/* Business 2: 文化建设 - Vertical Slate Image & Tag */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-5 lg:mt-16 group"
            >
              <div className="relative h-[560px] w-full overflow-hidden border border-white/5 bg-[#03060f] flex flex-col justify-between p-8">
                
                {/* Image takes center */}
                <div className="absolute inset-0 opacity-40">
                  <PlaceholderImage 
                    text="机关/企业文化墙与展陈物理空间实景" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Upper index mark */}
                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-brand-accent-gold font-mono text-3xl font-light">{b2.id}</span>
                  <span className="px-3 py-1 bg-white/5 text-[10px] font-mono text-gray-400 uppercase tracking-widest border border-white/5">
                    CULTURE HUB
                  </span>
                </div>

                {/* Bottom floating details */}
                <div className="relative z-10 bg-brand-bg-deep/90 border border-white/10 p-6 backdrop-blur-md">
                  <h4 className="text-2xl font-normal text-white mb-3">{b2.title}</h4>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">{b2.description}</p>
                  
                  <div className="mt-4 flex gap-2">
                    {['精神堡垒', '成果展廊', '微党建阵地'].map(lbl => (
                      <span key={lbl} className="text-[10px] text-brand-accent-gold bg-brand-accent-gold/5 px-2 py-0.5 border border-brand-accent-gold/10 font-mono">
                        {lbl}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>

          </div>

          {/* Flowing connector line with SVG stream path */}
          <div className="relative w-full h-16 flex items-center justify-center">
            <svg className="w-full h-full max-w-5xl" viewBox="0 0 1000 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M 10,20 L 990,20" 
                stroke="rgba(94, 231, 231, 0.12)" 
                strokeWidth="1.5" 
                strokeDasharray="4 4"
              />
              <motion.circle 
                r="3" 
                fill="#5ee7e7"
                animate={{ cx: [10, 990] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                style={{ filter: "drop-shadow(0 0 8px #5ee7e7)" }}
              />
            </svg>
          </div>

          {/* Section 3 & 4: Alternate Asymmetric Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            
            {/* Business 3: 空间创意 - Vertical elegant exhibition block */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="lg:col-span-5 group"
            >
              <div className="relative h-[540px] w-full overflow-hidden border border-white/5 bg-[#03060f] flex flex-col justify-between p-8">
                <div className="absolute inset-0 opacity-40">
                  <PlaceholderImage 
                    text="特色文旅街区、社区文化空间与景观环创" 
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-brand-cyan/80 font-mono text-3xl font-light">{b3.id}</span>
                  <span className="px-3 py-1 bg-white/5 text-[10px] font-mono text-gray-400 uppercase tracking-widest border border-white/5">
                    CREATIVE SPACES
                  </span>
                </div>

                <div className="relative z-10 bg-[#060a12]/95 border border-white/5 p-6 backdrop-blur-md">
                  <h4 className="text-2xl font-normal text-white mb-3">{b3.title}</h4>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">{b3.description}</p>
                  
                  <div className="mt-4 flex gap-2">
                    {['文旅街区', '社区景观', '环创软装'].map(lbl => (
                      <span key={lbl} className="text-[10px] text-brand-cyan bg-brand-cyan/5 px-2 py-0.5 border border-brand-cyan/10 font-mono">
                        {lbl}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Business 4: 数字科技 - Large Wide Showcase with subtle active glow */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-7 lg:mt-12 group"
            >
              <div className="relative h-[460px] w-full overflow-hidden border border-brand-cyan/25 bg-[#040813]">
                
                {/* Tech background pattern */}
                <div className="absolute inset-0 opacity-55">
                  <PlaceholderImage 
                    text="多媒体设备、交互程序与数字屏联动实景" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Diagonal light rays */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/10 via-transparent to-transparent pointer-events-none" />

                {/* Tech floating tag */}
                <div className="absolute right-6 bottom-6 bg-[#040813]/95 border border-brand-cyan/30 p-6 max-w-sm backdrop-blur-md">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-brand-cyan font-mono text-xs font-semibold">{b4.id}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                    <span className="font-display text-[10px] text-brand-cyan tracking-[0.2em] uppercase">DIGITAL EXHIBITION INTEL</span>
                  </div>
                  <h4 className="text-xl font-medium text-white mb-2">{b4.title}</h4>
                  <p className="text-xs text-gray-300 font-light leading-relaxed">{b4.description}</p>
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
