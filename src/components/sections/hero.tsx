import { ArrowDown } from "lucide-react";

import { QuoteButton } from "@/components/contact/quote-button";
import { Button } from "@/components/ui/button";
import { hero } from "@/content/home";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero-photo"
        src={hero.image.src}
        alt={hero.image.alt}
        width={hero.image.width}
        height={hero.image.height}
        fetchPriority="high"
      />
      <div className="container hero-inner">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title">
          Estruturas de armazenagem
          <br /> para uma operação
          <br /> <span>mais eficiente.</span>
        </h1>
        <p className="hero-description">
          <strong>Porta pallets, mini porta pallets, mezaninos e soluções de armazenagem</strong>{" "}
          desenvolvidos para aproveitar melhor seu espaço e organizar sua operação.
        </p>
        <div className="hero-actions">
          <QuoteButton />
          <Button asChild variant="industrialOutline">
            <a href="#solucoes">
              CONHECER SOLUÇÕES
              <ArrowDown aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
      <span className="photo-caption">Imagem ilustrativa</span>
    </section>
  );
}
