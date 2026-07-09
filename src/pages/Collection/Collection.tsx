import { useParams, Link } from 'react-router-dom';
import { Wallet, CalendarDays, Sun } from 'lucide-react';
import collectionsData from '@/data/collections.json';
import experiencesData from '@/data/experiences.json';
import type { Collection as CollectionType, Experience } from '@/types';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';
import { ExperienceCard } from '@/components/cards/ExperienceCard';

const collections = collectionsData as CollectionType[];
const experiences = experiencesData as Experience[];

export function Collection() {
  const { slug } = useParams<{ slug: string }>();
  const collection = collections.find((c) => c.slug === slug);

  if (!collection) {
    return (
      <div className="min-h-screen bg-(--color-bg-page)">
        <Navbar />
        <main className="mx-auto max-w-(--container-content) px-6 pt-[calc(var(--navbar-height)+80px)] pb-24 text-center">
          <h1 className="font-display text-3xl text-[var(--color-text-main)]">
            Coleção não encontrada
          </h1>
          <Link to="/" className="mt-6 inline-block font-medium text-primary">
            ← Voltar para a Home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const collectionExperiences = collection.experienceIds
    .map((id) => experiences.find((e) => e.id === id))
    .filter((e): e is Experience => Boolean(e));

  const facts = [
    collection.estimatedBudget && { icon: Wallet, label: collection.estimatedBudget },
    collection.idealDuration && { icon: CalendarDays, label: collection.idealDuration },
    collection.bestSeason && { icon: Sun, label: `Melhor época: ${collection.bestSeason}` },
  ].filter(Boolean) as { icon: typeof Wallet; label: string }[];

  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar transparentAtTop />

      <main>
        <section
          className="relative flex h-[45vh] min-h-[300px] items-end bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 100%), url(${collection.coverImage})`,
          }}
        >
          <div className="mx-auto w-full max-w-(--container-content) px-6 pb-10 md:px-10">
            <h1 className="max-w-2xl font-display text-4xl text-white md:text-5xl">
              {collection.title}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] text-white/90">{collection.description}</p>
          </div>
        </section>

        <div className="mx-auto max-w-(--container-content) px-6 py-10 md:px-10 md:py-14">
          {facts.length > 0 && (
            <div className="mb-10 flex flex-wrap gap-4 rounded-card bg-white px-6 py-5 shadow-card">
              {facts.map((fact, i) => (
                <span key={i} className="flex items-center gap-2 text-[14px] text-[var(--color-text-main)]">
                  <fact.icon size={17} className="text-primary" />
                  {fact.label}
                </span>
              ))}
            </div>
          )}

          <h2 className="mb-6 font-display text-2xl text-[var(--color-text-main)]">
            Experiências desta coleção
          </h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {collectionExperiences.map((experience) => (
              <ExperienceCard key={experience.id} experience={experience} className="w-full" />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
