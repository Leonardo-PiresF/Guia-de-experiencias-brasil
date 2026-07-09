export function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-(--color-bg-page)">
      <div className="flex flex-col items-center gap-3">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-editorial)] border-t-primary" />
        <span className="font-display text-lg text-[var(--color-text-muted)]">Guia.</span>
      </div>
    </div>
  );
}
