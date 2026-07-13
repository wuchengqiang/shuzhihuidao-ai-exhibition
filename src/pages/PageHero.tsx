import type { ReactNode } from 'react';
import { AppLink } from '../components/ui/AppLink';

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return <section className="page-hero dark-section"><div className="section-wrap">
    <span className="micro-label">{eyebrow}</span><h1>{title}</h1><p>{description}</p>
    {children && <div className="page-hero__actions">{children}</div>}
  </div></section>;
}

export function BackToHome() { return <AppLink className="text-link" href="/">返回首页</AppLink>; }
