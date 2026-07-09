import collectionsData from '@/data/collections.json';
import type { Collection } from '@/types';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';
import { CollectionCard } from '@/components/cards/CollectionCard';

const collections = collectionsData as Collection[];

export function CollectionsList() {
  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar />

      <main className="mx-auto max-w-(--container-content) px-6 pt-[calc(var(--navbar-height-mobile)+32px)] pb-24 md:px-10 md:pt-[calc(var(--navbar-height)+48px)]">
        <h1 className="font-display text-3xl text-[var(--color-text-main)] md:text-4xl">
          Coleções
        </h1>
        <p className="mt-2 max-w-lg text-[15px] text-[var(--color-text-muted)]">
          Roteiros temáticos, pensados para inspirar sua próxima viagem.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} className="w-full" />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
