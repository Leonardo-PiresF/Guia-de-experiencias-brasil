import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

interface CarouselProps {
  children: React.ReactNode;
  className?: string;
  /** Espaçamento lateral do container, para o "peek" do próximo card no mobile */
  edgePadding?: boolean;
}

export function Carousel({ children, className, edgePadding = true }: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scrollByAmount(direction: 'left' | 'right') {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8 * (direction === 'left' ? -1 : 1);
    el.scrollBy({ left: amount, behavior: 'smooth' });
  }

  return (
    <div className={cn('group/carousel relative', className)}>
      {/* Botão esquerdo — só desktop, aparece no hover da seção */}
      <button
        type="button"
        onClick={() => scrollByAmount('left')}
        aria-label="Anterior"
        className="absolute left-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white opacity-0 shadow-card-hover transition-opacity duration-200 group-hover/carousel:opacity-100 md:flex"
      >
        <ChevronLeft size={19} className="text-[var(--color-text-main)]" />
      </button>

      <div
        ref={scrollRef}
        className={cn(
          'flex gap-4 overflow-x-auto [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden',
          edgePadding && 'px-6 md:px-10'
        )}
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {Array.isArray(children)
          ? children.map((child, i) => (
              <div key={i} style={{ scrollSnapAlign: 'start' }}>
                {child}
              </div>
            ))
          : children}
      </div>

      {/* Botão direito */}
      <button
        type="button"
        onClick={() => scrollByAmount('right')}
        aria-label="Próximo"
        className="absolute right-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white opacity-0 shadow-card-hover transition-opacity duration-200 group-hover/carousel:opacity-100 md:flex"
      >
        <ChevronRight size={19} className="text-[var(--color-text-main)]" />
      </button>
    </div>
  );
}
