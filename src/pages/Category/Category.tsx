import { useParams, Link } from 'react-router-dom';
import { useMemo, useState } from 'react';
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
import experiencesData from '@/data/experiences.json';
import type { Category as CategoryType, Experience } from '@/types';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';
import { FilterBar, type PriceRangeValue } from '@/components/shared/FilterBar';
import { ExperienceCard } from '@/components/cards/ExperienceCard';
import { sortExperiences, type SortOption } from '@/utils/sortExperiences';

const categories = categoriesData as CategoryType[];
const experiences = experiencesData as Experience[];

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

export function Category() {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((c) => c.slug === slug);

  const [city, setCity] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<PriceRangeValue>([null, null]);
  const [sort, setSort] = useState<SortOption>('recomendados');

  function handleCityChange(value: string | null) {
    setCity(value);
    setPriceRange([null, null]);
  }

  const categoryExperiences = useMemo(
    () => (category ? experiences.filter((e) => e.category === category.slug) : []),
    [category]
  );

  const cityOptions = useMemo(() => {
    const counts = new Map<string, number>();
    categoryExperiences.forEach((e) => counts.set(e.city, (counts.get(e.city) ?? 0) + 1));
    return Array.from(counts.entries()).map(([value, count]) => ({
      value,
      label: value,
      count,
    }));
  }, [categoryExperiences]);

  const cityFiltered = useMemo(
    () => (city ? categoryExperiences.filter((e) => e.city === city) : categoryExperiences),
    [categoryExperiences, city]
  );

  const priceBounds = useMemo(() => {
    const priced = cityFiltered.map((e) => e.info.price).filter((p): p is number => p !== null);
    if (priced.length === 0) return null;
    return { min: Math.min(...priced), max: Math.max(...priced) };
  }, [cityFiltered]);

  const filteredExperiences = useMemo(() => {
    const [min, max] = priceRange;
    let list = cityFiltered;
    if (min !== null || max !== null) {
      list = list.filter((e) => {
        if (e.info.price === null) return true;
        if (min !== null && e.info.price < min) return false;
        if (max !== null && e.info.price > max) return false;
        return true;
      });
    }
    return sortExperiences(list, sort);
  }, [cityFiltered, priceRange, sort]);

  if (!category) {
    return (
      <div className="min-h-screen bg-(--color-bg-page)">
        <Navbar />
        <main className="mx-auto max-w-(--container-content) px-6 pt-[calc(var(--navbar-height)+80px)] pb-24 text-center">
          <h1 className="font-display text-3xl text-[var(--color-text-main)]">
            Categoria não encontrada
          </h1>
          <Link to="/" className="mt-6 inline-block font-medium text-primary">
            ← Voltar para a Home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = ICON_MAP[category.icon] ?? Compass;

  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar />

      <main className="mx-auto max-w-(--container-content) px-6 pt-[calc(var(--navbar-height-mobile)+32px)] pb-24 md:px-10 md:pt-[calc(var(--navbar-height)+48px)]">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-primary shadow-card">
            <Icon size={26} strokeWidth={1.75} />
          </span>
          <div>
            <h1 className="font-display text-3xl text-[var(--color-text-main)] md:text-4xl">
              {category.label}
            </h1>
          </div>
        </div>

        <div className="mt-8">
          <FilterBar
            chipLabel="Cidade"
            chipOptions={cityOptions}
            selectedChip={city}
            onChipChange={handleCityChange}
            totalCount={categoryExperiences.length}
            priceBounds={priceBounds}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            sort={sort}
            onSortChange={setSort}
            resultCount={filteredExperiences.length}
          />
        </div>

        {filteredExperiences.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredExperiences.map((experience) => (
              <ExperienceCard key={experience.id} experience={experience} className="w-full" />
            ))}
          </div>
        ) : (
          <p className="text-[var(--color-text-muted)]">
            Nenhuma experiência encontrada com esses filtros. Tente remover algum filtro.
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}
