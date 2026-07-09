import { useParams, Link } from 'react-router-dom';
import { useMemo, useState } from 'react';
import destinationsData from '@/data/destinations.json';
import experiencesData from '@/data/experiences.json';
import collectionsData from '@/data/collections.json';
import type { Destination as DestinationType, Experience, Collection } from '@/types';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Carousel } from '@/components/shared/Carousel';
import { FilterBar, type PriceRangeValue } from '@/components/shared/FilterBar';
import { ExperienceCard } from '@/components/cards/ExperienceCard';
import { CollectionCard } from '@/components/cards/CollectionCard';
import { CATEGORY_LABEL } from '@/utils/categoryLabels';
import { sortExperiences, type SortOption } from '@/utils/sortExperiences';

const destinations = destinationsData as DestinationType[];
const experiences = experiencesData as Experience[];
const collections = collectionsData as Collection[];

export function Destination() {
  const { slug } = useParams<{ slug: string }>();
  const destination = destinations.find((d) => d.slug === slug);

  const [category, setCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<PriceRangeValue>([null, null]);
  const [sort, setSort] = useState<SortOption>('recomendados');

  function handleCategoryChange(value: string | null) {
    setCategory(value);
    setPriceRange([null, null]); // os limites de preço mudam por categoria, evita faixa "presa"
  }

  const cityExperiences = useMemo(
    () => (destination ? experiences.filter((e) => e.city === destination.city) : []),
    [destination]
  );

  const categoryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    cityExperiences.forEach((e) => counts.set(e.category, (counts.get(e.category) ?? 0) + 1));
    return Array.from(counts.entries()).map(([value, count]) => ({
      value,
      label: CATEGORY_LABEL[value] ?? value,
      count,
    }));
  }, [cityExperiences]);

  const categoryFiltered = useMemo(
    () => (category ? cityExperiences.filter((e) => e.category === category) : cityExperiences),
    [cityExperiences, category]
  );

  const priceBounds = useMemo(() => {
    const priced = categoryFiltered.map((e) => e.info.price).filter((p): p is number => p !== null);
    if (priced.length === 0) return null;
    return { min: Math.min(...priced), max: Math.max(...priced) };
  }, [categoryFiltered]);

  const filteredExperiences = useMemo(() => {
    const [min, max] = priceRange;
    let list = categoryFiltered;
    if (min !== null || max !== null) {
      list = list.filter((e) => {
        if (e.info.price === null) return true; // gratuitas nunca são excluídas pelo filtro de preço
        if (min !== null && e.info.price < min) return false;
        if (max !== null && e.info.price > max) return false;
        return true;
      });
    }
    return sortExperiences(list, sort);
  }, [categoryFiltered, priceRange, sort]);

  if (!destination) {
    return (
      <div className="min-h-screen bg-(--color-bg-page)">
        <Navbar />
        <main className="mx-auto max-w-(--container-content) px-6 pt-[calc(var(--navbar-height)+80px)] pb-24 text-center">
          <h1 className="font-display text-3xl text-[var(--color-text-main)]">
            Destino não encontrado
          </h1>
          <Link to="/" className="mt-6 inline-block font-medium text-primary">
            ← Voltar para a Home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const cityCollections = collections.filter((c) => c.city === destination.city);

  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar transparentAtTop />

      <main>
        <section
          className="relative flex h-[50vh] min-h-[320px] items-end bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 100%), url(${destination.coverImage})`,
          }}
        >
          <div className="mx-auto w-full max-w-(--container-content) px-6 pb-10 md:px-10">
            <p className="mb-2 text-[13px] font-medium uppercase tracking-wide text-white/80">
              {destination.state}
            </p>
            <h1 className="font-display text-4xl text-white md:text-6xl">{destination.city}</h1>
            <p className="mt-3 max-w-xl text-[15px] text-white/90">{destination.highlight}</p>
          </div>
        </section>

        <div className="py-10 md:py-14">
          <SectionHeader title={`Experiências em ${destination.city}`} />

          <div className="px-6 md:px-10">
            <FilterBar
              chipLabel="Categoria"
              chipOptions={categoryOptions}
              selectedChip={category}
              onChipChange={handleCategoryChange}
              totalCount={cityExperiences.length}
              priceBounds={priceBounds}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              sort={sort}
              onSortChange={setSort}
              resultCount={filteredExperiences.length}
            />
          </div>

          {filteredExperiences.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-5 gap-y-8 px-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 md:px-10">
              {filteredExperiences.map((experience) => (
                <ExperienceCard key={experience.id} experience={experience} className="w-full" />
              ))}
            </div>
          ) : (
            <p className="px-6 text-[var(--color-text-muted)] md:px-10">
              Nenhuma experiência encontrada com esses filtros. Tente remover algum filtro.
            </p>
          )}
        </div>

        {cityCollections.length > 0 && (
          <div className="pb-10 md:pb-14">
            <SectionHeader
              title={`Coleções em ${destination.city}`}
              subtitle="Roteiros temáticos para essa cidade"
            />
            <Carousel>
              {cityCollections.map((collection) => (
                <CollectionCard key={collection.id} collection={collection} />
              ))}
            </Carousel>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
