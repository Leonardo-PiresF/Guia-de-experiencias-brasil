import experiencesData from '@/data/experiences.json';
import type { Experience } from '@/types';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Carousel } from '@/components/shared/Carousel';
import { ExperienceCard } from '@/components/cards/ExperienceCard';

const experiences = experiencesData as Experience[];

// Proxy para "mais explorados", sem dados reais de tráfego no protótipo,
// usamos localização + ambiente como indicativo de relevância, evitando
// repetir as experiências já usadas em Destaque/Recomendações.
const mostExplored = experiences
  .filter((e) => !e.featured && !e.special)
  .sort((a, b) => b.score.location + b.score.atmosphere - (a.score.location + a.score.atmosphere))
  .slice(0, 12);

export function MostExplored() {
  if (mostExplored.length === 0) return null;

  return (
    <section className="py-10 md:py-14">
      <SectionHeader
        title="Mais Explorados"
        subtitle="As experiências mais visitadas por quem usa o Guia"
        exploreHref="/busca?q="
      />
      <Carousel>
        {mostExplored.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </Carousel>
    </section>
  );
}
