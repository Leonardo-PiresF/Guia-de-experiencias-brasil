// ============================================================
// Guia de Experiências Brasil - Tipos Globais
// ============================================================

export type Difficulty = 'facil' | 'moderado' | 'dificil';

export type AccessibilityLevel = 'total' | 'parcial' | 'nenhuma';

export type BadgeId =
  | 'guide-pick' // Escolha do Guia
  | 'trending' // Em Alta
  | 'hidden-gem' // Joia Escondida
  | 'team-fav' // Favorito da Equipe
  | 'best-view' // Melhor Vista
  | 'family' // Ideal para Famílias
  | 'value' // Ótimo Custo-Benefício
  | 'romantic'; // Ideal para Casais

export interface GuideScore {
  overall: number; // 0–10, nota editorial (não é média)
  costBenefit: number;
  location: number;
  atmosphere: number;
  wouldReturn: boolean;
  idealFor: string[]; // ex: ["casais", "famílias"]
  highlights: string[]; // pontos positivos
  warnings: string[]; // pontos de atenção
}

export interface ExperienceInfo {
  address: string;
  coordinates: [number, number]; // [lat, lng], usado no OpenStreetMap
  /** Preço em reais (BRL). null = gratuito ou não se aplica (ex: praias, mirantes, parques). */
  price: number | null;
  openingHours: string;
  website?: string;
  instagram?: string;
  whatsapp?: string;
}

export interface Author {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  instagram?: string;
}

export interface Experience {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;

  city: string;
  state: string;
  regionId?: string; // ex: "costa-dos-corais", não aparece na nav principal

  category: string; // slug de Category
  tags: string[];

  images: string[];
  videoPlaceholder: string;

  score: GuideScore;
  info: ExperienceInfo;

  // Campos editoriais adicionais (aprovados na revisão)
  difficulty?: Difficulty;
  accessibility?: AccessibilityLevel;
  petFriendly?: boolean;
  parking?: boolean;
  reservationRequired?: boolean;
  estimatedVisitDuration?: string; // ex: "2h30"

  authorId: string;
  badges: BadgeId[]; // máximo 1 exibido por card, prioridade definida em Badge.tsx

  featured: boolean;
  special: boolean; // Recomendação Especial / patrocinado
  publishedAt: string; // ISO date
  relatedIds: string[];
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  experienceIds: string[];
  city?: string;

  // Campos adicionais (aprovados na revisão)
  estimatedBudget?: string; // ex: "R$ 1.500"
  idealDuration?: string; // ex: "3 dias"
  bestSeason?: string; // ex: "Setembro"
}

export interface Destination {
  id: string;
  slug: string;
  city: string;
  state: string;
  coverImage: string;
  experienceCount: number;
  highlight: string;
}

export interface Category {
  id: string;
  slug: string;
  label: string;
  icon: string; // nome do ícone Lucide
  experienceCount: number;
}

export interface Region {
  id: string;
  slug: string;
  name: string;
  description: string;
  coverImage: string;
  states: string[];
}
