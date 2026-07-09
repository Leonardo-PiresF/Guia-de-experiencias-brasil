import { Search, Camera, ArrowUpRight } from 'lucide-react';
import { NavbarLogo } from './NavbarLogo';
import { NavbarLink } from './NavbarLink';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/utils/cn';

interface NavbarDesktopProps {
  isScrolled: boolean;
  /** false = a navbar nunca fica transparente (páginas sem Hero full-bleed) */
  transparentAtTop: boolean;
  onSearchClick: () => void;
}

export function NavbarDesktop({ isScrolled, transparentAtTop, onSearchClick }: NavbarDesktopProps) {
  const inverse = transparentAtTop && !isScrolled;

  return (
    <div className="mx-auto hidden h-full max-w-(--container-max) items-center justify-between px-10 md:flex">
      <NavbarLogo inverse={inverse} />

      <nav className="flex items-center gap-9" aria-label="Navegação principal">
        <NavbarLink to="/destinos" label="Destinos" inverse={inverse} />
        <NavbarLink to="/categorias" label="Categorias" inverse={inverse} />
        <NavbarLink to="/colecoes" label="Coleções" inverse={inverse} />
        <NavbarLink to="/planeje" label="Planeje sua Viagem" inverse={inverse} comingSoon />
      </nav>

      <div className="flex items-center gap-5">
        <button
          type="button"
          onClick={onSearchClick}
          aria-label="Buscar experiências"
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200',
            inverse ? 'text-white hover:bg-white/15' : 'text-[var(--color-text-main)] hover:bg-black/5'
          )}
        >
          <Search size={19} strokeWidth={2} />
        </button>

        <a
          href={SITE_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'flex items-center gap-1.5 text-[15px] font-medium transition-colors duration-200',
            inverse ? 'text-white/85 hover:text-white' : 'text-[var(--color-text-main)] hover:text-primary'
          )}
        >
          <Camera size={16} strokeWidth={2} />
          Instagram
          <ArrowUpRight size={13} strokeWidth={2.25} />
        </a>
      </div>
    </div>
  );
}
