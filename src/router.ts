import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'spaces' }
  | { name: 'smart' }
  | { name: 'digitalHuman' }
  | { name: 'cases' }
  | { name: 'caseDetail'; slug: string }
  | { name: 'about' }
  | { name: 'notFound' };

export function getRoute(pathname = window.location.pathname): Route {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { name: 'home' };
  if (path === '/spaces') return { name: 'spaces' };
  if (path === '/smart-exhibition') return { name: 'smart' };
  if (path === '/digital-human') return { name: 'digitalHuman' };
  if (path === '/cases') return { name: 'cases' };
  if (path === '/about') return { name: 'about' };
  const match = path.match(/^\/cases\/([^/]+)$/);
  return match ? { name: 'caseDetail', slug: match[1] } : { name: 'notFound' };
}

export function navigate(to: string) {
  if (to.startsWith('#')) {
    window.location.hash = to;
    return;
  }
  window.history.pushState({}, '', to);
  window.dispatchEvent(new Event('app:navigate'));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

export function useRoute() {
  const [route, setRoute] = useState(() => getRoute());
  useEffect(() => {
    const sync = () => setRoute(getRoute());
    window.addEventListener('popstate', sync);
    window.addEventListener('app:navigate', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('app:navigate', sync);
    };
  }, []);
  return route;
}
