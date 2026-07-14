import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAVIGATION } from '../data/navigation';
import { DIGITAL_HUMAN_DEMO_URL, HAS_DIGITAL_HUMAN_DEMO } from '../config/links';
import { AppLink } from './ui/AppLink';
import { useRoute } from '../router';
import logo from '../../materials/brand/数字慧道公司logo.png';

const ACTIVE_NAV_BY_ROUTE = {
  home: '/',
  spaces: '/spaces',
  smart: '/smart-exhibition',
  digitalHuman: '/digital-human',
  cases: '/cases',
  caseDetail: '/cases',
  about: '/about',
  notFound: '',
} as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const route = useRoute();
  const activeHref = ACTIVE_NAV_BY_ROUTE[route.name];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const experienceHref = HAS_DIGITAL_HUMAN_DEMO ? DIGITAL_HUMAN_DEMO_URL : '#digital-human';

  return (
    <header className={`museum-nav ${scrolled ? 'museum-nav--solid' : ''}`}>
      <AppLink href="/" className="brand-lockup" aria-label="数字慧道展览展示有限公司官网首页">
        <img src={logo} alt="数字慧道展览展示有限公司官网" />
      </AppLink>

      <nav className="desktop-nav" aria-label="主导航">
        {NAVIGATION.map((item) => (
          <AppLink key={item.href} href={item.href} className={item.href === activeHref ? 'is-active' : undefined} aria-current={item.href === activeHref ? 'page' : undefined}>{item.label}</AppLink>
        ))}
      </nav>

      <a
        href={experienceHref}
        target={HAS_DIGITAL_HUMAN_DEMO ? '_blank' : undefined}
        rel={HAS_DIGITAL_HUMAN_DEMO ? 'noopener noreferrer' : undefined}
        className="nav-experience"
      >
        在线体验
        <ArrowUpRight aria-hidden="true" />
      </a>

      <button
        className="mobile-menu-button"
        type="button"
        aria-label={open ? '关闭导航' : '打开导航'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X /> : <Menu />}
      </button>

      <div className={`mobile-nav ${open ? 'mobile-nav--open' : ''}`} aria-hidden={!open}>
        <span className="micro-label">EXHIBITION DIRECTORY</span>
        {NAVIGATION.map((item, index) => (
          <AppLink key={item.href} href={item.href} onClick={() => setOpen(false)}>
            <span>{String(index + 1).padStart(2, '0')}</span>{item.label}
          </AppLink>
        ))}
        <a href={experienceHref} onClick={() => setOpen(false)} className="mobile-nav-cta">
          在线体验数字人 <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
