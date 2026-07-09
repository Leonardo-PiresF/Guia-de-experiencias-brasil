import { ArrowUpDown, X } from 'lucide-react';
import { SORT_LABELS, type SortOption } from '@/utils/sortExperiences';
import { cn } from '@/utils/cn';

interface ChipOption {
  value: string;
  label: string;
  count: number;
}

export interface PriceBounds {
  min: number;
  max: number;
}

export type PriceRangeValue = [number | null, number | null];

interface FilterBarProps {
  chipLabel: string;
  chipOptions: ChipOption[];
  selectedChip: string | null;
  onChipChange: (value: string | null) => void;
  totalCount: number;

  /** null = nenhuma experiência no conjunto atual tem preço, filtro de preço nem aparece */
  priceBounds: PriceBounds | null;
  priceRange: PriceRangeValue;
  onPriceRangeChange: (value: PriceRangeValue) => void;

  sort: SortOption;
  onSortChange: (value: SortOption) => void;

  resultCount: number;
}

export function FilterBar({
  chipLabel,
  chipOptions,
  selectedChip,
  onChipChange,
  totalCount,
  priceBounds,
  priceRange,
  onPriceRangeChange,
  sort,
  onSortChange,
  resultCount,
}: FilterBarProps) {
  const [priceMin, priceMax] = priceRange;
  const hasPriceFilter = priceMin !== null || priceMax !== null;

  return (
    <div className="mb-8">
      {/* Chips de categoria/destino, scroll horizontal no mobile */}
      <div
        className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label={chipLabel}
      >
        <Chip
          label={`Todas (${totalCount})`}
          active={selectedChip === null}
          onClick={() => onChipChange(null)}
        />
        {chipOptions.map((opt) => (
          <Chip
            key={opt.value}
            label={`${opt.label} (${opt.count})`}
            active={selectedChip === opt.value}
            onClick={() => onChipChange(opt.value)}
          />
        ))}
      </div>

      {/* Preço + Ordenação */}
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        {priceBounds && (
          <div className="flex flex-wrap items-end gap-2">
            <span className="mb-2 text-[13px] text-[var(--color-text-muted)]">Preço:</span>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-[var(--color-text-muted)]">De (R$)</span>
              <input
                type="number"
                min={priceBounds.min}
                max={priceBounds.max}
                placeholder={String(priceBounds.min)}
                value={priceMin ?? ''}
                onChange={(e) =>
                  onPriceRangeChange([e.target.value === '' ? null : Number(e.target.value), priceMax])
                }
                className="w-24 rounded-button border border-black/10 bg-white px-3 py-1.5 text-[13px] text-[var(--color-text-main)] outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-[var(--color-text-muted)]">Até (R$)</span>
              <input
                type="number"
                min={priceBounds.min}
                max={priceBounds.max}
                placeholder={String(priceBounds.max)}
                value={priceMax ?? ''}
                onChange={(e) =>
                  onPriceRangeChange([priceMin, e.target.value === '' ? null : Number(e.target.value)])
                }
                className="w-24 rounded-button border border-black/10 bg-white px-3 py-1.5 text-[13px] text-[var(--color-text-main)] outline-none"
              />
            </label>

            {hasPriceFilter && (
              <button
                type="button"
                onClick={() => onPriceRangeChange([null, null])}
                className="mb-1.5 flex items-center gap-1 text-[12px] text-[var(--color-text-muted)] hover:text-primary"
              >
                <X size={12} />
                Limpar
              </button>
            )}
          </div>
        )}

        <label className="ml-auto flex items-center gap-2 text-[13px] text-[var(--color-text-muted)]">
          <ArrowUpDown size={14} />
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="rounded-button border border-black/10 bg-white px-3 py-1.5 text-[13px] font-medium text-[var(--color-text-main)] outline-none"
          >
            {Object.entries(SORT_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-[13px] text-[var(--color-text-muted)]">
        {resultCount} {resultCount === 1 ? 'experiência encontrada' : 'experiências encontradas'}
      </p>
    </div>
  );
}

interface ChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function Chip({ label, active, onClick }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'shrink-0 whitespace-nowrap rounded-button border px-4 py-2 text-[14px] font-medium transition-colors duration-150',
        active
          ? 'border-primary bg-primary text-white'
          : 'border-black/10 bg-white text-[var(--color-text-main)] hover:border-primary/40'
      )}
    >
      {label}
    </button>
  );
}
