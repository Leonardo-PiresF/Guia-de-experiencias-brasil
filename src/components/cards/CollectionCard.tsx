import { Link } from 'react-router-dom';
import type { Collection } from '@/types';
import { cn } from '@/utils/cn';

interface CollectionCardProps {
  collection: Collection;
  className?: string;
}

export function CollectionCard({ collection, className }: CollectionCardProps) {
  const count = collection.experienceIds.length;

  return (
    <Link
      to={`/colecoes/${collection.slug}`}
      className={cn('group block w-[320px] shrink-0', className)}
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-card bg-[var(--color-editorial)]">
        <img
          src={collection.coverImage}
          alt={collection.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.02]"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="font-display text-xl text-white">{collection.title}</h3>
          <p className="mt-0.5 text-[13px] text-white/80">
            {count} {count === 1 ? 'experiência' : 'experiências'}
            {collection.city ? ` · ${collection.city}` : ''}
          </p>
        </div>
      </div>
    </Link>
  );
}
