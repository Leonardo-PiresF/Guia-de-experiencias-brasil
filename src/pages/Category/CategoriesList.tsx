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
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';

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

export function CategoriesList() {
  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar />

      <main className="mx-auto max-w-(--container-content) px-6 pt-[calc(var(--navbar-height-mobile)+32px)] pb-24 md:px-10 md:pt-[calc(var(--navbar-height)+48px)]">
        <h1 className="font-display text-3xl text-[var(--color-text-main)] md:text-4xl">
          Categorias
        </h1>
        <p className="mt-2 max-w-lg text-[15px] text-[var(--color-text-muted)]">
          Navegue pelo Guia a partir do que você está buscando agora.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
          {categories.map((category) => {
            const Icon = ICON_MAP[category.icon] ?? Compass;
            return (
              <Link
                key={category.id}
                to={`/categorias/${category.slug}`}
                className="group flex flex-col items-center gap-3 rounded-card bg-white px-4 py-8 text-center shadow-card transition-shadow duration-200 hover:shadow-card-hover"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-bg-page)] text-primary transition-transform duration-200 group-hover:scale-105">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-[15px] font-semibold text-[var(--color-text-main)]">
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
      </main>

      <Footer />
    </div>
  );
}
