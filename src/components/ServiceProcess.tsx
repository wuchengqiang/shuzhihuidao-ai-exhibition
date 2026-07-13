import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { motion } from 'motion/react';

export default function ServiceProcess() {
  const processes = [
    { title: '需求分析', eng: 'REQS ANALYSE' },
    { title: '策划定位', eng: 'CURATION PLAN' },
    { title: '空间设计', eng: 'SPATIAL DESIGN' },
    { title: '内容创作', eng: 'CONTENT CREATION' },
    { title: '数字开发', eng: 'DIGITAL DEVELOP' },
    { title: '设备联调', eng: 'DEVICE SYNC' },
    { title: '现场实施', eng: 'CONSTRUCTION' },
    { title: '运维更新', eng: 'MAINTENANCE' }
  ];

  return (
    <section className="py-32 relative bg-brand-bg-deep overflow-hidden border-t border-white/5">
      
      {/* Decorative Blueprint Lines */}
      <div className="absolute inset-0 museum-grid opacity-[0.04] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          number="08"
          title="从空间策划，到智能交付"
          subtitle="全链路的一体化高品质服务体系，确保每一个创意构想都在物理与数字空间中完美落地。"
        />

        {/* Timeline container */}
        <div className="mt-20 overflow-x-auto pb-8 hide-scrollbar">
          <div className="flex min-w-max gap-3 px-4 md:px-0 items-center">
            {processes.map((proc, index) => (
              <motion.div 
                key={proc.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-center gap-3"
              >
                {/* Process Step Node Card */}
                <div className="border border-white/5 bg-brand-bg-medium/85 p-6 flex flex-col items-start min-w-[160px] relative rounded-none hover:border-brand-cyan/30 transition-all duration-300">
                  {/* Micro corner indicators */}
                  <div className="absolute top-0 left-0 w-1 h-1 bg-brand-cyan/20" />
                  
                  <span className="text-brand-cyan/60 font-mono text-[10px] tracking-widest mb-1.5">
                    STAGE // 0{index + 1}
                  </span>
                  
                  <span className="text-gray-200 font-medium text-sm tracking-wide mb-1">
                    {proc.title}
                  </span>
                  
                  <span className="text-[8px] text-gray-500 font-mono tracking-wider uppercase">
                    {proc.eng}
                  </span>
                </div>

                {/* Flow Connector Arrow Line */}
                {index < processes.length - 1 && (
                  <div className="flex items-center gap-1">
                    <div className="w-10 h-px bg-gradient-to-r from-white/10 to-transparent" />
                    <span className="text-brand-cyan/30 text-[9px] font-mono">→</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
