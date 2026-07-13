import React, { useState } from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { CASES } from '../data/cases';
import { PlaceholderImage } from './ui/PlaceholderImage';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Grid, Compass } from 'lucide-react';

const CATEGORIES = [
  "党建／廉洁馆",
  "博物／纪念馆",
  "企业／科技馆",
  "历史／文化馆",
  "空间／环创"
];

export default function Cases() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  const filteredCases = CASES.filter(item => item.category === activeCategory);

  return (
    <section id="cases" className="py-32 relative bg-brand-bg-deep">
      
      {/* Decorative subtle ambient backdrop */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-cyan/3 blur-[140px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Curatorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8 pb-10 border-b border-white/5">
          <SectionHeading 
            number="04"
            title="真实空间 经典案例"
            align="left"
            className="mb-0"
          />
          
          <p className="text-gray-400 max-w-md font-light text-sm md:text-base leading-relaxed">
            我们拒绝虚浮概念，坚持在真实物理空间中打磨完美细节。以下为修远苍擎在各大展陈领域的经典落地实践。
          </p>
        </div>

        {/* Minimalist Tab Selectors */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-20 pb-4 border-b border-white/5">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="relative pb-4 text-sm tracking-widest transition-all duration-300 focus:outline-none group"
              >
                <span className={isActive ? "text-white font-medium" : "text-gray-500 hover:text-gray-300"}>
                  {cat}
                </span>
                {isActive ? (
                  <motion.div 
                    layoutId="activeCategoryLine"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-cyan"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : (
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white/20 transition-all duration-300 group-hover:w-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Curation Display */}
        <div className="space-y-32">
          <AnimatePresence mode="wait">
            {filteredCases.length > 0 ? (
              filteredCases.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
                  >
                    
                    {/* Column 1: Info (Left/Right alternating) */}
                    <div className={`lg:col-span-4 ${isEven ? 'lg:order-1' : 'lg:order-2'} space-y-6 lg:py-4`}>
                      
                      {/* Space tag coordinates */}
                      <div className="flex items-center gap-3">
                        <span className="font-display font-medium text-xs tracking-[0.2em] text-brand-cyan">
                          COORD // {item.id.toUpperCase()}
                        </span>
                        <span className="h-px w-8 bg-brand-cyan/20" />
                        <span className="text-xs text-brand-accent-gold font-mono tracking-widest">
                          [ M-C ]
                        </span>
                      </div>

                      <h3 className="text-3xl md:text-4xl font-normal text-[#f5f6f4] leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-400 font-light leading-relaxed">
                        作为 {item.category} 的行业标杆，该展馆完美融合了高端物理空间施工技艺和文博学术策展逻辑，通过光影声效和精密材质营造独树一帜的参观仪式感。
                      </p>

                      {/* Professional details of standard implementation steps */}
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center gap-2 text-xs text-gray-500 font-light">
                          <Compass className="w-3.5 h-3.5 text-brand-cyan/60" />
                          <span>空间策划 · 施工图设计 · 现场数字化联调</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 font-light">
                          <Grid className="w-3.5 h-3.5 text-brand-cyan/60" />
                          <span>内置智能设备：交互讲解、多媒体互动滑轨</span>
                        </div>
                      </div>

                      {/* Precise trigger button */}
                      <div className="pt-4">
                        <div className="inline-flex items-center gap-2 text-xs tracking-widest text-brand-cyan border-b border-brand-cyan/20 pb-1 cursor-pointer hover:border-brand-cyan transition-colors">
                          <span>查看项目</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>

                    </div>

                    {/* Column 2: Interactive Main Work Graphics */}
                    <div className={`lg:col-span-8 ${isEven ? 'lg:order-2' : 'lg:order-1'} space-y-6`}>
                      
                      {/* Main Big Canvas */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/5 bg-brand-bg-cabinet group">
                        <PlaceholderImage 
                          text={`${item.title} — 大型沉浸式展陈主空间实景预览`} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                        />
                        <div className="absolute inset-0 bg-[#05080d]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="px-5 py-2 border border-brand-cyan/40 bg-brand-bg-deep/90 text-brand-cyan text-xs tracking-widest uppercase rounded-sm">
                            查看空间细节
                          </div>
                        </div>
                      </div>

                      {/* Detail Sub-images (Horizontal grid pair) */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="aspect-[16/9] w-full overflow-hidden border border-white/5 bg-brand-bg-deep">
                          <PlaceholderImage 
                            text="展台节点与材质细节" 
                            className="w-full h-full object-cover opacity-80"
                          />
                        </div>
                        <div className="aspect-[16/9] w-full overflow-hidden border border-white/5 bg-brand-bg-deep">
                          <PlaceholderImage 
                            text="多媒体交互系统界面" 
                            className="w-full h-full object-cover opacity-80"
                          />
                        </div>
                      </div>

                    </div>

                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-20 text-gray-500">
                暂无此类别的案例。
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
