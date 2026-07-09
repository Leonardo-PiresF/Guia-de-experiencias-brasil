import { useEffect, useState } from 'react';
import { getVisitedState, type VisitedState } from '@/utils/visitedStorage';

/**
 * Lê o estado de "experiências visitadas" do Local Storage de forma reativa.
 * Usado pela seção Continue Explorando — a leitura acontece no mount (client-side),
 * já que Local Storage não existe durante SSR (não aplicável aqui, mas mantém o padrão).
 */
export function useVisitedExperiences(): VisitedState {
  const [state, setState] = useState<VisitedState>({
    lastCity: null,
    visitedIds: [],
    visitedCount: 0,
    lastVisit: null,
  });

  useEffect(() => {
    setState(getVisitedState());
  }, []);

  return state;
}
