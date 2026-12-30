import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { getPhoto, type PhotoName } from "@/content/images";
import { Picture } from "./picture";

type Props = { photo: PhotoName; alt: string; sizes?: string | undefined };

/** Foto que abre inteira ao toque. */
export function ZoomPhoto({ photo, alt, sizes }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="zoom"
        aria-label={`Ampliar foto: ${alt}`}
        onClick={() => setOpen(true)}
      >
        <Picture name={photo} alt={alt} sizes={sizes} />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="photo-dialog">
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <DialogDescription className="sr-only">Foto ampliada</DialogDescription>
          <img src={getPhoto(photo).src} alt={alt} />
        </DialogContent>
      </Dialog>
    </>
  );
}
