import experiencesData from '@/data/experiences.json';
import type { Experience } from '@/types';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ExperienceCard } from '@/components/cards/ExperienceCard';

const experiences = experiencesData as Experience[];
const special = experiences.filter((e) => e.special).slice(0, 3);

export function SpecialRecommendations() {
  if (special.length === 0) return null;

  return (
    <section className="py-10 md:py-14">
      <SectionHeader
        title="Recomendações Especiais"
        subtitle="Parceiros selecionados pelo Guia"
        exploreHref="/parcerias"
        exploreLabel="Quer aparecer aqui?"
      />
      <div className="grid grid-cols-1 gap-6 px-6 sm:grid-cols-3 md:px-10">
        {special.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            className="w-full"
          />
        ))}
      </div>
    </section>
  );
}
