import { SectionHeading } from './ui/SectionHeading';

const PROCESS = ['需求分析', '策划定位', '空间设计', '内容创作', '数字系统开发', '设备联调', '现场实施', '运维更新'];

export default function ServiceProcess() {
  return (
    <section className="delivery-route light-section">
      <div className="section-wrap">
        <SectionHeading
          number="08"
          eyebrow="INTEGRATED DELIVERY"
          title="从一张策划图，到一座持续运行的展馆"
          description="一体化团队减少空间、内容、软件与设备之间的断点。"
          theme="light"
        />
        <ol className="route-list">
          {PROCESS.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item}</strong>
              <i aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
