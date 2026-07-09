import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { Experience } from '@/types';
import { Badge, getDisplayBadge } from '@/components/ui/Badge';
import destinationsData from '@/data/destinations.json';
import type { Destination } from '@/types';
import { CATEGORY_LABEL } from '@/utils/categoryLabels';

const destinations = destinationsData as Destination[];

interface ExperienceHeaderProps {
  experience: Experience;
}

export function ExperienceHeader({ experience }: ExperienceHeaderProps) {
  const displayBadge = getDisplayBadge(experience.badges);
  const destination = destinations.find((d) => d.city === experience.city);

  return (
    <div className="mx-auto max-w-(--container-content) px-6 pb-6 pt-[calc(var(--navbar-height-mobile)+24px)] md:px-10 md:pt-[calc(var(--navbar-height)+40px)]">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-[13px] text-[var(--color-text-muted)]">
        <Link to="/" className="hover:text-primary">Início</Link>
        <ChevronRight size={13} />
        <Link
          to={destination ? `/destinos/${destination.slug}` : '/destinos'}
          className="hover:text-primary"
        >
          {experience.city}
        </Link>
        <ChevronRight size={13} />
        <span className="text-[var(--color-text-main)]">{experience.title}</span>
      </nav>

      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-button bg-[var(--color-bg-page)] px-3 py-1 text-[12px] font-medium text-[var(--color-text-main)]">
          {CATEGORY_LABEL[experience.category] ?? experience.category}
        </span>
        {displayBadge && <Badge id={displayBadge} className="bg-[var(--color-bg-page)]" />}
      </div>

      <h1 className="mt-3 font-display text-3xl text-[var(--color-text-main)] md:text-[42px]">
        {experience.title}
      </h1>

      <p className="mt-2 text-[15px] text-[var(--color-text-muted)]">
        {experience.city}, {experience.state}
      </p>
    </div>
  );
}
