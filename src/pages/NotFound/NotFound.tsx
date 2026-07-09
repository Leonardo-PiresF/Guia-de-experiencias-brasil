import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';

export function NotFound() {
  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar />
      <main className="mx-auto flex max-w-(--container-content) flex-col items-center px-6 pt-[calc(var(--navbar-height)+100px)] pb-32 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-primary shadow-card">
          <Compass size={28} strokeWidth={1.75} />
        </span>
        <h1 className="mt-6 font-display text-3xl text-[var(--color-text-main)] md:text-4xl">
          Essa página se perdeu no caminho
        </h1>
        <p className="mt-2 max-w-md text-[15px] text-[var(--color-text-muted)]">
          O link pode estar incorreto ou a página ainda não existe neste protótipo.
        </p>
        <Link
          to="/"
          className="mt-8 rounded-button bg-primary px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[var(--color-primary-dark)]"
        >
          Voltar para a Home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
