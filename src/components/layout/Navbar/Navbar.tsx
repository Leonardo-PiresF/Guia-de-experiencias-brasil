import { useState } from 'react';
import { useNavbarScroll } from '@/hooks/useNavbarScroll';
import { NavbarDesktop } from './NavbarDesktop';
import { NavbarMobile } from './NavbarMobile';
import { MobileDrawer } from './MobileDrawer';
import { cn } from '@/utils/cn';

interface NavbarProps {
  /**
   * true  → a Navbar nasce transparente sobre um Hero full-bleed e ganha
   *         glass effect ao rolar (uso: Home e páginas com Hero de imagem).
   * false → a Navbar já nasce no estado "glass" (uso: páginas internas
   *         sem Hero imersivo, como listagens e formulários).
   */
  transparentAtTop?: boolean;
}

export function Navbar({ transparentAtTop = false }: NavbarProps) {
  const isScrolled = useNavbarScroll(60);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Estado "glass" ativo: ou rolou a página, ou a página não tem Hero transparente
  const showGlass = isScrolled || !transparentAtTop;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 h-(--navbar-height-mobile) transition-[background-color,backdrop-filter,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] md:h-(--navbar-height)',
          showGlass
            ? 'bg-(--glass-bg) shadow-(--shadow-navbar) backdrop-blur-[16px]'
            : 'bg-transparent'
        )}
      >
        <NavbarDesktop
          isScrolled={isScrolled}
          transparentAtTop={transparentAtTop}
          onSearchClick={() => {
            // SearchOverlay será implementado como próxima etapa aprovada
            console.info('Abrir busca, SearchOverlay ainda não implementado');
          }}
        />
        <NavbarMobile
          isScrolled={isScrolled}
          transparentAtTop={transparentAtTop}
          onMenuClick={() => setIsDrawerOpen(true)}
          onSearchClick={() => {
            console.info('Abrir busca, SearchOverlay ainda não implementado');
          }}
        />
      </header>

      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
}
