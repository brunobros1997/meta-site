import { useState } from "react";

import { Picture } from "@/components/layout/picture";
import { Heading, Section } from "@/components/layout/section";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { getPhoto, type PhotoName } from "@/content/images";

export type GalleryItem = { photo: PhotoName; caption: string };

/** Galeria de fotos; ao tocar, a foto abre inteira. */
export function Gallery({ title, items }: { title: string; items: GalleryItem[] }) {
  const [open, setOpen] = useState<GalleryItem | null>(null);
  return (
    <Section>
      <Heading eyebrow="GALERIA" title={title} />
      <div className="gallery tres">
        {items.map((item) => (
          <figure key={item.photo}>
            <button
              type="button"
              className="zoom"
              aria-label={`Ampliar foto: ${item.caption}`}
              onClick={() => setOpen(item)}
            >
              <Picture
                name={item.photo}
                alt={item.caption}
                sizes="(min-width: 960px) 390px, (min-width: 700px) 50vw, 100vw"
              />
            </button>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      <Dialog open={open !== null} onOpenChange={(value) => !value && setOpen(null)}>
        <DialogContent className="photo-dialog">
          <DialogTitle>{open?.caption}</DialogTitle>
          <DialogDescription className="sr-only">Foto ampliada</DialogDescription>
          {open && <img src={getPhoto(open.photo).src} alt={open.caption} />}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
