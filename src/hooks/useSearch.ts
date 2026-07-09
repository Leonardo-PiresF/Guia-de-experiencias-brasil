import { useEffect, useMemo, useState } from 'react';
import experiencesData from '@/data/experiences.json';
import destinationsData from '@/data/destinations.json';
import categoriesData from '@/data/categories.json';
import { searchSuggestions, type SearchSuggestion } from '@/utils/search';
import type { Experience, Destination, Category } from '@/types';

const experiences = experiencesData as Experience[];
const destinations = destinationsData as Destination[];
const categories = categoriesData as Category[];

/**
 * Hook de busca com debounce leve (150ms) — suficiente para uma sensação
 * fluida sem recalcular a cada tecla digitada.
 */
export function useSearch() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedQuery(query), 150);
    return () => clearTimeout(timeout);
  }, [query]);

  const suggestions: SearchSuggestion[] = useMemo(
    () => searchSuggestions(debouncedQuery, { experiences, destinations, categories }),
    [debouncedQuery]
  );

  return {
    query,
    setQuery,
    suggestions,
    hasQuery: debouncedQuery.trim().length >= 2,
  };
}
