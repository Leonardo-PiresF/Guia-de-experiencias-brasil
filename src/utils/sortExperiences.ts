import type { Experience } from '@/types';

export type SortOption = 'recomendados' | 'nota' | 'recentes' | 'preco-menor' | 'preco-maior';

export const SORT_LABELS: Record<SortOption, string> = {
  recomendados: 'Recomendados',
  nota: 'Maior nota',
  recentes: 'Mais recentes',
  'preco-menor': 'Menor preço',
  'preco-maior': 'Maior preço',
};

export function sortExperiences(list: Experience[], sort: SortOption): Experience[] {
  const sorted = [...list];

  switch (sort) {
    case 'nota':
      return sorted.sort((a, b) => b.score.overall - a.score.overall);

    case 'recentes':
      return sorted.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

    case 'preco-menor':
      // Gratuito/não aplicável (null) conta como R$0, então aparece primeiro
      return sorted.sort((a, b) => (a.info.price ?? 0) - (b.info.price ?? 0));

    case 'preco-maior':
      return sorted.sort((a, b) => (b.info.price ?? 0) - (a.info.price ?? 0));

    case 'recomendados':
    default:
      // Prioriza badges editoriais e depois nota, mantendo uma ordem "curada"
      return sorted.sort((a, b) => {
        const aScore = (a.featured ? 100 : 0) + (a.badges.length > 0 ? 10 : 0) + a.score.overall;
        const bScore = (b.featured ? 100 : 0) + (b.badges.length > 0 ? 10 : 0) + b.score.overall;
        return bScore - aScore;
      });
  }
}
