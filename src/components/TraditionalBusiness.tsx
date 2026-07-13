import { motion } from 'motion/react';
import { TRADITIONAL_BUSINESS } from '../data/business';
import { SectionHeading } from './ui/SectionHeading';

export default function TraditionalBusiness() {
  return (
    <section id="traditional-business" className="business-gallery dark-section">
      <div className="section-wrap">
        <SectionHeading
          number="03"
          eyebrow="SPATIAL PRACTICE"
          title="先把真实空间做好"
          description="展陈策划、空间设计、内容建设与施工实施，是所有智能体验能够成立的基础。"
        />

        <div className="business-composition">
          {TRADITIONAL_BUSINESS.map((item, index) => (
            <motion.article
              key={item.id}
              className={`business-piece business-piece--${index + 1}`}
              initial={{ opacity: 0, clipPath: 'inset(12% 0 0 0)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true, amount: .25 }}
              transition={{ duration: .9, delay: index * .08 }}
            >
              <figure className="business-piece__visual">
                <img
                  src={item.media.src}
                  srcSet={item.media.srcSet}
                  sizes="(max-width: 860px) 100vw, 58vw"
                  alt={item.media.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>设计效果图 · 公司画册 P.{item.media.sourcePage}</figcaption>
              </figure>
              <div className="business-piece__caption">
                <span>{item.id}</span>
                <div>
                  <small>{item.eyebrow}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="asset-note">本章节影像均提取自公司画册，按原资料属性标注为设计效果图</p>
      </div>
    </section>
  );
}
