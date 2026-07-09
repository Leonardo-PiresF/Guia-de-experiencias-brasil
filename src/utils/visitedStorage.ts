import type { Experience } from '@/types';

const STORAGE_KEY = 'guia:visited';

export interface VisitedState {
  lastCity: string | null;
  visitedIds: string[];
  visitedCount: number;
  lastVisit: string | null;
}

const EMPTY_STATE: VisitedState = {
  lastCity: null,
  visitedIds: [],
  visitedCount: 0,
  lastVisit: null,
};

export function getVisitedState(): VisitedState {
  if (typeof window === 'undefined') return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    return JSON.parse(raw) as VisitedState;
  } catch {
    return EMPTY_STATE;
  }
}

/**
 * Registra a visita a uma experiência. Chamado no clique de um ExperienceCard
 * (mesmo que a página de destino ainda não exista — o objetivo aqui é validar
 * a arquitetura de "Continue Explorando" já nesta etapa).
 */
export function recordVisit(experience: Experience): VisitedState {
  const current = getVisitedState();
  const visitedIds = current.visitedIds.includes(experience.id)
    ? current.visitedIds
    : [...current.visitedIds, experience.id];

  const next: VisitedState = {
    lastCity: experience.city,
    visitedIds,
    visitedCount: visitedIds.length,
    lastVisit: new Date().toISOString(),
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function clearVisitedState() {
  window.localStorage.removeItem(STORAGE_KEY);
}
