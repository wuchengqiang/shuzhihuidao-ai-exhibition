import { motion } from 'motion/react';
import { GENERATED_MEDIA } from '../config/media';
import { PLATFORM_SYSTEMS } from '../data/platform';
import { SectionHeading } from './ui/SectionHeading';

export default function Platform() {
  return (
    <section id="platform" className="platform-journey dark-section">
      <picture className="platform-journey__concept" aria-hidden="true">
        <source type="image/avif" srcSet={GENERATED_MEDIA.platform.avifSrcSet} sizes="100vw" />
        <source type="image/webp" srcSet={GENERATED_MEDIA.platform.webpSrcSet} sizes="100vw" />
        <img src={GENERATED_MEDIA.platform.fallbackSrc} alt="" loading="lazy" decoding="async" />
      </picture>
      <span className="platform-journey__concept-label" aria-hidden="true">CONCEPT VISUAL / PLATFORM SPACE</span>
      <div className="section-wrap">
        <SectionHeading
          number="05"
          eyebrow="XIŪYUĂN CĀNGQÍNG PLATFORM"
          title="三个系统，构成一座会思考的展厅"
          description="平台通过三大核心系统，形成从内容创作、智能处理到终端部署与设备调度的闭环链路。"
        />

        <div className="platform-path" aria-hidden="true"><span /></div>
        <div className="platform-chapters">
          {PLATFORM_SYSTEMS.map((system) => (
            <motion.article
              key={system.id}
              className="platform-chapter"
              initial={{ opacity: 0, y: 52 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .2 }}
              transition={{ duration: .9 }}
            >
              <div className="platform-chapter__number">{system.id}</div>
              <figure className="platform-chapter__visual">
                <img src={system.media.src} alt={system.media.alt} loading="lazy" decoding="async" />
                <figcaption>平台手册场景图 · P.{system.media.sourcePage}</figcaption>
              </figure>
              <div className="platform-chapter__copy">
                <span className="micro-label">SYSTEM / {system.id}</span>
                <h3>{system.title}</h3>
                <strong>{system.value}</strong>
                <p>{system.summary}</p>
                <ul>{system.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
