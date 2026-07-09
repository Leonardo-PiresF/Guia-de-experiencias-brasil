import { Play, Camera } from 'lucide-react';

interface VideoPlaceholderProps {
  thumbnail: string;
  title: string;
}

export function VideoPlaceholder({ thumbnail, title }: VideoPlaceholderProps) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-card bg-[var(--color-text-main)]">
      <img
        src={thumbnail}
        alt={`Vídeo de ${title} no Instagram`}
        className="h-full w-full object-cover opacity-80"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/20">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-card-hover">
          <Play size={24} className="ml-1 fill-primary text-primary" />
        </span>
        <span className="flex items-center gap-1.5 rounded-button bg-black/40 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
          <Camera size={13} />
          Vídeo do Instagram
        </span>
      </div>
    </div>
  );
}
