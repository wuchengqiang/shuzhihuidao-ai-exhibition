import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { DIGITAL_HUMAN_DEMO_URL } from '../config/links';
import { motion } from 'motion/react';
import { Play, Sparkles, MonitorCheck, Radio } from 'lucide-react';
import { PlaceholderImage } from './ui/PlaceholderImage';

export default function DigitalHuman() {
  const capabilities = [
    { title: '会讲解', desc: '以流畅连贯的肢体与拟真声音进行展项导览与历史文化科普。' },
    { title: '能听懂观众提问', desc: '搭载高敏语音交互算法，实时捕捉、精准解析现场观众的口头提问。' },
    { title: '能回答展项知识', desc: '深度训练文博专属知识库，准确输出特定文物、科技原理与背景事实。' },
    { title: '能联动大屏内容', desc: '与展厅内LED主屏幕及环幕实时联动，说话时自动呼应展示对应多媒体。' },
    { title: '能连接展厅中控', desc: '完美接入物理中控系统，数字人可通过指令启动周边灯光或机械滑轨。' },
    { title: '能部署在本地内网', desc: '支持离线本地化服务器级私有化部署，确保政府与企业涉密数据安全。' }
  ];

  return (
    <section id="digital-human" className="py-32 relative bg-brand-bg-deep overflow-hidden">
      
      {/* Aesthetic Spatial Overlay */}
      <div className="absolute inset-0 museum-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 pb-8 border-b border-white/5 gap-8">
          <SectionHeading 
            number="06"
            title="展厅里的智能讲解员"
            align="left"
            className="mb-0"
          />
          <p className="text-gray-400 max-w-md font-light text-sm md:text-base leading-relaxed">
            数字人不再是浮于屏幕之外的人物海报，而是与物理展厅深度联动、具备全套专业文博知识体系的真实“智能讲解员”。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Visual representation (Simulated premium vertical floor-standing kiosk frame) */}
          <div className="lg:col-span-6 relative flex flex-col items-center">
            
            {/* Outer structural casing representing an upscale glass terminal */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-full max-w-[420px] h-[580px] bg-gradient-to-b from-[#111e2d] to-[#040810] border-2 border-white/10 p-5 shadow-2xl flex flex-col justify-between"
            >
              
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                  <span className="font-display text-[9px] text-gray-400 tracking-[0.2em] uppercase font-bold">KIOSK TERMINAL // SYSTEM READY</span>
                </div>
                <span className="font-display text-[8px] text-brand-cyan/80">ID: AI-AGENT-09</span>
              </div>

              {/* Central display simulating holographic character */}
              <div className="relative flex-1 my-4 bg-brand-bg-deep border border-white/5 overflow-hidden flex items-center justify-center">
                
                {/* Simulated vertical presentation screen */}
                <div className="absolute inset-0 opacity-40">
                  <PlaceholderImage 
                    text="智能交互数字人讲解端（仿真写实级形象）" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Laser scanline overlay */}
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-brand-cyan/60 to-transparent shadow-[0_0_8px_#5ee7e7] animate-bounce" style={{ animationDuration: '6s' }} />

                {/* Status indicator overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#050c16]/90 border border-brand-cyan/20 px-4 py-2 flex items-center justify-between">
                  <span className="text-[10px] text-brand-cyan font-mono tracking-widest uppercase">AUDIO STREAMING</span>
                  <div className="flex items-center gap-1">
                    <span className="w-1 h-3 bg-brand-cyan/80 rounded-full animate-pulse" />
                    <span className="w-1 h-4 bg-brand-cyan rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                    <span className="w-1 h-2 bg-brand-cyan/60 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>

              </div>

              {/* Terminal Base branding */}
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <span className="text-[10px] text-gray-500 font-light">修远苍擎 文博科技组</span>
                <span className="font-display text-[8px] text-brand-accent-gold tracking-widest">SERIES 2026</span>
              </div>

            </motion.div>
            
            {/* Museum exhibition physical base mock */}
            <div className="w-[300px] h-3 bg-[#0a1524] border-t border-white/10 shadow-2xl" />

          </div>

          {/* Right Column: Customer-friendly B2B Core Capabilities & CTA */}
          <div className="lg:col-span-6 space-y-8 lg:pt-4">
            
            <div className="space-y-3">
              <span className="text-xs font-display tracking-[0.25em] text-brand-cyan/80 uppercase font-semibold">
                Core Capability
              </span>
              <h3 className="text-3xl md:text-4xl font-normal leading-tight text-white">
                赋能文博空间：<br />
                做看得见、听得懂的<span className="text-brand-cyan">互动展项</span>
              </h3>
            </div>

            {/* Structured B2B list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {capabilities.map((cap, i) => (
                <motion.div 
                  key={cap.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-4 border border-white/5 bg-[#070f1a]/80 flex flex-col gap-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-cyan" />
                    <h4 className="text-sm font-semibold text-gray-200">{cap.title}</h4>
                  </div>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">{cap.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* High Impact Primary CTA Panel */}
            <div className="p-6 border border-brand-cyan/20 bg-[#061221] backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Radio className="w-24 h-24 text-brand-cyan" />
              </div>
              
              <p className="text-xs text-gray-300 font-light leading-relaxed mb-6">
                您可以立即点击下方按钮访问修远苍擎在线数字人对话终端。该系统已部署于云端服务器，支持实时的语音识别交互。
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                
                <a 
                  href={DIGITAL_HUMAN_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-cyan text-brand-bg-deep font-semibold text-xs tracking-wider uppercase hover:bg-white transition-all glow-cyan hover:scale-[1.02] active:scale-[0.98] select-none rounded-none"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>立即体验数字人</span>
                </a>

                {/* Status indicator with the required specifications */}
                <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-cyan"></span>
                  </span>
                  <span>在线体验已部署</span>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
