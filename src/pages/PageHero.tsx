import type { ReactNode } from 'react';
import { GENERATED_MEDIA } from '../config/media';
import { AppLink } from '../components/ui/AppLink';

type Visual = keyof typeof GENERATED_MEDIA;

export function PageHero({ eyebrow, title, description, children, visual = 'hero' }: { eyebrow: string; title: ReactNode; description: string; children?: ReactNode; visual?: Visual }) {
  const media = GENERATED_MEDIA[visual];
  return <section className={`page-hero page-hero--${visual} dark-section`}><picture className="page-hero__visual" aria-hidden="true">
    <source type="image/avif" srcSet={media.avifSrcSet} sizes="100vw" /><source type="image/webp" srcSet={media.webpSrcSet} sizes="100vw" /><img src={media.fallbackSrc} alt="" />
  </picture><div className="section-wrap">
    <span className="micro-label">{eyebrow}</span><h1>{title}</h1><p>{description}</p>
    {children && <div className="page-hero__actions">{children}</div>}
  </div></section>;
}

export function BackToHome() { return <AppLink className="text-link" href="/">返回首页</AppLink>; }
