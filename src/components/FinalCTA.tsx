import { ArrowUpRight } from 'lucide-react';
import { DIGITAL_HUMAN_DEMO_URL, HAS_DIGITAL_HUMAN_DEMO } from '../config/links';
import { AppLink } from './ui/AppLink';

export default function FinalCTA() {
  const experienceHref = HAS_DIGITAL_HUMAN_DEMO ? DIGITAL_HUMAN_DEMO_URL : '#digital-human';
  return (
    <section className="final-invitation">
      <div className="final-invitation__line" aria-hidden="true" />
      <div className="section-wrap">
        <span className="micro-label">11 / START A NEW EXHIBITION</span>
        <h2>为你的展馆，构建下一代<br />智能展示体验</h2>
        <div className="final-actions">
          <a href="mailto:" className="button button--light">预约方案沟通 <ArrowUpRight /></a>
          <a
            href={experienceHref}
            target={HAS_DIGITAL_HUMAN_DEMO ? '_blank' : undefined}
            rel={HAS_DIGITAL_HUMAN_DEMO ? 'noopener noreferrer' : undefined}
            className="button button--line"
          >在线体验数字人 <ArrowUpRight /></a>
          <AppLink href="/cases" className="text-link">查看项目案例 <ArrowUpRight /></AppLink>
        </div>
      </div>
    </section>
  );
}
