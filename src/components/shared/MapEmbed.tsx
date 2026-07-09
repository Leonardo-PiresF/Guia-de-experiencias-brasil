interface MapEmbedProps {
  coordinates: [number, number];
  address: string;
}

export function MapEmbed({ coordinates, address }: MapEmbedProps) {
  const [lat, lng] = coordinates;
  const delta = 0.008;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <div className="overflow-hidden rounded-card shadow-card">
      <iframe
        title={`Mapa de ${address}`}
        src={src}
        className="h-[320px] w-full border-0 md:h-[380px]"
        loading="lazy"
      />
      <div className="bg-white px-4 py-3 text-[13px] text-[var(--color-text-muted)]">
        {address}
      </div>
    </div>
  );
}
