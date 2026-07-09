import { Link } from 'react-router-dom';
import type { Experience } from '@/types';
import { Badge, getDisplayBadge } from '@/components/ui/Badge';
import { recordVisit } from '@/utils/visitedStorage';
import { CATEGORY_LABEL } from '@/utils/categoryLabels';
import { cn } from '@/utils/cn';

interface ExperienceCardProps {
  experience: Experience;
  className?: string;
}

export function ExperienceCard({ experience, className }: ExperienceCardProps) {
  const displayBadge = getDisplayBadge(experience.badges);
  const showScore = experience.score.overall >= 8.0;

  return (
    <Link
      to={`/experiencias/${experience.slug}`}
      onClick={() => recordVisit(experience)}
      className={cn('group block w-[240px] shrink-0', className)}
    >
      {/* Imagem — proporção 3:4 */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-card bg-[var(--color-editorial)]">
        <img
          src={experience.images[0]}
          alt={experience.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.03]"
        />

        {displayBadge && (
          <Badge id={displayBadge} className="absolute left-3 top-3" />
        )}

        {showScore && (
          <span className="absolute bottom-3 left-3 rounded-button bg-primary px-2.5 py-1 text-[13px] font-bold leading-none text-white">
            {experience.score.overall.toFixed(1)}
          </span>
        )}
      </div>

      {/* Texto */}
      <div className="mt-3">
        <p className="text-[12px] text-[var(--color-text-muted)]">
          {experience.city} · {CATEGORY_LABEL[experience.category] ?? experience.category}
        </p>
        <h3 className="mt-0.5 truncate font-body text-[16px] font-semibold text-[var(--color-text-main)]">
          {experience.title}
        </h3>
        <p className="mt-0.5 line-clamp-2 text-[13px] text-[var(--color-text-muted)]">
          {experience.shortDescription}
        </p>
      </div>
    </Link>
  );
}
