import { ABOUT } from '../data/about';
import { BRAND } from '../config/brand';
import logo from '../../materials/brand/数字慧道公司logo.png';

export default function About() {
  return (
    <section id="about" className="about-hall light-section">
      <div className="section-wrap about-layout">
        <div className="about-brand">
          <span className="micro-label">10 / ABOUT DIGITAL HUIDAO</span>
          <img src={logo} alt="数字慧道公司标志" />
          <span>{BRAND.companyName}</span>
        </div>
        <div className="about-copy">
          <h2>{ABOUT.lead}</h2>
          {ABOUT.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <small className="about-source">资料来源：{ABOUT.source.document} · 文件第 {ABOUT.source.filePage} 页</small>
          <div className="about-axiom">
            <span>SPACE</span><i />
            <span>CONTENT</span><i />
            <span>AI</span><i />
            <span>DIALOGUE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
