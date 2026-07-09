interface GalleryProps {
  images: string[];
  title: string;
}

export function Gallery({ images, title }: GalleryProps) {
  const [main, ...rest] = images;

  return (
    <div className="mx-auto max-w-(--container-content) px-6 md:px-10">
      {/* Mobile — scroll horizontal, imagem cheia */}
      <div
        className="flex gap-2 overflow-x-auto rounded-card [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${title}, foto ${i + 1}`}
            className="aspect-[4/3] w-[88%] shrink-0 rounded-card object-cover"
            style={{ scrollSnapAlign: 'start' }}
          />
        ))}
      </div>

      {/* Desktop — grid assimétrico: 1 imagem grande + demais empilhadas */}
      <div className="hidden gap-2 overflow-hidden rounded-card md:grid md:h-[440px] md:grid-cols-3">
        <img
          src={main}
          alt={`${title}, foto principal`}
          className="col-span-2 h-full w-full object-cover"
        />
        <div className="grid h-full grid-rows-2 gap-2">
          {rest.slice(0, 2).map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${title}, foto ${i + 2}`}
              className="h-full w-full object-cover"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
