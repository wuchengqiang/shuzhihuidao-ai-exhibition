import React from 'react';
import { motion } from 'motion/react';
import { DIGITAL_HUMAN_DEMO_URL } from '../config/links';
import { ArrowUpRight, Play, Cpu, Waves, Activity, Radio } from 'lucide-react';
import { MEDIA_CONFIG } from '../config/media';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030305] pt-16 border-b border-white/5">
      
      {/* BACKGROUND SPATIAL DEPTH & PORTAL EFFECTS */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        
        {/* Real-world high-quality modern museum architectural steel-structure pavilion background photo */}
        <motion.div 
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=2000&q=80')",
          }}
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.35 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
        />

        {/* Elegant Vignette Overlay (fades the image smoothly to deep dark space on all edges) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030305]/80 via-transparent to-[#030305] z-1" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030305]/90 via-transparent to-[#030305]/90 z-1" />

        {/* Deep Ambient Universe & Portal Gradient (on top of the base image for luminous depth) */}
        <motion.div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,_rgba(0,229,255,0.22)_0%,_rgba(0,136,255,0.08)_40%,_transparent_100%)] z-2"
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 3D Perspective Floor Grid simulating exhibition room depth */}
        <div className="absolute bottom-0 left-0 right-0 h-[40vh] opacity-25 [perspective:800px] z-3">
          <div 
            className="w-full h-full border-t border-brand-cyan/20 bg-[linear-gradient(to_right,rgba(0,229,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,229,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"
            style={{ 
              transform: "rotateX(75deg) translateY(-50px)", 
              transformOrigin: "top center" 
            }}
          />
        </div>

        {/* Floating Ambient Dust Nodes */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-60 z-3" />

        {/* SVG Flowing Guide Lines ("展览导览线") */}
        <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <linearGradient id="stream-glow-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00e5ff" stopOpacity="0" />
              <stop offset="30%" stopColor="#00e5ff" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#0088ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0088ff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="stream-glow-2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0088ff" stopOpacity="0" />
              <stop offset="50%" stopColor="#00e5ff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Path 1: Main dynamic flow line */}
          <motion.path 
            d="M -100,600 C 300,500 400,200 900,450 C 1300,650 1500,150 2000,400"
            fill="none" 
            stroke="url(#stream-glow-1)" 
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, ease: "easeInOut" }}
          />

          {/* Path 2: Sub-flow line */}
          <motion.path 
            d="M -50,300 C 400,200 600,600 1100,300 C 1400,100 1600,500 2050,200"
            fill="none" 
            stroke="url(#stream-glow-2)" 
            strokeWidth="1.5"
            strokeDasharray="6 6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 6, ease: "easeInOut", delay: 1 }}
          />
        </svg>
      </div>

      {/* FOREGROUND LAYOUT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center py-12 lg:py-24">
        
        {/* LEFT TEXT PANEL (Hierarchical Visual Composition) */}
        <div className="lg:col-span-6 flex flex-col gap-6 lg:gap-8 justify-center">
          
          {/* Tagline Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 w-max px-4 py-2 rounded-full glass-panel border border-brand-cyan/20 text-xs font-mono tracking-widest text-brand-cyan uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-ping"></span>
            <span>FUTURE DIGITAL MUSEUM</span>
          </motion.div>

          {/* Main Title with high impact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.12] text-white">
              让展览从被观看<br />
              <span className="relative inline-block mt-2">
                <span className="text-gradient">走向可对话</span>
                <span className="absolute left-0 bottom-1 w-full h-[3px] bg-gradient-to-r from-brand-cyan to-transparent"></span>
              </span>
            </h1>
          </motion.div>

          {/* High legibility description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-xl"
          >
            从展馆空间建设、数字内容创作，到 AI 数字人、触控交互和设备联动，构建可体验、可更新、可运营的智能展厅。
          </motion.p>

          {/* Interactive Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <a 
              href={DIGITAL_HUMAN_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-brand-cyan text-brand-bg-deep font-semibold transition-all hover:bg-[#33ebff] glow-cyan hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-4 h-4 fill-current transition-transform group-hover:scale-110" />
              <span>在线体验数字人</span>
            </a>
            
            <a 
              href="#traditional-business"
              className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full glass-panel border border-white/10 text-white font-medium transition-all hover:bg-white/10 hover:border-brand-cyan/40 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>探索解决方案</span>
              <ArrowUpRight className="w-4 h-4 text-brand-cyan transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </motion.div>

          {/* Curator Side-Notes to reinforce brand values */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.5 }}
            className="hidden xl:grid grid-cols-3 gap-6 pt-8 border-t border-white/10 max-w-lg"
          >
            <div className="space-y-1">
              <span className="text-xs text-brand-cyan font-mono tracking-widest block">01 / SPACE</span>
              <span className="text-xs text-gray-400 font-light">物理展馆创意策划</span>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-brand-cyan font-mono tracking-widest block">02 / CONTENT</span>
              <span className="text-xs text-gray-400 font-light">沉浸式数字艺术内容</span>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-brand-cyan font-mono tracking-widest block">03 / CO-TALK</span>
              <span className="text-xs text-gray-400 font-light">AI数字人与系统联动</span>
            </div>
          </motion.div>

        </div>

        {/* RIGHT VISUAL WORK: The Immersive Interactive Exhibition Kiosk */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-6 relative h-[500px] md:h-[620px] xl:h-[680px] w-full rounded-3xl overflow-hidden border border-brand-cyan/20 glass-panel shadow-[0_0_50px_rgba(0,229,255,0.05)] bg-[#040813]/60 backdrop-blur-xl"
        >
          {MEDIA_CONFIG.heroMode === 'image' && (
            <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
              
              {/* Terminal Diagnostics Header */}
              <div className="flex items-center justify-between z-10 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-ping" />
                  <div className="font-mono text-xs tracking-wider text-gray-400">
                    DEVICE ID: <span className="text-brand-cyan">AOXIA-HOLO.01</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
                  <span className="text-brand-cyan/80">LATENCY: 12ms</span>
                  <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">LIVE</span>
                </div>
              </div>

              {/* Central Immersive Hologram Display */}
              <div className="flex-1 flex items-center justify-center relative my-4">
                
                {/* Immersive Gate / Concentric Optical rings background */}
                <div className="absolute w-[360px] h-[360px] md:w-[480px] md:h-[480px] rounded-full border border-brand-cyan/5 flex items-center justify-center">
                  <div className="absolute w-[80%] h-[80%] rounded-full border border-brand-blue/10 flex items-center justify-center animate-spin" style={{ animationDuration: '30s' }} />
                  <div className="absolute w-[60%] h-[60%] rounded-full border border-brand-cyan/20 flex items-center justify-center animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
                  <div className="absolute w-[40%] h-[40%] rounded-full bg-brand-cyan/5 filter blur-3xl" />
                </div>

                {/* Holographic Digital Human Silhouette (Pure beautiful SVG Art) */}
                <div className="relative z-10 w-full h-full max-h-[380px] md:max-h-[460px] flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="body-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.8" />
                        <stop offset="60%" stopColor="#0088ff" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#03060f" stopOpacity="0" />
                      </linearGradient>
                      <filter id="glow-effect" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Cybernetic Grid behind the head */}
                    <g opacity="0.15">
                      <line x1="100" y1="20" x2="100" y2="220" stroke="#00e5ff" strokeWidth="0.5" />
                      <line x1="20" y1="120" x2="180" y2="120" stroke="#00e5ff" strokeWidth="0.5" />
                      <circle cx="100" cy="120" r="60" stroke="#00e5ff" strokeWidth="0.5" strokeDasharray="3 3" />
                    </g>

                    {/* Hologram Scanner Vertical Line scanning up and down */}
                    <motion.line 
                      x1="30" x2="170" 
                      y1="50" y2="50" 
                      stroke="#00e5ff" 
                      strokeWidth="1.5" 
                      opacity="0.6"
                      filter="url(#glow-effect)"
                      animate={{ y: [40, 190, 40] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Highly aesthetic glowing digital guide silhouette */}
                    <motion.g 
                      filter="url(#glow-effect)"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {/* Outer Ring surrounding Avatar */}
                      <circle cx="100" cy="110" r="75" stroke="#00e5ff" strokeOpacity="0.15" strokeWidth="1" />
                      
                      {/* Avatar Hair and Face outline - elegant mesh representation */}
                      <path d="M100,55 C88,55 78,65 78,78 C78,85 81,95 86,100 C88,103 89,106 88,110 L87,118 L113,118 L112,110 C111,106 112,103 114,100 C119,95 122,85 122,78 C122,65 112,55 100,55 Z" fill="url(#body-gradient)" opacity="0.9" />
                      
                      {/* Facial tech accents (glowing vector guides) */}
                      <path d="M90,82 Q100,85 110,82" stroke="#00e5ff" strokeWidth="0.75" strokeLinecap="round" opacity="0.7" />
                      <circle cx="100" cy="72" r="1.5" fill="#00e5ff" opacity="0.8" />
                      
                      {/* Shoulder & Chest posture */}
                      <path d="M60,165 C60,140 75,128 92,126 L108,126 C125,128 140,140 140,165 L145,210 L55,210 Z" fill="url(#body-gradient)" opacity="0.65" />
                      
                      {/* Dynamic core energy point */}
                      <circle cx="100" cy="145" r="4" fill="#00e5ff" filter="url(#glow-effect)" />
                      <circle cx="100" cy="145" r="8" stroke="#00e5ff" strokeWidth="1" strokeOpacity="0.5" className="animate-pulse" />
                    </motion.g>
                  </svg>
                </div>
              </div>

              {/* Diagnostics & Interactive State Footer */}
              <div className="z-10 bg-white/[0.02] border border-white/5 rounded-xl p-4 flex items-center justify-between gap-4">
                
                {/* Voice soundwave analyzer */}
                <div className="flex flex-col gap-1.5 w-full">
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-1">
                    <div className="flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-brand-cyan" />
                      <span>智能展厅多维联动指标</span>
                    </div>
                    <span className="text-brand-cyan font-semibold text-[10px]">ACTIVE</span>
                  </div>
                  
                  {/* The exact 4 labels requested by user */}
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: '智能讲解', val: 'SYS-01' },
                      { label: '连续对话', val: 'SYS-02' },
                      { label: '展项问答', val: 'SYS-03' },
                      { label: '大屏联动', val: 'SYS-04' }
                    ].map((item) => (
                      <div key={item.label} className="p-2 bg-brand-bg-deep/90 border border-brand-cyan/20 text-center">
                        <div className="text-[10px] text-white font-medium">{item.label}</div>
                        <div className="text-[8px] text-brand-cyan/70 font-mono mt-0.5">{item.val}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}
        </motion.div>

      </div>

      {/* Downward Museum Navigation Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none select-none">
        <span className="text-[10px] font-display text-gray-500 tracking-[0.25em] uppercase">向下探索</span>
        <div className="h-10 w-px bg-gradient-to-b from-brand-cyan/60 to-transparent" />
        <span className="font-display text-xs text-brand-cyan/80 font-bold">CHAPTER 01</span>
      </div>
    </section>
  );
}

