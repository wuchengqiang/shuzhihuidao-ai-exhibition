import { motion } from 'motion/react';
import { CASES } from '../data/cases';
import { SectionHeading } from './ui/SectionHeading';
import { AppLink } from './ui/AppLink';

export default function Cases() {
  return (
    <section id="cases" className="case-exhibition light-section">
      <div className="section-wrap">
        <SectionHeading
          number="04"
          eyebrow="SELECTED WORKS"
          title="真实项目，成为空间叙事的证据"
          description="以下项目名称、说明与设计效果图均来自数字慧道公司画册，并保留 PDF 文件页码以供追溯。"
          theme="light"
        />

        <div className="case-list">
          {CASES.map((item, index) => {
            const [main, ...details] = item.media;

            return (
              <motion.article
                key={item.id}
                className={`case-story ${index % 2 ? 'case-story--reverse' : ''}`}
                initial={{ opacity: 0, y: 44 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .15 }}
                transition={{ duration: .85 }}
              >
                <div className="case-story__media">
                  <figure className="case-story__main">
                    <img
                      src={main.src}
                      srcSet={main.srcSet}
                      sizes="(max-width: 860px) 100vw, 64vw"
                      alt={main.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>设计效果图 · COMPANY PROFILE P.{item.source.filePage}</figcaption>
                  </figure>
                  <div className="case-story__details">
                    {details.map((media) => (
                      <figure key={media.src}>
                        <img src={media.src} alt={media.alt} loading="lazy" decoding="async" />
                      </figure>
                    ))}
                  </div>
                </div>
                <div className="case-story__copy">
                  <span className="case-story__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="micro-label">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="case-story__source-note">
                    来源：{item.source.document} · 文件第 {item.source.filePage} 页
                  </span>
                  <AppLink className="case-story__link" href={`/cases/${item.slug}`}>查看项目详情 →</AppLink>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
