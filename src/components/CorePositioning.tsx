import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { motion } from 'motion/react';
import { Box, Sparkles, Compass, Eye } from 'lucide-react';

export default function CorePositioning() {
  return (
    <section className="py-32 relative bg-brand-bg-deep overflow-hidden border-t border-white/5">
      {/* Decorative architectural grid overlay */}
      <div className="absolute inset-0 museum-grid opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-brand-cyan/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          number="02"
          title="空间营造与数字智能在展厅相遇"
          subtitle="我们将物理空间的艺术性与数字智能深度融合，赋予展馆持久的生命力。"
        />

        <div className="relative mt-24">
          {/* Subtle architectural vertical axis line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-cyan/20 via-brand-cyan/10 to-transparent hidden md:block -translate-x-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 relative">
            
            {/* Space Construction Plaque */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6 items-start md:items-end md:text-right group"
            >
              {/* Exquisite curation tag */}
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-brand-accent-gold/80">
                <Compass className="w-4 h-4 text-brand-accent-gold" />
                <span>CHAPTER 02-A // PHYSICAL SPACE</span>
              </div>

              <div className="w-full md:max-w-md p-8 border border-white/5 bg-brand-bg-medium/60 relative rounded-none transition-all duration-500 hover:border-brand-accent-gold/30">
                {/* Micro corner accent */}
                <div className="absolute -top-px -left-px w-2 h-2 border-t border-l border-brand-accent-gold/40" />
                <div className="absolute -bottom-px -right-px w-2 h-2 border-b border-r border-brand-accent-gold/40" />

                <h3 className="text-2xl font-light text-white mb-4 tracking-tight">
                  空间营造 <span className="text-brand-accent-gold font-mono text-sm ml-2">ARCHITECTURE</span>
                </h3>
                
                <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
                  从第一张创意草图开始，我们构建承载历史故事与文化精神的物理空间实体。提供从策划定位、空间美学设计、多媒体布展方案到严苛工程施工的全生命周期一体化服务。
                </p>

                <div className="flex flex-wrap gap-2 md:justify-end">
                  {['策划定位', '空间设计', '展陈施工', '文化内容'].map(item => (
                    <span key={item} className="px-2.5 py-1 text-[11px] bg-white/[0.02] border border-white/10 text-gray-300 font-sans tracking-wide">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Digital Intelligence Plaque */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6 items-start mt-8 md:mt-24 group"
            >
              {/* Exquisite curation tag */}
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-brand-cyan/80">
                <Sparkles className="w-4 h-4 text-brand-cyan" />
                <span>CHAPTER 02-B // DIGITAL INTELLIGENCE</span>
              </div>

              <div className="w-full md:max-w-md p-8 border border-white/5 bg-brand-bg-medium/60 relative rounded-none transition-all duration-500 hover:border-brand-cyan/30">
                {/* Micro corner accent */}
                <div className="absolute -top-px -right-px w-2 h-2 border-t border-r border-brand-cyan/40" />
                <div className="absolute -bottom-px -left-px w-2 h-2 border-b border-l border-brand-cyan/40" />

                <h3 className="text-2xl font-light text-white mb-4 tracking-tight">
                  数字赋能 <span className="text-brand-cyan font-mono text-sm ml-2">INTELLIGENCE</span>
                </h3>
                
                <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
                  让静态的陈列品和物理展板产生交互。通过深度注入 AI 智能数字人、高精度触控终端程序、以及自研物联网设备中控系统，让每一个特定展项都能与观众进行实时的知性对话与场景联动。
                </p>

                <div className="flex flex-wrap gap-2">
                  {['智能展示', 'AI 数字人', '设备集成', '数据处理'].map(item => (
                    <span key={item} className="px-2.5 py-1 text-[11px] bg-white/[0.02] border border-white/10 text-gray-300 font-sans tracking-wide">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
