import experiencesData from '@/data/experiences.json';
import type { Experience } from '@/types';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Carousel } from '@/components/shared/Carousel';
import { ExperienceCard } from '@/components/cards/ExperienceCard';

const experiences = experiencesData as Experience[];

interface RelatedExperiencesProps {
  relatedIds: string[];
}

export function RelatedExperiences({ relatedIds }: RelatedExperiencesProps) {
  const related = relatedIds
    .map((id) => experiences.find((e) => e.id === id))
    .filter((e): e is Experience => Boolean(e));

  if (related.length === 0) return null;

  return (
    <section className="py-10 md:py-14">
      <SectionHeader title="Continue explorando" subtitle="Outras experiências que combinam com essa" />
      <Carousel>
        {related.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </Carousel>
    </section>
  );
}
