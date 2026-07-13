import { motion } from 'motion/react';
import { PLATFORM_SYSTEMS } from '../data/platform';
import { SectionHeading } from './ui/SectionHeading';

export default function Platform() {
  return (
    <section id="platform" className="platform-journey dark-section">
      <div className="section-wrap">
        <SectionHeading
          number="05"
          eyebrow="XIŪYUĂN CĀNGQÍNG PLATFORM"
          title="三个系统，构成一座会思考的展厅"
          description="从内容生成与管理，到数字展示，再到现场设备调度，形成可更新、可连接的完整链路。"
        />

        <div className="platform-path" aria-hidden="true"><span /></div>
        <div className="platform-chapters">
          {PLATFORM_SYSTEMS.map((system, index) => (
            <motion.article
              key={system.id}
              className="platform-chapter"
              initial={{ opacity: 0, y: 52 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .25 }}
              transition={{ duration: .9 }}
            >
              <div className="platform-chapter__number">{system.id}</div>
              <div className="platform-chapter__visual" aria-hidden="true">
                <div className={`system-orbit system-orbit--${index + 1}`}>
                  <span /><span /><span /><i />
                </div>
              </div>
              <div className="platform-chapter__copy">
                <span className="micro-label">SYSTEM / {system.id}</span>
                <h3>{system.title}</h3>
                <strong>{system.value}</strong>
                <ul>{system.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
