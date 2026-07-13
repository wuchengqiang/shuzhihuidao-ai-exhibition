import { BRAND } from '../config/brand';
import { NAVIGATION } from '../data/navigation';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap site-footer__grid">
        <div>
          <strong>{BRAND.displayName}</strong>
          <span>{BRAND.positioning}</span>
        </div>
        <nav aria-label="页脚导航">
          {NAVIGATION.slice(1).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="site-footer__legal">
          <span>{BRAND.copyright}</span>
          <span>{BRAND.icp}</span>
        </div>
      </div>
    </footer>
  );
}
