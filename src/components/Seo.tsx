import { useEffect } from 'react';
import { BRAND } from '../config/brand';

export function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    const fullTitle = title === BRAND.websiteName ? title : `${title}｜${BRAND.websiteName}`;
    document.title = fullTitle;
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) { element = document.createElement('meta'); document.head.append(element); }
      element.setAttribute(attribute, selector.includes('property=') ? selector.match(/property="([^"]+)/)?.[1] ?? '' : selector.match(/name="([^"]+)/)?.[1] ?? '');
      element.content = value;
    };
    setMeta('meta[name="description"]', 'name', description);
    setMeta('meta[property="og:title"]', 'property', fullTitle);
    setMeta('meta[property="og:description"]', 'property', description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
    canonical.href = `${window.location.origin}${window.location.pathname}`;
  }, [title, description]);
  return null;
}
