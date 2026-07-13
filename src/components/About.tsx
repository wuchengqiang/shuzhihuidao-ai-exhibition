import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { BRAND } from '../config/brand';
import { motion } from 'motion/react';
import { Compass, Mail, Phone, MapPin } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 relative bg-brand-bg-deep overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 museum-grid opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-cyan/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          number="10"
          title="关于我们"
          align="left"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Main Info Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-brand-cyan">
              <Compass className="w-4 h-4" />
              <span>THE REYNOLD SPATIAL GROUP // EST. 2026</span>
            </div>

            <h3 className="text-3xl font-light text-white tracking-tight leading-tight">{BRAND.companyName}</h3>
            
            <p className="text-gray-400 font-light text-base leading-relaxed">
              我们是业内领先的智能文博空间集成服务商。我们深信，一个成功的展厅不仅在于宏大的物理构造，更在于其内在数字智能与故事灵魂的有机流动。我们通过顶级的物理空间营造、深刻的文化内容雕琢、以及多维联动的 AI 数字人交互，为下一代国家级博物馆、科技馆及企业展示中心提供极具震撼力的未来陈列方案。
            </p>
            
            <p className="text-xs text-gray-600 font-mono tracking-wider">
              * 文博空间策划与数字智能研发团队承建 / 粤公网安备 待本地补充
            </p>
          </motion.div>

          {/* Contact Details Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5 border border-white/5 bg-brand-bg-medium/80 p-8 relative rounded-none flex flex-col gap-6"
          >
            {/* Tech Corner Accent */}
            <div className="absolute -top-px -right-px w-2 h-2 border-t border-r border-brand-cyan/30" />
            <div className="absolute -bottom-px -left-px w-2 h-2 border-b border-l border-brand-cyan/30" />

            <div className="flex flex-col gap-2">
              <span className="text-[10px] text-brand-cyan font-mono tracking-widest uppercase flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> ADDRESS / 物理地址
              </span>
              <span className="text-gray-300 font-light text-sm tracking-wide leading-relaxed">{BRAND.address}</span>
            </div>

            <div className="w-full h-px bg-white/5" />

            <div className="flex flex-col gap-4">
              <span className="text-[10px] text-brand-cyan font-mono tracking-widest uppercase flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> CONTACT / 商务联系
              </span>
              
              <div className="space-y-2 font-light text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span>电话：{BRAND.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span>邮箱：{BRAND.email}</span>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
