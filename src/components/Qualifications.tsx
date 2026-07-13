import { QUALIFICATION_MEDIA } from '../config/media';
import { QUALIFICATIONS } from '../data/qualifications';
import { SectionHeading } from './ui/SectionHeading';

export default function Qualifications() {
  return (
    <section className="qualification-wall dark-section">
      <div className="section-wrap">
        <SectionHeading
          number="09"
          eyebrow="PROFESSIONAL FOUNDATION"
          title="创意背后，是可核验的落地能力"
          description="资质名称与证书影像均来自公司画册第 4 页；证书仅展示标题区域，不公开编号，也不对当前有效状态作结论。"
        />

        <div className="qualification-certificates">
          {QUALIFICATION_MEDIA.map((certificate) => (
            <figure key={certificate.src}>
              <img src={certificate.src} alt={certificate.alt} loading="lazy" decoding="async" />
              <figcaption>{certificate.title}</figcaption>
            </figure>
          ))}
        </div>

        <div className="qualification-list">
          {QUALIFICATIONS.map((item) => (
            <div key={item.id} className="qualification-row">
              <span>{item.id}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <small>COMPANY PROFILE · P.4</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
