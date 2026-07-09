import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

interface NavbarLogoProps {
  /** Quando true, o texto fica branco (estado transparente sobre o Hero) */
  inverse?: boolean;
  className?: string;
}

/**
 * Logo provisória — wordmark tipográfico em Instrument Serif.
 * Identidade visual definitiva ainda não definida pelo cliente (PRD, seção 37).
 * Substituir por um <img> ou SVG assim que a marca final for aprovada.
 */
export function NavbarLogo({ inverse = false, className }: NavbarLogoProps) {
  return (
    <Link
      to="/"
      className={cn(
        'font-display text-[22px] leading-none tracking-tight transition-colors duration-300',
        inverse ? 'text-white' : 'text-[var(--color-text-main)]',
        className
      )}
      aria-label="Guia de Experiências Brasil, página inicial"
    >
      Guia<span className={inverse ? 'text-white/70' : 'text-primary'}>.</span>
    </Link>
  );
}
