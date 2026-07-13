import { motion } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';

const STEPS = [
  ['01', '观众提出问题', '语音或触控发起需求'],
  ['02', '数字人理解回答', '调用展项知识与讲解内容'],
  ['03', '大屏切换内容', '相关影像与数据同步呈现'],
  ['04', '设备协同联动', '触摸屏、中控与现场设备响应'],
  ['05', '内容持续更新', '让展厅保持可运营状态'],
];

export default function SmartLinkage() {
  return (
    <section className="linkage-map light-section">
      <div className="section-wrap">
        <SectionHeading
          number="07"
          eyebrow="CONNECTED EXHIBITION"
          title="一次提问，唤醒整个展厅"
          description="数字人不是孤立的屏幕角色，而是内容、终端与空间设备之间的智能入口。"
          theme="light"
        />

        <div className="linkage-canvas">
          <svg viewBox="0 0 1200 420" aria-hidden="true">
            <path className="linkage-path" d="M45 280 C190 30 360 55 455 205 S730 390 840 190 S1050 65 1160 170" />
            <motion.path
              className="linkage-path linkage-path--active"
              d="M45 280 C190 30 360 55 455 205 S730 390 840 190 S1050 65 1160 170"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: .4 }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            />
          </svg>
          {STEPS.map(([id, title, description], index) => (
            <motion.div
              key={id}
              className={`linkage-node linkage-node--${index + 1}`}
              initial={{ opacity: 0, scale: .9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: .12 * index }}
            >
              <span>{id}</span><strong>{title}</strong><small>{description}</small>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
