import { Award, Users, Megaphone, ShieldCheck, MessageCircle, Mail, Camera, ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Footer } from '@/components/layout/Footer/Footer';
import { SITE_CONFIG } from '@/config/site';

const BENEFITS = [
  {
    icon: Award,
    title: 'Credibilidade do Guia',
    description:
      'Sua experiência aparece ao lado do Score do Guia, com a mesma curadoria que os viajantes já confiam.',
  },
  {
    icon: Users,
    title: 'Audiência qualificada',
    description:
      'Pessoas que já estão planejando a próxima viagem, não apenas passando o dedo na tela.',
  },
  {
    icon: Megaphone,
    title: 'Visibilidade contínua',
    description:
      'Diferente de um post no feed, sua experiência continua sendo encontrada meses depois, via busca e SEO.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparência com o viajante',
    description:
      'Todo conteúdo patrocinado é identificado como Recomendação Especial, preservando a confiança na plataforma.',
  },
];

export function Partnerships() {
  return (
    <div className="min-h-screen bg-(--color-bg-page)">
      <Navbar />

      <main className="mx-auto max-w-(--container-content) px-6 pt-[calc(var(--navbar-height-mobile)+32px)] pb-24 md:px-10 md:pt-[calc(var(--navbar-height)+48px)]">
        <div className="max-w-2xl">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-primary">
            Parcerias
          </p>
          <h1 className="font-display text-3xl text-[var(--color-text-main)] md:text-5xl">
            Leve sua experiência para quem já está planejando a próxima viagem
          </h1>
          <p className="mt-4 text-[15px] text-[var(--color-text-muted)] md:text-lg">
            O Guia conecta viajantes a restaurantes, pousadas, passeios e experiências reais pelo
            Brasil. Se o seu negócio tem algo que realmente vale a pena, queremos conhecer.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {BENEFITS.map((benefit) => (
            <div key={benefit.title} className="rounded-card bg-white p-6 shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg-page)] text-primary">
                <benefit.icon size={20} strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-text-main)]">
                {benefit.title}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-text-muted)]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-card bg-white p-8 shadow-card md:p-10">
          <h2 className="font-display text-2xl text-[var(--color-text-main)]">
            Fale com a gente
          </h2>
          <p className="mt-2 max-w-lg text-[14px] text-[var(--color-text-muted)]">
            Conte um pouco sobre seu negócio e a gente responde com os próximos passos, formatos
            disponíveis e valores.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE_CONFIG.getWhatsappUrl(
                'Olá, tenho interesse em ser parceiro do Guia de Experiências Brasil'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-button bg-primary px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[var(--color-primary-dark)]"
            >
              <MessageCircle size={18} />
              Falar pelo WhatsApp
            </a>
            <a
              href={`mailto:${SITE_CONFIG.partnershipEmail}`}
              className="flex items-center justify-center gap-2 rounded-button border border-black/10 bg-white px-6 py-3.5 text-[15px] font-medium text-[var(--color-text-main)] transition-colors duration-200 hover:border-primary/40"
            >
              <Mail size={18} className="text-primary" />
              Enviar e-mail
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-button border border-black/10 bg-white px-6 py-3.5 text-[15px] font-medium text-[var(--color-text-main)] transition-colors duration-200 hover:border-primary/40"
            >
              <Camera size={18} className="text-primary" />
              Instagram
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
