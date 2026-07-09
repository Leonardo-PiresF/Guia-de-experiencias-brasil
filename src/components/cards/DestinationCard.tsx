import { Link } from 'react-router-dom';
import type { Destination } from '@/types';
import { cn } from '@/utils/cn';

interface DestinationCardProps {
  destination: Destination;
  className?: string;
}

export function DestinationCard({ destination, className }: DestinationCardProps) {
  return (
    <Link
      to={`/destinos/${destination.slug}`}
      className={cn(
        'group block overflow-hidden rounded-card transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1',
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-[var(--color-editorial)] shadow-card transition-shadow duration-300 group-hover:shadow-card-hover">
        <img
          src={destination.coverImage}
          alt={destination.city}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="font-display text-lg text-white">{destination.city}</h3>
          <p className="text-[12px] text-white/80">
            {destination.experienceCount} experiências
          </p>
        </div>
      </div>
    </Link>
  );
}
