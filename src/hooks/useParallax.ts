import { useEffect, useState } from 'react';

/**
 * Retorna um valor de translateY (px) proporcional ao scroll,
 * usado para o efeito de parallax leve do Hero.
 *
 * @param factor — intensidade do parallax (0.3 = 30% da velocidade do scroll)
 * @param max — deslocamento máximo em px, para o efeito não "descolar" demais
 */
export function useParallax(factor = 0.3, max = 60) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const value = Math.min(window.scrollY * factor, max);
        setOffset(value);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [factor, max]);

  return offset;
}
