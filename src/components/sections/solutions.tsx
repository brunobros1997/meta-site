import { QuoteButton } from "@/components/contact/quote-button";
import { products } from "@/content/home";
import { SectionHeading } from "./section-heading";

export function Solutions() {
  return (
    <section className="section" id="solucoes" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHeading
          id="solutions-title"
          eyebrow="ESTRUTURAS E PROJETOS"
          title="Soluções para sua armazenagem"
        >
          Da organização de produtos à armazenagem de cargas paletizadas. A solução certa começa
          pela sua necessidade.
        </SectionHeading>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product" key={product.title}>
              <div className="product-media">
                <img
                  className="product-image"
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  width={1200}
                  height={912}
                />
              </div>
              <div className="product-title">
                <span className="product-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{product.title}</h3>
              </div>
              <p className="product-description">{product.description}</p>
              <QuoteButton variant="industrialLink" product={product.title}>
                {product.cta}
              </QuoteButton>
            </article>
          ))}
        </div>
        <p className="image-disclaimer">
          Imagens ilustrativas das soluções. A configuração das estruturas é definida conforme cada
          necessidade.
        </p>
      </div>
    </section>
  );
}
