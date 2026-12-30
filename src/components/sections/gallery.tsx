import { Heading, Section } from "@/components/layout/section";
import { ZoomPhoto } from "@/components/layout/zoom-photo";
import type { PhotoName } from "@/content/images";

/** `alt` descreve a foto para leitores de tela e para o Google; não aparece na página. */
export type GalleryItem = { photo: PhotoName; alt: string };

export function Gallery({ title, items }: { title: string; items: GalleryItem[] }) {
  return (
    <Section>
      <Heading eyebrow="Galeria" title={title} />
      <div className="gallery">
        {items.map((item) => (
          <ZoomPhoto
            key={item.photo}
            {...item}
            sizes="(min-width: 1264px) 286px, (min-width: 700px) 24vw, 46vw"
          />
        ))}
      </div>
    </Section>
  );
}
