import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { navigate } from '../../router';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function AppLink({ href, onClick, ...props }: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (href.startsWith('/') || href.startsWith('#')) {
      event.preventDefault();
      navigate(href);
    }
  };
  return <a href={href} onClick={handleClick} {...props} />;
}
