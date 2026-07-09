import experiencesData from '@/data/experiences.json';
import type { Experience } from '@/types';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Carousel } from '@/components/shared/Carousel';
import { ExperienceCard } from '@/components/cards/ExperienceCard';

const experiences = experiencesData as Experience[];
const latest = [...experiences]
  .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
  .slice(0, 12);

export function LatestDiscoveries() {
  if (latest.length === 0) return null;

  return (
    <section className="py-10 md:py-14">
      <SectionHeader
        title="Últimas Descobertas"
        subtitle="O que acabou de entrar no Guia"
        exploreHref="/busca?q="
      />
      <Carousel>
        {latest.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </Carousel>
    </section>
  );
}
