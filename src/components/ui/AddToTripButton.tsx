import { Plus } from 'lucide-react';

export function AddToTripButton() {
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-button bg-[var(--color-bg-page)] px-6 py-3.5 text-[15px] font-semibold text-[var(--color-text-main)] opacity-70 md:w-auto"
    >
      <Plus size={17} />
      Adicionar à Minha Viagem
      <span className="rounded-button bg-[var(--color-editorial)] px-2 py-0.5 text-[11px] font-semibold leading-none">
        Em breve
      </span>
    </button>
  );
}
