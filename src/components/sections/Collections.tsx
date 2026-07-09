import collectionsData from '@/data/collections.json';
import type { Collection } from '@/types';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Carousel } from '@/components/shared/Carousel';
import { CollectionCard } from '@/components/cards/CollectionCard';

const collections = collectionsData as Collection[];

export function Collections() {
  if (collections.length === 0) return null;

  return (
    <section className="py-10 md:py-14">
      <SectionHeader
        title="Coleções"
        subtitle="Roteiros temáticos para inspirar sua próxima viagem"
        exploreHref="/colecoes"
      />
      <Carousel>
        {collections.map((collection) => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}
      </Carousel>
    </section>
  );
}
