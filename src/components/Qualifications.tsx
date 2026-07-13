import { QUALIFICATIONS } from '../data/qualifications';
import { SectionHeading } from './ui/SectionHeading';

export default function Qualifications() {
  return (
    <section className="qualification-wall dark-section">
      <div className="section-wrap">
        <SectionHeading
          number="09"
          eyebrow="PROFESSIONAL FOUNDATION"
          title="创意背后，是完整的落地能力"
          description="首页只呈现能力类别；具体证书将在第三阶段完成高清提取与有效性核验。"
        />
        <div className="qualification-list">
          {QUALIFICATIONS.map((item) => (
            <div key={item.id} className="qualification-row">
              <span>{item.id}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <small>DOCUMENTS TO BE VERIFIED</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
