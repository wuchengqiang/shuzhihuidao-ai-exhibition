import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';

const SPACE = ['策划定位', '空间设计', '展陈施工', '文化内容', '多媒体布展'];
const DIGITAL = ['智能展示', 'AI 数字人', '内容管理', '触控交互', '设备联动'];

export default function CorePositioning() {
  return (
    <section id="space" className="space-transition light-section">
      <div className="section-wrap">
        <SectionHeading
          number="02"
          eyebrow="FROM SPACE TO INTELLIGENCE"
          title="一座展馆，先被建造，再被唤醒"
          description="空间承载内容，数字系统让内容被感知、被回应，并持续生长。"
          theme="light"
        />

        <div className="space-axis" aria-hidden="true"><span /></div>

        <div className="space-fields">
          <motion.article
            className="space-field space-field--physical"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .3 }}
          >
            <div className="space-field__index">A</div>
            <div>
              <span className="micro-label">PHYSICAL GALLERY</span>
              <h3>空间营造</h3>
              <p>从内容策划到工程落地，建立真实、可信且可长期运营的展陈空间。</p>
              <ol>{SPACE.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol>
            </div>
          </motion.article>

          <motion.article
            className="space-field space-field--digital"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .3 }}
            transition={{ delay: .12 }}
          >
            <div className="space-field__index">B</div>
            <div>
              <span className="micro-label">INTELLIGENT GALLERY</span>
              <h3>数字赋能</h3>
              <p>让内容、数据、屏幕、终端和数字人在同一个系统中协同工作。</p>
              <ol>{DIGITAL.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
