import type { ReactNode } from "react";

import { QuoteButton } from "@/components/contact/quote-button";
import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { Arrow } from "@/components/layout/section";
import { getPhoto, type PhotoName } from "@/content/images";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text: string;
  cta: string;
  product: string;
  photo: PhotoName;
  /** Recorte próprio para o celular. */
  mobilePhoto?: PhotoName;
  /** Foto larga, que ocupa a faixa inteira no computador. */
  wide?: boolean;
  position?: string;
  /** Mostra o aviso "Imagem ilustrativa". */
  illustrative?: boolean;
};

/** Abertura das páginas: foto, promessa e botões de orçamento e WhatsApp. */
export function Hero(props: Props) {
  const photo = getPhoto(props.photo);
  const mobile = props.mobilePhoto && getPhoto(props.mobilePhoto);
  return (
    <section className="hero">
      <picture>
        {mobile && (
          <source
            media="(max-width: 959px)"
            srcSet={mobile.srcSet}
            sizes="100vw"
            width={mobile.width}
            height={mobile.height}
          />
        )}
        <img
          className={props.wide ? "bg bg-wide" : "bg"}
          src={photo.src}
          srcSet={photo.srcSet || undefined}
          sizes={props.wide ? "100vw" : "(min-width: 1440px) 47vw, (min-width: 960px) 62vw, 100vw"}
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
            <QuoteButton product={props.product}>
              {props.cta} <Arrow />
            </QuoteButton>
            <WhatsAppLink product={props.product}>Chamar no WhatsApp</WhatsAppLink>
          </div>
        </div>
      </div>
      {props.illustrative && <small className="cap">Imagem ilustrativa</small>}
    </section>
  );
}
