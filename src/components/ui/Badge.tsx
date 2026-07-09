import { Star, TrendingUp, Gem, Heart, Sunset, Users, BadgePercent } from 'lucide-react';
import type { BadgeId } from '@/types';
import { cn } from '@/utils/cn';

interface BadgeConfig {
  label: string;
  icon: typeof Star;
  color: string;
}

/**
 * Ordem = prioridade de exibição. Cada card mostra no máximo 1 badge —
 * se uma experiência tiver mais de um badge atribuído, usa-se o primeiro
 * desta lista que estiver presente em `experience.badges`.
 */
export const BADGE_CONFIG: Record<BadgeId, BadgeConfig> = {
  'guide-pick': { label: 'Escolha do Guia', icon: Star, color: 'var(--color-primary)' },
  trending: { label: 'Em Alta', icon: TrendingUp, color: 'var(--color-badge-trending)' },
  'hidden-gem': { label: 'Joia Escondida', icon: Gem, color: 'var(--color-support)' },
  'team-fav': { label: 'Favorito da Equipe', icon: Heart, color: 'var(--color-badge-heart)' },
  'best-view': { label: 'Melhor Vista', icon: Sunset, color: 'var(--color-secondary)' },
  family: { label: 'Ideal para Famílias', icon: Users, color: 'var(--color-support)' },
  value: { label: 'Ótimo Custo-Benefício', icon: BadgePercent, color: 'var(--color-support)' },
  romantic: { label: 'Ideal para Casais', icon: Heart, color: 'var(--color-badge-heart)' },
};

export const BADGE_PRIORITY: BadgeId[] = [
  'guide-pick',
  'trending',
  'hidden-gem',
  'team-fav',
  'best-view',
  'value',
  'family',
  'romantic',
];

/** Retorna o badge de maior prioridade dentre os atribuídos a uma experiência, se houver */
export function getDisplayBadge(badges: BadgeId[]): BadgeId | null {
  return BADGE_PRIORITY.find((id) => badges.includes(id)) ?? null;
}

interface BadgeProps {
  id: BadgeId;
  className?: string;
}

export function Badge({ id, className }: BadgeProps) {
  const config = BADGE_CONFIG[id];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-button bg-white/[0.92] px-2.5 py-1 text-[11px] font-semibold leading-none backdrop-blur-sm',
        className
      )}
      style={{ color: config.color }}
    >
      <Icon size={12} strokeWidth={2.5} />
      {config.label}
    </span>
  );
}
