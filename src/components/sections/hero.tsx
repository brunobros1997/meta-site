import { MapPin } from "lucide-react";
import type { ReactNode } from "react";

import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { region } from "@/config/site";
import { getHeroCrop, getPhoto, type PhotoName } from "@/content/images";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  /** Frase de apoio, logo abaixo do título. */
  subtitle?: string;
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
          {props.eyebrow && <p className="eyebrow">{props.eyebrow}</p>}
          <h1 className={props.subtitle ? "longo" : undefined}>{props.title}</h1>
          {props.subtitle && <p className="frase">{props.subtitle}</p>}
          <p className="lead">{props.text}</p>
          <div className="actions">
            <WhatsAppLink product={props.product}>{props.cta}</WhatsAppLink>
          </div>
          {region && (
            <p className="regiao">
              <MapPin aria-hidden="true" />
              <span>Atendemos {region}.</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
