import { useParallax } from '@/hooks/useParallax';
import { SearchBar } from './SearchBar';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1920';

export function Hero() {
  const parallaxOffset = useParallax(0.3, 60);

  return (
    <section className="relative h-(--hero-height-mobile) overflow-hidden md:h-(--hero-height)">
      {/* Camada de imagem com parallax — separada do conteúdo para não deslocar o texto */}
      <div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.45) 100%), url(${HERO_IMAGE})`,
          transform: `translateY(${parallaxOffset}px)`,
        }}
      />

      {/* Conteúdo, centralizado, acima da imagem */}
      <div className="relative z-10 mx-auto flex h-full max-w-(--container-content) flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/80">
          Descoberta · Curadoria · Planejamento
        </p>

        <h1 className="max-w-3xl font-display text-4xl leading-[1.1] text-white md:text-6xl">
          Descubra experiências inesquecíveis pelo Brasil.
        </h1>

        <p className="mt-5 max-w-xl text-[15px] text-white/90 md:text-lg">
          Avaliações reais, vídeos, dicas e lugares que realmente valem a pena conhecer.
        </p>

        <div className="mt-9 w-full max-w-xl">
          <SearchBar size="large" />
        </div>
      </div>
    </section>
  );
}
