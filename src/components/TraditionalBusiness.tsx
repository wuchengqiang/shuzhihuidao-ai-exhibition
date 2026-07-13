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
              <div className="business-piece__visual" aria-hidden="true">
                <span className="business-piece__horizon" />
                <span className="business-piece__light" />
              </div>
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

        <p className="asset-note">本章节影像将在第三阶段由公司画册真实项目图替换</p>
      </div>
    </section>
  );
}
