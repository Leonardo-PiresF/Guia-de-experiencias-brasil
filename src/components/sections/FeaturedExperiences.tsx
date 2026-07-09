import experiencesData from '@/data/experiences.json';
import type { Experience } from '@/types';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Carousel } from '@/components/shared/Carousel';
import { ExperienceCard } from '@/components/cards/ExperienceCard';

const experiences = experiencesData as Experience[];
const featured = experiences.filter((e) => e.featured);

export function FeaturedExperiences() {
  if (featured.length === 0) return null;

  return (
    <section className="py-10 md:py-14">
      <SectionHeader
        title="Experiências em Destaque"
        subtitle="As melhores avaliações do Guia, selecionadas a dedo"
        exploreHref="/busca?q="
      />
      <Carousel>
        {featured.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </Carousel>
    </section>
  );
}
