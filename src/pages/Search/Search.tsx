import { useSearchParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import experiencesData from '@/data/experiences.json';
import type { Experience } from '@/types';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';
import { ExperienceCard } from '@/components/cards/ExperienceCard';
import { SearchBar } from '@/components/sections/SearchBar';
import { searchExperiences } from '@/utils/search';

const experiences = experiencesData as Experience[];

export function Search() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query] = useState(initialQuery);

  const results = useMemo(() => searchExperiences(query, experiences), [query]);

  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar />

      <main className="mx-auto max-w-(--container-content) px-6 pb-24 pt-[calc(var(--navbar-height-mobile)+32px)] md:pt-[calc(var(--navbar-height)+48px)]">
        <div className="mb-10 max-w-xl">
          <SearchBar size="compact" />
        </div>

        <p className="mb-1 text-[13px] text-[var(--color-text-muted)]">
          {results.length} {results.length === 1 ? 'resultado' : 'resultados'} para
        </p>
        <h1 className="mb-8 font-display text-3xl text-[var(--color-text-main)]">
          "{query}"
        </h1>

        {results.length === 0 ? (
          <div className="rounded-card bg-white px-8 py-16 text-center shadow-card">
            <p className="text-[var(--color-text-main)]">
              Não encontramos experiências para essa busca.
            </p>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              Tente buscar por uma cidade, categoria ou palavra-chave diferente.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {results.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                className="w-full"
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
