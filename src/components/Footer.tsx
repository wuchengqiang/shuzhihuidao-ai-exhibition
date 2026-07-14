import { BRAND } from '../config/brand';
import { NAVIGATION } from '../data/navigation';
import { AppLink } from './ui/AppLink';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap site-footer__grid">
        <div>
          <strong>{BRAND.websiteName}</strong>
          <span>{BRAND.positioning}</span>
        </div>
        <nav aria-label="页脚导航">
          {NAVIGATION.slice(1).map((item) => <AppLink key={item.href} href={item.href}>{item.label}</AppLink>)}
        </nav>
        <div className="site-footer__legal">
          <a href={`tel:${BRAND.phone}`}>{BRAND.phone}</a>
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          <span>{BRAND.address}</span>
          <span>{BRAND.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
