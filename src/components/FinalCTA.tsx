import React, { useState } from 'react';
import { DIGITAL_HUMAN_DEMO_URL } from '../config/links';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Send, HelpCircle } from 'lucide-react';

export default function FinalCTA() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-32 relative bg-brand-bg-deep overflow-hidden border-t border-white/5">
      {/* Light convergence effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-cyan/5 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute inset-0 museum-grid opacity-5 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-8"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 border border-brand-cyan/20 bg-brand-cyan/5 text-[10px] font-mono tracking-widest text-brand-cyan uppercase">
            <span>COOPERATION // NEXT GENERATION</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
            为您的展馆构建<span className="text-brand-cyan">下一代智能互动</span>陈列
          </h2>
          
          <p className="text-base text-gray-400 font-light max-w-2xl leading-relaxed">
            无论是国家级主场馆新建、历史文化馆升级，还是智能数字人交互终端部署，我们从空间美学、文化内容、自研软硬件中控系统三个层面提供最专业的一体化解决方案。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full justify-center">
            <a 
              href={DIGITAL_HUMAN_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-cyan text-brand-bg-deep font-semibold text-xs tracking-wider uppercase hover:bg-white transition-all glow-cyan hover:scale-[1.02] active:scale-[0.98] rounded-none"
            >
              <span>立即体验数字人</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            
            <a 
              href="#cases"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/10 text-white font-semibold text-xs tracking-wider uppercase hover:bg-white hover:text-brand-bg-deep transition-all rounded-none"
            >
              <span>查看传统与数字案例</span>
            </a>
          </div>

          {/* Elegant Project Inquiry Form Slot */}
          <div className="mt-16 w-full max-w-md mx-auto border border-white/5 bg-brand-bg-medium/85 p-8 relative rounded-none text-left">
            {/* Tech line indicator */}
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-brand-cyan to-transparent" />
            
            <h4 className="text-sm font-semibold tracking-wider text-gray-200 mb-6 uppercase flex items-center justify-between">
              <span>预约现场考察与方案设计</span>
              <span className="text-[10px] text-brand-cyan/60 font-mono">FORM-SEC-10</span>
            </h4>
            
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-8 text-brand-cyan">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
                <p className="text-xs font-mono tracking-widest uppercase text-center">SUBMITTED SUCCESSFUL. OUR TEAM WILL CONTACT YOU WITHIN 12 HOURS.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-gray-500 tracking-wider uppercase">Your Name / 姓名与机构</label>
                  <input 
                    type="text" 
                    placeholder="例如：某市科技馆筹建组 / 姓名" 
                    required
                    className="w-full bg-brand-bg-deep/80 border border-white/10 rounded-none px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-cyan transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-gray-500 tracking-wider uppercase">Contact Phone / 电话号码</label>
                  <input 
                    type="tel" 
                    placeholder="请输入有效联系方式" 
                    required
                    className="w-full bg-brand-bg-deep/80 border border-white/10 rounded-none px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-cyan transition-colors"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full mt-2 bg-white/5 hover:bg-brand-cyan hover:text-brand-bg-deep text-white font-semibold text-xs tracking-wider uppercase py-3 border border-white/10 hover:border-brand-cyan transition-all flex items-center justify-center gap-2 rounded-none"
                >
                  <Send className="w-3 h-3" />
                  <span>提交商业方案预约</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
