import { MapPin, Clock, Globe, MessageCircle, Camera, Dog, Car, CalendarCheck } from 'lucide-react';
import type { Experience } from '@/types';

interface UsefulInfoProps {
  experience: Experience;
}

export function UsefulInfo({ experience }: UsefulInfoProps) {
  const { info } = experience;

  const flags = [
    experience.petFriendly && { icon: Dog, label: 'Aceita pets' },
    experience.parking && { icon: Car, label: 'Estacionamento disponível' },
    experience.reservationRequired && { icon: CalendarCheck, label: 'Reserva recomendada' },
  ].filter(Boolean) as { icon: typeof Dog; label: string }[];

  return (
    <div className="rounded-card bg-white p-6 shadow-card md:p-8">
      <p className="mb-5 text-[13px] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
        Informações úteis
      </p>

      <div className="flex flex-col gap-3 text-[14px] text-[var(--color-text-main)]">
        <p className="flex items-center gap-2.5">
          <MapPin size={16} className="shrink-0 text-primary" />
          {info.address}
        </p>
        <p className="flex items-center gap-2.5">
          <Clock size={16} className="shrink-0 text-primary" />
          {info.openingHours}
        </p>

        {info.website && (
          <a
            href={info.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 hover:text-primary"
          >
            <Globe size={16} className="shrink-0 text-primary" />
            Site oficial
          </a>
        )}
        {info.whatsapp && (
          <a
            href={info.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 hover:text-primary"
          >
            <MessageCircle size={16} className="shrink-0 text-primary" />
            Fale pelo WhatsApp
          </a>
        )}
        {info.instagram && (
          <a
            href={info.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 hover:text-primary"
          >
            <Camera size={16} className="shrink-0 text-primary" />
            Ver no Instagram
          </a>
        )}
      </div>

      {flags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-4 border-t border-black/5 pt-5 text-[13px] text-[var(--color-text-muted)]">
          {flags.map((flag, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <flag.icon size={15} className="text-(--color-support)" />
              {flag.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
