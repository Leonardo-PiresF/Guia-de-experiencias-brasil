import destinationsData from '@/data/destinations.json';
import type { Destination } from '@/types';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { DestinationCard } from '@/components/cards/DestinationCard';

const destinations = destinationsData as Destination[];

export function PopularDestinations() {
  if (destinations.length === 0) return null;

  return (
    <section className="py-10 md:py-14">
      <SectionHeader
        title="Destinos Populares"
        subtitle="Para onde os viajantes do Guia estão indo"
        exploreHref="/destinos"
      />
      <div className="grid grid-cols-2 gap-4 px-6 sm:grid-cols-3 md:grid-cols-4 md:gap-6 md:px-10 lg:grid-cols-4">
        {destinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </section>
  );
}
