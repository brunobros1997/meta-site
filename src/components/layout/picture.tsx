import { getPhoto, type PhotoName } from "@/content/images";

type Props = { name: PhotoName; alt: string; sizes?: string | undefined };

/** Foto do site: carrega o arquivo menor no celular e só quando estiver perto da tela. */
export function Picture({
  name,
  alt,
  sizes = "(min-width: 960px) 560px, (min-width: 700px) 50vw, 100vw",
}: Props) {
  const photo = getPhoto(name);
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet || undefined}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
