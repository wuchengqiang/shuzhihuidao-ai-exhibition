import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { DIGITAL_HUMAN_DEMO_URL, HAS_DIGITAL_HUMAN_DEMO } from '../config/links';
import { DIGITAL_HUMAN_PROFILE_MEDIA, GENERATED_MEDIA } from '../config/media';

const CAPABILITIES = ['连续对话', '展项知识问答', '企业知识库', '语音交互', '大屏内容联动', '中控设备联动', '本地化部署'];

export default function DigitalHuman() {
  const experienceHref = HAS_DIGITAL_HUMAN_DEMO ? DIGITAL_HUMAN_DEMO_URL : '#digital-human';

  return (
    <section id="digital-human" className="digital-human-stage">
      <div className="digital-human-stage__beam" aria-hidden="true" />
      <div className="section-wrap digital-human-layout">
        <motion.div
          className="digital-human-visual"
          initial={{ opacity: 0, clipPath: 'inset(10% 0 0 0)' }}
          whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
          viewport={{ once: true, amount: .25 }}
          transition={{ duration: 1 }}
        >
          <div className="digital-human-screen">
            <picture>
              <source type="image/avif" srcSet={GENERATED_MEDIA.digitalHumanStage.avifSrcSet} sizes="(max-width: 860px) 100vw, 46vw" />
              <source type="image/webp" srcSet={GENERATED_MEDIA.digitalHumanStage.webpSrcSet} sizes="(max-width: 860px) 100vw, 46vw" />
              <img src={GENERATED_MEDIA.digitalHumanStage.fallbackSrc} alt={GENERATED_MEDIA.digitalHumanStage.alt} loading="lazy" decoding="async" />
            </picture>
            <div className="digital-human-screen__line" aria-hidden="true" />
          </div>
          <span className="digital-human-visual__label">CONCEPT VISUAL / SINGLE DIGITAL GUIDE</span>
        </motion.div>

        <div className="digital-human-copy">
          <div className="exhibit-heading__meta">
            <span>06</span><span>AI DIGITAL HUMAN</span>
          </div>
          <h2>展厅里的<br />智能讲解员</h2>
          <p>将数字人形象、企业知识、语音交互与展项设备连接起来，为参观者提供讲解、问答、科普和导览服务。</p>
          <div className="capability-line">
            {CAPABILITIES.map((item) => <span key={item}>{item}</span>)}
          </div>
          <div className="experience-row">
            <a
              className="button button--cyan"
              href={experienceHref}
              target={HAS_DIGITAL_HUMAN_DEMO ? '_blank' : undefined}
              rel={HAS_DIGITAL_HUMAN_DEMO ? 'noopener noreferrer' : undefined}
            >
              {HAS_DIGITAL_HUMAN_DEMO ? '立即体验数字人' : '体验地址待配置'} <ArrowUpRight />
            </a>
            <span className={`deployment-status ${HAS_DIGITAL_HUMAN_DEMO ? 'deployment-status--online' : ''}`}>
              <i />{HAS_DIGITAL_HUMAN_DEMO ? '在线体验已部署' : '等待配置体验地址'}
            </span>
          </div>
        </div>
      </div>
      <div className="section-wrap digital-human-profiles">
        <div className="digital-human-profiles__heading">
          <span className="micro-label">PERSONA REFERENCE</span>
          <p>数字人形象库</p>
        </div>
        <div className="digital-human-profiles__grid">
          {DIGITAL_HUMAN_PROFILE_MEDIA.map((profile) => <figure key={profile.id}>
            <picture>
              <source type="image/avif" srcSet={profile.avifSrcSet} sizes="(max-width: 640px) 100vw, 33vw" />
              <source type="image/webp" srcSet={profile.webpSrcSet} sizes="(max-width: 640px) 100vw, 33vw" />
              <img src={profile.fallbackSrc} alt={profile.alt} loading="lazy" decoding="async" />
            </picture>
            <figcaption><span>PERSONA {profile.id}</span><strong>数字人形象 {profile.id}</strong></figcaption>
          </figure>)}
        </div>
      </div>
    </section>
  );
}
