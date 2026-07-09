import experiencesData from '@/data/experiences.json';
import type { Experience } from '@/types';
import { useVisitedExperiences } from '@/hooks/useVisitedExperiences';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Carousel } from '@/components/shared/Carousel';
import { ExperienceCard } from '@/components/cards/ExperienceCard';

const experiences = experiencesData as Experience[];

export function ContinueExploring() {
  const { lastCity, visitedIds, visitedCount } = useVisitedExperiences();

  // Não renderiza nada se ainda não houver histórico de navegação
  if (!lastCity || visitedIds.length === 0) return null;

  const suggestions = experiences.filter(
    (e) => e.city === lastCity && !visitedIds.includes(e.id)
  );

  if (suggestions.length === 0) return null;

  return (
    <section className="py-10 md:py-14">
      <SectionHeader
        title={`Continue planejando sua viagem para ${lastCity}`}
        subtitle={`Você já explorou ${visitedCount} ${
          visitedCount === 1 ? 'experiência' : 'experiências'
        }`}
      />
      <Carousel>
        {suggestions.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </Carousel>
    </section>
  );
}
