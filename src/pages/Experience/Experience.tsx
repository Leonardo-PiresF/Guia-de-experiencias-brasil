import { useParams, Link } from 'react-router-dom';
import experiencesData from '@/data/experiences.json';
import type { Experience as ExperienceType } from '@/types';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';
import { ExperienceHeader } from '@/components/sections/ExperienceHeader';
import { RelatedExperiences } from '@/components/sections/RelatedExperiences';
import { Gallery } from '@/components/shared/Gallery';
import { GuideScore } from '@/components/ui/GuideScore';
import { QuickFacts } from '@/components/shared/QuickFacts';
import { VideoPlaceholder } from '@/components/shared/VideoPlaceholder';
import { MapEmbed } from '@/components/shared/MapEmbed';
import { UsefulInfo } from '@/components/shared/UsefulInfo';
import { AddToTripButton } from '@/components/ui/AddToTripButton';

const experiences = experiencesData as ExperienceType[];

export function Experience() {
  const { slug } = useParams<{ slug: string }>();
  const experience = experiences.find((e) => e.slug === slug);

  if (!experience) {
    return (
      <div className="min-h-screen bg-(--color-bg-page)">
        <Navbar />
        <main className="mx-auto max-w-(--container-content) px-6 pt-[calc(var(--navbar-height)+80px)] pb-24 text-center">
          <h1 className="font-display text-3xl text-[var(--color-text-main)]">
            Experiência não encontrada
          </h1>
          <p className="mt-2 text-[var(--color-text-muted)]">
            O link pode estar incorreto ou a experiência ainda não existe no protótipo.
          </p>
          <Link to="/" className="mt-6 inline-block font-medium text-primary">
            ← Voltar para a Home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar />

      <main>
        <ExperienceHeader experience={experience} />
        <Gallery images={experience.images} title={experience.title} />

        <div className="mx-auto max-w-(--container-content) px-6 py-10 md:px-10 md:py-14">
          {/* Resumo */}
          <p className="max-w-[720px] font-display text-xl leading-relaxed text-[var(--color-text-main)] md:text-2xl">
            {experience.shortDescription}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
            {/* Coluna principal */}
            <div className="flex flex-col gap-10">
              <VideoPlaceholder thumbnail={experience.videoPlaceholder} title={experience.title} />

              <div>
                <p className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                  Avaliação completa
                </p>
                <p className="max-w-[720px] text-[15px] leading-relaxed text-[var(--color-text-main)]">
                  {experience.description}
                </p>
              </div>

              <MapEmbed coordinates={experience.info.coordinates} address={experience.info.address} />
              <UsefulInfo experience={experience} />

              <AddToTripButton />
            </div>

            {/* Coluna lateral — Score e Informações rápidas */}
            <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--navbar-height)+24px)] lg:self-start">
              <GuideScore score={experience.score} />
              <QuickFacts experience={experience} />
            </div>
          </div>
        </div>

        <RelatedExperiences relatedIds={experience.relatedIds} />
      </main>

      <Footer />
    </div>
  );
}
