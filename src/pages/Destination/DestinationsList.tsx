import destinationsData from '@/data/destinations.json';
import type { Destination } from '@/types';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';
import { DestinationCard } from '@/components/cards/DestinationCard';

const destinations = destinationsData as Destination[];

export function DestinationsList() {
  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar />

      <main className="mx-auto max-w-(--container-content) px-6 pt-[calc(var(--navbar-height-mobile)+32px)] pb-24 md:px-10 md:pt-[calc(var(--navbar-height)+48px)]">
        <h1 className="font-display text-3xl text-[var(--color-text-main)] md:text-4xl">
          Destinos
        </h1>
        <p className="mt-2 max-w-lg text-[15px] text-[var(--color-text-muted)]">
          Cidades selecionadas pelo Guia, com experiências reais avaliadas de perto.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
