import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DIGITAL_HUMAN_DEMO_URL, HAS_DIGITAL_HUMAN_DEMO } from '../config/links';
import { GENERATED_MEDIA } from '../config/media';

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const experienceHref = HAS_DIGITAL_HUMAN_DEMO ? DIGITAL_HUMAN_DEMO_URL : '#digital-human';

  return (
    <section id="hero" className="hero-hall">
      <div className="hero-coordinate hero-coordinate--top">CHENGDU · 30.67°N / 104.06°E</div>
      <div className="hero-coordinate hero-coordinate--side">DIGITAL EXHIBITION / 2026</div>

      <div className="hero-architecture" aria-hidden="true">
        <picture className="hero-concept-media">
          <source type="image/avif" srcSet={GENERATED_MEDIA.hero.avifSrcSet} sizes="100vw" />
          <source type="image/webp" srcSet={GENERATED_MEDIA.hero.webpSrcSet} sizes="100vw" />
          <img src={GENERATED_MEDIA.hero.fallbackSrc} alt="" fetchPriority="high" />
        </picture>
        <motion.div
          className="hero-flow"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1.8, delay: .5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-kicker"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : .8 }}
        >
          <span>01</span>
          <span>未来数字艺术展馆</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 38 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1, delay: .12, ease: [0.22, 1, 0.36, 1] }}
        >
          让展览从被观看<br />
          <span>走向可对话</span>
        </motion.h1>

        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : .9, delay: .3 }}
        >
          <p>从展馆空间建设、数字内容创作，到 AI 数字人、触控交互和设备联动，构建可体验、可更新、可运营的智能展厅。</p>
          <div className="hero-actions">
            <a className="button button--light" href="#space">探索解决方案 <ArrowDown /></a>
            <a
              className="button button--line"
              href={experienceHref}
              target={HAS_DIGITAL_HUMAN_DEMO ? '_blank' : undefined}
              rel={HAS_DIGITAL_HUMAN_DEMO ? 'noopener noreferrer' : undefined}
            >
              在线体验数字人 <ArrowUpRight />
            </a>
          </div>
        </motion.div>
      </div>

      <a href="#space" className="hero-scroll" aria-label="向下浏览">
        <span>SCROLL TO ENTER</span><ArrowDown />
      </a>
    </section>
  );
}
