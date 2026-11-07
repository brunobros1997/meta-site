import { Brand } from "@/components/brand/brand";
import { QuoteButton } from "@/components/contact/quote-button";
import { siteConfig } from "@/config/site";
import { navLinks } from "@/content/home";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>
              Porta pallets, mini porta pallets, mezaninos e soluções para uma armazenagem mais
              eficiente.
            </p>
          </div>
          <div>
            <h2 className="footer-title">NAVEGAÇÃO</h2>
            <nav className="footer-links" aria-label="Navegação do rodapé">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-contact">
            <h2 className="footer-title">FALE COM A OTIMIZA</h2>
            {siteConfig.phone && (
              <p>
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>{siteConfig.phone}</a>
              </p>
            )}
            {siteConfig.email && (
              <p>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            )}
            {siteConfig.commercialInfo && <p>{siteConfig.commercialInfo}</p>}
            {!siteConfig.whatsappNumber && <p>Contato comercial em breve.</p>}
            <QuoteButton variant="industrialLink" icon="whatsapp">
              WHATSAPP
            </QuoteButton>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </span>
          <span>
            {siteConfig.cnpj
              ? `CNPJ ${siteConfig.cnpj}`
              : "Estruturas de armazenagem. Organização para sua operação."}
          </span>
        </div>
      </div>
    </footer>
  );
}
