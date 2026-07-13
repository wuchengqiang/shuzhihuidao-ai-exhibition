import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CASES } from '../data/cases';
import { SectionHeading } from './ui/SectionHeading';

export default function Cases() {
  return (
    <section id="cases" className="case-exhibition light-section">
      <div className="section-wrap">
        <SectionHeading
          number="04"
          eyebrow="SELECTED WORKS"
          title="被真实建造的空间"
          description="以项目为章节，而不是把案例压缩成一排缩略卡片。第三阶段将从画册中提取完整主图与细节图。"
          theme="light"
        />

        <div className="case-list">
          {CASES.map((item, index) => (
            <motion.article
              key={item.id}
              className={`case-story ${index % 2 ? 'case-story--reverse' : ''}`}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .2 }}
              transition={{ duration: .85 }}
            >
              <div className={`case-story__media case-story__media--${item.tone}`}>
                <span className="case-story__frame" aria-hidden="true" />
                <span className="case-story__source">SOURCE / COMPANY PROFILE · P.{item.page}</span>
              </div>
              <div className="case-story__copy">
                <span className="case-story__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="micro-label">{item.category}</span>
                <h3>{item.title}</h3>
                <p>真实项目资料已完成页码核验；项目图和说明将在下一阶段从 PDF 独立提取并建立来源记录。</p>
                <span className="case-story__link">案例资料整理中 <ArrowUpRight /></span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
