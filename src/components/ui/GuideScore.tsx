import { Check, AlertCircle } from 'lucide-react';
import type { GuideScore as GuideScoreType } from '@/types';

interface GuideScoreProps {
  score: GuideScoreType;
}

interface ScoreBarProps {
  label: string;
  value: number;
}

function ScoreBar({ label, value }: ScoreBarProps) {
  const percentage = Math.min(Math.max(value, 0), 10) * 10;

  return (
    <div className="flex items-center gap-4">
      <span className="w-[120px] shrink-0 text-[14px] text-[var(--color-text-muted)]">
        {label}
      </span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-editorial)]">
        <div
          className="h-full rounded-full bg-(--color-secondary)"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="w-9 shrink-0 text-right text-[14px] font-semibold text-[var(--color-text-main)]">
        {value.toFixed(1)}
      </span>
    </div>
  );
}

export function GuideScore({ score }: GuideScoreProps) {
  return (
    <div className="rounded-card bg-white p-6 shadow-card md:p-8">
      <p className="mb-4 text-[13px] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
        Score do Guia
      </p>

      <div className="mb-6 flex items-baseline gap-3">
        <span className="font-display text-5xl text-primary">
          {score.overall.toFixed(1)}
        </span>
        <span className="text-[14px] text-[var(--color-text-muted)]">Nota Editorial</span>
      </div>

      <div className="flex flex-col gap-3">
        <ScoreBar label="Custo-benefício" value={score.costBenefit} />
        <ScoreBar label="Localização" value={score.location} />
        <ScoreBar label="Ambiente" value={score.atmosphere} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-black/5 pt-5 text-[14px]">
        <p className="text-[var(--color-text-main)]">
          <span className="text-[var(--color-text-muted)]">Ideal para:</span>{' '}
          {score.idealFor.join(', ')}
        </p>
        <p className="text-[var(--color-text-main)]">
          <span className="text-[var(--color-text-muted)]">Voltaria?</span>{' '}
          {score.wouldReturn ? 'Sim' : 'Não'}
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-2 border-t border-black/5 pt-5">
        {score.highlights.map((item, i) => (
          <p key={`h-${i}`} className="flex items-start gap-2 text-[14px] text-[var(--color-text-main)]">
            <Check size={16} className="mt-0.5 shrink-0 text-(--color-support)" />
            {item}
          </p>
        ))}
        {score.warnings.map((item, i) => (
          <p key={`w-${i}`} className="flex items-start gap-2 text-[14px] text-[var(--color-text-main)]">
            <AlertCircle size={16} className="mt-0.5 shrink-0 text-amber-600" />
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
