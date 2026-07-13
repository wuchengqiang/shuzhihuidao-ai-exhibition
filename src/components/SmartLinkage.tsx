import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { motion } from 'motion/react';

export default function SmartLinkage() {
  const steps = [
    { title: "观众提问", desc: "参观者向数字人发起语音提问", icon: "01" },
    { title: "意图理解", desc: "数字人分析需求并提取关键指令", icon: "02" },
    { title: "内容调取", desc: "从企业知识库获取相关展陈资料", icon: "03" },
    { title: "展项联动", desc: "驱动大屏切换内容、中控调整灯光", icon: "04" },
  ];

  return (
    <section className="py-32 relative bg-brand-bg-medium overflow-hidden">
      
      {/* Aesthetic Spatial Overlay */}
      <div className="absolute inset-0 museum-grid opacity-5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          number="07"
          title="不只是讲解，更能连接整个展厅"
          subtitle="打破孤立的单机版设备体验，将数字人作为展厅的智能交互中枢，实现语音交互、数字内容与物理设备的无缝联动。"
        />

        <div className="mt-20 relative px-4 md:px-0">
          {/* Animated SVG Path for linkage flow */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-24 -translate-y-1/2 pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 100">
              <path 
                d="M 50,50 Q 250,50 250,50 T 500,50 T 750,50 T 950,50" 
                fill="none" 
                stroke="rgba(94,231,231,0.08)" 
                strokeWidth="1.5" 
                strokeDasharray="4 4"
              />
              <motion.circle 
                r="3" 
                fill="#5ee7e7"
                initial={{ cx: 50, cy: 50, opacity: 0 }}
                animate={{ cx: [50, 250, 500, 750, 950], opacity: [0, 1, 1, 1, 0] }}
                transition={{ duration: 4, ease: "linear", repeat: Infinity }}
                style={{ filter: "drop-shadow(0 0 6px #5ee7e7)" }}
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={step.icon}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="border border-white/5 bg-[#050c14]/80 p-8 flex flex-col items-center text-center relative group hover:border-brand-cyan/20 transition-all duration-300 rounded-none"
              >
                {/* Minimalist Tech Corners */}
                <div className="absolute top-0 left-0 w-1 h-1 bg-brand-cyan/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-1 h-1 bg-brand-cyan/40 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="w-10 h-10 border border-brand-cyan/20 text-brand-cyan font-mono text-xs flex items-center justify-center mb-6 bg-brand-bg-deep group-hover:bg-brand-cyan/10 transition-colors rounded-none">
                  {step.icon}
                </div>
                
                <h4 className="text-base font-normal mb-3 text-gray-200 tracking-tight">{step.title}</h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
