import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
  align?: 'start' | 'center';
  Icon?: LucideIcon;
  className?: string;
};

/**
 * Plain section heading like the live site: a weight-600 heading, an optional
 * muted subtitle, and an optional "تسوّق الآن" text link on the opposite side.
 * `eyebrow` / `Icon` are accepted for caller compatibility but not rendered.
 */
export default function SectionHeader({
  title,
  subtitle,
  href,
  hrefLabel = 'تسوّق الآن',
  align = 'start',
  className = '',
}: Props) {
  if (align === 'center') {
    return (
      <div className={`mb-8 text-center ${className}`}>
        <h2 className="font-display text-xl font-semibold leading-tight tracking-tight text-ink sm:text-2xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-2 max-w-xl text-sm text-ink-mute">{subtitle}</p>
        )}
        {href && (
          <Link
            href={href}
            className="mt-3 inline-block cursor-pointer text-sm font-medium text-ink underline-offset-4 transition-colors duration-200 hover:text-brand hover:underline"
          >
            {hrefLabel}
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className={`mb-6 ${className}`}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-xl font-semibold leading-tight tracking-tight text-ink sm:text-2xl">
          {title}
        </h2>
        {href && (
          <Link
            href={href}
            className="shrink-0 cursor-pointer text-sm font-medium text-ink underline-offset-4 transition-colors duration-200 hover:text-brand hover:underline"
          >
            {hrefLabel}
          </Link>
        )}
      </div>
      {subtitle && <p className="mt-1.5 text-sm text-ink-mute">{subtitle}</p>}
    </div>
  );
}
