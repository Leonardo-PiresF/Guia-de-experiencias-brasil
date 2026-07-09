import type { Experience, Destination, Category } from '@/types';

export interface SearchSuggestion {
  type: 'destino' | 'categoria' | 'experiencia';
  id: string;
  label: string;
  sublabel?: string;
  to: string;
}

/** Remove acentos e normaliza para comparação de busca (pt-BR friendly) */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

interface SearchDataSources {
  experiences: Experience[];
  destinations: Destination[];
  categories: Category[];
}

const MAX_SUGGESTIONS = 6;
const MAX_PER_GROUP = 3;

/**
 * Busca client-side sobre os dados mockados.
 * Agrupa resultados por Destino, Categoria e Experiência,
 * limitado a MAX_SUGGESTIONS no total (spec: até 6 sugestões).
 */
export function searchSuggestions(query: string, sources: SearchDataSources): SearchSuggestion[] {
  const q = normalize(query);
  if (q.length < 2) return [];

  const destinoMatches: SearchSuggestion[] = sources.destinations
    .filter((d) => normalize(d.city).includes(q) || normalize(d.state).includes(q))
    .slice(0, MAX_PER_GROUP)
    .map((d) => ({
      type: 'destino',
      id: d.id,
      label: d.city,
      sublabel: `${d.state} · ${d.experienceCount} experiências`,
      to: `/destinos/${d.slug}`,
    }));

  const categoriaMatches: SearchSuggestion[] = sources.categories
    .filter((c) => normalize(c.label).includes(q))
    .slice(0, MAX_PER_GROUP)
    .map((c) => ({
      type: 'categoria',
      id: c.id,
      label: c.label,
      sublabel: `${c.experienceCount} experiências`,
      to: `/categorias/${c.slug}`,
    }));

  const experienciaMatches: SearchSuggestion[] = sources.experiences
    .filter(
      (e) =>
        normalize(e.title).includes(q) ||
        normalize(e.city).includes(q) ||
        e.tags.some((tag) => normalize(tag).includes(q))
    )
    .slice(0, MAX_PER_GROUP)
    .map((e) => ({
      type: 'experiencia',
      id: e.id,
      label: e.title,
      sublabel: `${e.city}, ${e.state}`,
      to: `/experiencias/${e.slug}`,
    }));

  const combined = [...destinoMatches, ...categoriaMatches, ...experienciaMatches];
  return combined.slice(0, MAX_SUGGESTIONS);
}

/**
 * Busca completa usada na página de resultados (/busca?q=termo).
 * Mais permissiva que o autocomplete: também considera a descrição curta.
 */
export function searchExperiences(query: string, experiences: Experience[]): Experience[] {
  const q = normalize(query);
  if (!q) return [];

  return experiences.filter(
    (e) =>
      normalize(e.title).includes(q) ||
      normalize(e.city).includes(q) ||
      normalize(e.category).includes(q) ||
      normalize(e.shortDescription).includes(q) ||
      e.tags.some((tag) => normalize(tag).includes(q))
  );
}
