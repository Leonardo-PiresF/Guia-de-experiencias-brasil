import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Waves,
  Compass,
  BedDouble,
  Coffee,
  Landmark,
  Mountain,
  Trees,
  type LucideIcon,
} from 'lucide-react';
import categoriesData from '@/data/categories.json';
import type { Category } from '@/types';
import { SectionHeader } from '@/components/shared/SectionHeader';

const categories = categoriesData as Category[];

const ICON_MAP: Record<string, LucideIcon> = {
  UtensilsCrossed,
  Waves,
  Compass,
  BedDouble,
  Coffee,
  Landmark,
  Mountain,
  Trees,
};

export function Categories() {
  return (
    <section className="py-10 md:py-14">
      <SectionHeader title="Categorias" subtitle="Navegue pelo que você busca agora" />
      <div className="grid grid-cols-2 gap-3 px-6 sm:grid-cols-4 md:gap-4 md:px-10 lg:grid-cols-8">
        {categories.map((category) => {
          const Icon = ICON_MAP[category.icon] ?? Compass;
          return (
            <Link
              key={category.id}
              to={`/categorias/${category.slug}`}
              className="group flex flex-col items-center gap-3 rounded-card bg-white px-4 py-6 text-center shadow-card transition-shadow duration-200 hover:shadow-card-hover"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-bg-page)] text-primary transition-transform duration-200 group-hover:scale-105">
                <Icon size={22} strokeWidth={1.75} />
              </span>
              <span>
                <span className="block text-[14px] font-semibold text-[var(--color-text-main)]">
                  {category.label}
                </span>
                <span className="block text-[12px] text-[var(--color-text-muted)]">
                  {category.experienceCount} experiências
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
