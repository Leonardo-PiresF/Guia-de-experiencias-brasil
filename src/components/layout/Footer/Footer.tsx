import { Link } from 'react-router-dom';
import { Camera, ArrowUpRight } from 'lucide-react';
import categoriesData from '@/data/categories.json';
import destinationsData from '@/data/destinations.json';
import type { Category, Destination } from '@/types';
import { SITE_CONFIG } from '@/config/site';

const categories = (categoriesData as Category[]).slice(0, 6);
const destinations = (destinationsData as Destination[]).slice(0, 6);

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-(--container-content) px-6 py-14 md:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-2xl text-[var(--color-text-main)]">
              Guia<span className="text-primary">.</span>
            </span>
            <p className="mt-3 max-w-[220px] text-[13px] text-[var(--color-text-muted)]">
              Inspiração, curadoria e planejamento para viajar melhor pelo Brasil.
            </p>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-text-main)] hover:text-primary"
            >
              <Camera size={14} />
              Instagram
              <ArrowUpRight size={12} />
            </a>
          </div>

          <FooterColumn title="Categorias">
            {categories.map((c) => (
              <FooterLink key={c.id} to={`/categorias/${c.slug}`} label={c.label} />
            ))}
          </FooterColumn>

          <FooterColumn title="Destinos">
            {destinations.map((d) => (
              <FooterLink key={d.id} to={`/destinos/${d.slug}`} label={d.city} />
            ))}
          </FooterColumn>

          <FooterColumn title="Guia">
            <FooterLink to="/colecoes" label="Coleções" />
            <FooterLink to="/planeje" label="Planeje sua Viagem" />
            <FooterLink to="/busca" label="Buscar experiências" />
            <FooterLink to="/parcerias" label="Parcerias" />
          </FooterColumn>
        </div>

        <div className="mt-12 border-t border-black/5 pt-6 text-[12px] text-[var(--color-text-muted)]">
          © {new Date().getFullYear()} Guia de Experiências Brasil. Protótipo de demonstração, conteúdo fictício.
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-[13px] font-semibold text-[var(--color-text-main)]">{title}</p>
      <ul className="flex flex-col gap-2">{children}</ul>
    </div>
  );
}

function FooterLink({ to, label }: { to: string; label: string }) {
  return (
    <li>
      <Link
        to={to}
        className="text-[13px] text-[var(--color-text-muted)] transition-colors duration-150 hover:text-primary"
      >
        {label}
      </Link>
    </li>
  );
}
