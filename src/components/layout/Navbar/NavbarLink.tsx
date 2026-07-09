import { NavLink } from 'react-router-dom';
import { cn } from '@/utils/cn';

interface NavbarLinkProps {
  to: string;
  label: string;
  inverse?: boolean;
  /** Link desabilitado com badge "Em breve" — ex: Planeje sua Viagem */
  comingSoon?: boolean;
  onClick?: () => void;
  className?: string;
}

export function NavbarLink({
  to,
  label,
  inverse = false,
  comingSoon = false,
  onClick,
  className,
}: NavbarLinkProps) {
  if (comingSoon) {
    return (
      <span
        className={cn(
          'inline-flex cursor-not-allowed items-center gap-2 font-medium text-[15px] opacity-60',
          inverse ? 'text-white' : 'text-[var(--color-text-main)]',
          className
        )}
        aria-disabled="true"
      >
        {label}
        <span
          className={cn(
            'rounded-button px-2 py-0.5 text-[11px] font-semibold leading-none',
            inverse ? 'bg-white/20 text-white' : 'bg-[var(--color-editorial)] text-[var(--color-text-main)]'
          )}
        >
          Em breve
        </span>
      </span>
    );
  }

  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'font-medium text-[15px] transition-colors duration-200',
          inverse
            ? isActive
              ? 'text-white'
              : 'text-white/85 hover:text-white'
            : isActive
              ? 'text-primary'
              : 'text-[var(--color-text-main)] hover:text-primary',
          className
        )
      }
    >
      {label}
    </NavLink>
  );
}
