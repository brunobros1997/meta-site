import type { ReactNode } from "react";

import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { getHeroCrop, getPhoto, type PhotoName } from "@/content/images";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text: string;
  cta: string;
  product?: string | undefined;
  photo: PhotoName;
  position?: string;
};

/** Abertura das páginas: foto, promessa e botão do WhatsApp. */
export function Hero(props: Props) {
  const photo = getPhoto(props.photo);
  const crop = getHeroCrop(props.photo);
  return (
    <section className="hero">
      <picture>
        {crop && <source media="(max-width: 959px)" srcSet={crop} />}
        <img
          className="bg"
          src={photo.src}
          srcSet={photo.srcSet || undefined}
          sizes="(min-width: 1440px) 47vw, (min-width: 960px) 62vw, 100vw"
          width={photo.width}
          height={photo.height}
          alt=""
          fetchPriority="high"
          style={{ objectPosition: props.position }}
        />
      </picture>
      <div className="wrap">
        <div className="copy">
          <p className="eyebrow">{props.eyebrow}</p>
          <h1>{props.title}</h1>
          <p className="lead">{props.text}</p>
          <div className="actions">
            <WhatsAppLink product={props.product}>{props.cta}</WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
