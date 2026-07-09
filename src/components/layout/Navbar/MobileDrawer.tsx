import { AnimatePresence, motion } from 'framer-motion';
import { X, Camera, ArrowUpRight } from 'lucide-react';
import { NavbarLink } from './NavbarLink';
import { SITE_CONFIG } from '@/config/site';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-[340px] flex-col bg-[var(--color-bg-page)] px-7 pt-6 pb-8 shadow-card-hover md:hidden"
          >
            <div className="mb-10 flex items-center justify-between">
              <span className="font-display text-[22px] text-[var(--color-text-main)]">
                Guia<span className="text-primary">.</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar menu"
                className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-main)] hover:bg-black/5"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-col gap-7" aria-label="Navegação principal">
              <NavbarLink to="/destinos" label="Destinos" onClick={onClose} className="text-[17px]" />
              <NavbarLink to="/categorias" label="Categorias" onClick={onClose} className="text-[17px]" />
              <NavbarLink to="/colecoes" label="Coleções" onClick={onClose} className="text-[17px]" />
              <NavbarLink
                to="/planeje"
                label="Planeje sua Viagem"
                comingSoon
                className="text-[17px]"
              />
            </nav>

            <div className="mt-auto pt-8">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[15px] font-medium text-[var(--color-text-main)]"
              >
                <Camera size={17} strokeWidth={2} />
                Instagram
                <ArrowUpRight size={14} strokeWidth={2.25} />
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
