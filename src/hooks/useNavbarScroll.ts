import { useEffect, useState } from 'react';

/**
 * Detecta quando o usuário rolou a página além do threshold definido,
 * usado para alternar a Navbar entre o estado transparente (sobre o Hero)
 * e o estado "glass" (sobre o conteúdo).
 *
 * @param threshold — distância de scroll (px) para ativar o glass effect
 */
export function useNavbarScroll(threshold = 60) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Garante o estado correto caso a página já carregue com scroll (ex: refresh)
    setIsScrolled(window.scrollY > threshold);

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > threshold);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isScrolled;
}
