import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  theme?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({ number, eyebrow, title, description, theme = 'dark', className }: SectionHeadingProps) {
  return (
    <header className={cn('exhibit-heading', `exhibit-heading--${theme}`, className)}>
      <div className="exhibit-heading__meta">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <div className="exhibit-heading__body">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </header>
  );
}
