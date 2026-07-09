import { Wallet, Clock, Gauge, Accessibility } from 'lucide-react';
import type { Experience } from '@/types';
import { formatPrice } from '@/utils/formatPrice';

const DIFFICULTY_LABEL: Record<string, string> = {
  facil: 'Fácil',
  moderado: 'Moderado',
  dificil: 'Difícil',
};

const ACCESSIBILITY_LABEL: Record<string, string> = {
  total: 'Acessibilidade total',
  parcial: 'Acessibilidade parcial',
  nenhuma: 'Sem acessibilidade',
};

interface QuickFactsProps {
  experience: Experience;
}

export function QuickFacts({ experience }: QuickFactsProps) {
  const items = [
    { icon: Wallet, label: formatPrice(experience.info.price) },
    { icon: Clock, label: experience.estimatedVisitDuration ?? experience.info.openingHours },
    experience.difficulty && {
      icon: Gauge,
      label: DIFFICULTY_LABEL[experience.difficulty],
    },
    experience.accessibility && {
      icon: Accessibility,
      label: ACCESSIBILITY_LABEL[experience.accessibility],
    },
  ].filter(Boolean) as { icon: typeof Wallet; label: string }[];

  return (
    <div className="flex flex-wrap gap-x-8 gap-y-3 rounded-card bg-white px-6 py-5 shadow-card">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2 text-[14px] text-[var(--color-text-main)]">
          <item.icon size={17} className="text-primary" />
          {item.label}
        </div>
      ))}
    </div>
  );
}
