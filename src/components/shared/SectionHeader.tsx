import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  exploreHref?: string;
  exploreLabel?: string;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  exploreHref,
  exploreLabel = 'Explorar',
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-6 flex items-end justify-between px-6 md:px-10', className)}>
      <div>
        <h2 className="font-display text-2xl text-[var(--color-text-main)] md:text-[28px]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">{subtitle}</p>
        )}
      </div>

      {exploreHref && (
        <Link
          to={exploreHref}
          className="shrink-0 whitespace-nowrap text-[14px] font-medium text-primary transition-opacity duration-200 hover:opacity-80"
        >
          {exploreLabel} →
        </Link>
      )}
    </div>
  );
}
