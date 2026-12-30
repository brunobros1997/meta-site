import { useRef, type CSSProperties } from "react";

import { ZoomPhoto } from "@/components/layout/zoom-photo";
import { getPhoto } from "@/content/images";
import type { GalleryItem } from "./gallery";

/** Faixa de fotos de obras: arrasta no celular, setas no computador. */
export function Works({ items }: { items: GalleryItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const move = (direction: 1 | -1) => () => {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth * 0.7, behavior: "smooth" });
  };
  return (
    <section className="sec obras">
      <div className="wrap obras-topo">
        <h2 className="titulo">Obras em que já trabalhamos</h2>
        <div className="setas">
          <button type="button" aria-label="Fotos anteriores" onClick={move(-1)}>
            ←
          </button>
          <button type="button" aria-label="Próximas fotos" onClick={move(1)}>
            →
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        className="trilho"
        tabIndex={0}
        role="region"
        aria-label="Fotos de obras, arraste para o lado"
      >
        {items.map((item) => {
          const { width, height } = getPhoto(item.photo);
          return (
            <figure
              key={item.photo}
              style={{ "--r": (width / height).toFixed(3) } as CSSProperties}
            >
              <ZoomPhoto
                {...item}
                sizes={`(min-width: 960px) ${Math.round((460 * width) / height)}px, ${Math.round((330 * width) / height)}px`}
              />
            </figure>
          );
        })}
      </div>
    </section>
  );
}
