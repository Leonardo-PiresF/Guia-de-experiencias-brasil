import { Menu, Search } from 'lucide-react';
import { NavbarLogo } from './NavbarLogo';
import { cn } from '@/utils/cn';

interface NavbarMobileProps {
  isScrolled: boolean;
  transparentAtTop: boolean;
  onMenuClick: () => void;
  onSearchClick: () => void;
}

export function NavbarMobile({
  isScrolled,
  transparentAtTop,
  onMenuClick,
  onSearchClick,
}: NavbarMobileProps) {
  const inverse = transparentAtTop && !isScrolled;
  const iconColor = inverse ? 'text-white' : 'text-[var(--color-text-main)]';

  return (
    <div className="flex h-full items-center justify-between px-4 md:hidden">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Abrir menu"
        className={cn('flex h-11 w-11 items-center justify-center', iconColor)}
      >
        <Menu size={22} />
      </button>

      <NavbarLogo inverse={inverse} />

      <button
        type="button"
        onClick={onSearchClick}
        aria-label="Buscar experiências"
        className={cn('flex h-11 w-11 items-center justify-center', iconColor)}
      >
        <Search size={20} />
      </button>
    </div>
  );
}
