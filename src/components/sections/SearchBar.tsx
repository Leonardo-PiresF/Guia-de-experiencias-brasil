import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Tag, Sparkles } from 'lucide-react';
import { useSearch } from '@/hooks/useSearch';
import type { SearchSuggestion } from '@/utils/search';
import { cn } from '@/utils/cn';

const GROUP_ICON: Record<SearchSuggestion['type'], typeof MapPin> = {
  destino: MapPin,
  categoria: Tag,
  experiencia: Sparkles,
};

const GROUP_LABEL: Record<SearchSuggestion['type'], string> = {
  destino: 'Destinos',
  categoria: 'Categorias',
  experiencia: 'Experiências',
};

interface SearchBarProps {
  /** true = versão grande do Hero. false = versão compacta (overlay da Navbar) */
  size?: 'large' | 'compact';
  autoFocus?: boolean;
  onNavigate?: () => void;
}

export function SearchBar({ size = 'large', autoFocus = false, onNavigate }: SearchBarProps) {
  const { query, setQuery, suggestions, hasQuery } = useSearch();
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const isOpen = isFocused && hasQuery;

  // Fecha o dropdown ao clicar fora
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function goToSearchPage() {
    if (!query.trim()) return;
    navigate(`/busca?q=${encodeURIComponent(query.trim())}`);
    setIsFocused(false);
    onNavigate?.();
  }

  function goToSuggestion(s: SearchSuggestion) {
    navigate(s.to);
    setIsFocused(false);
    onNavigate?.();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      setIsFocused(false);
      (e.target as HTMLInputElement).blur();
    }
    if (e.key === 'Enter') {
      goToSearchPage();
    }
  }

  // Agrupa sugestões preservando a ordem (Destinos, Categorias, Experiências)
  const groups = (['destino', 'categoria', 'experiencia'] as const)
    .map((type) => ({ type, items: suggestions.filter((s) => s.type === type) }))
    .filter((g) => g.items.length > 0);

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className={cn(
          'flex items-center gap-3 rounded-button bg-white shadow-card-hover transition-shadow duration-200',
          size === 'large' ? 'px-6 py-2' : 'px-4 py-1.5'
        )}
      >
        <Search
          size={size === 'large' ? 20 : 18}
          strokeWidth={2}
          className="shrink-0 text-[var(--color-text-muted)]"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          autoFocus={autoFocus}
          aria-label="Buscar experiências por cidade, categoria ou palavra-chave"
          placeholder="Busque por cidade, experiência ou categoria..."
          className={cn(
            'w-full bg-transparent font-body text-[var(--color-text-main)] outline-none placeholder:text-[var(--color-text-muted)]',
            size === 'large' ? 'py-3 text-[15px] md:text-base' : 'py-2 text-sm'
          )}
        />
        <button
          type="button"
          onClick={goToSearchPage}
          className={cn(
            'shrink-0 rounded-button bg-primary font-semibold text-white transition-colors duration-200 hover:bg-[var(--color-primary-dark)]',
            size === 'large' ? 'px-6 py-3 text-[15px]' : 'px-4 py-2 text-sm'
          )}
        >
          Buscar
        </button>
      </div>

      {isOpen && (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-10 overflow-hidden rounded-2xl bg-white shadow-card-hover">
          {groups.length === 0 ? (
            <p className="px-5 py-4 text-sm text-[var(--color-text-muted)]">
              Nenhum resultado para "{query}".
            </p>
          ) : (
            groups.map((group) => {
              const Icon = GROUP_ICON[group.type];
              return (
                <div key={group.type} className="border-b border-black/5 py-2 last:border-none">
                  <p className="px-5 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                    {GROUP_LABEL[group.type]}
                  </p>
                  {group.items.map((item) => (
                    <button
                      key={`${group.type}-${item.id}`}
                      type="button"
                      onClick={() => goToSuggestion(item)}
                      className="flex w-full items-center gap-3 px-5 py-2.5 text-left transition-colors duration-150 hover:bg-[var(--color-bg-page)]"
                    >
                      <Icon size={16} className="shrink-0 text-primary" />
                      <span className="flex-1 truncate">
                        <span className="block text-[14px] font-medium text-[var(--color-text-main)]">
                          {item.label}
                        </span>
                        {item.sublabel && (
                          <span className="block text-[12px] text-[var(--color-text-muted)]">
                            {item.sublabel}
                          </span>
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
