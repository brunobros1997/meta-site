import { Link } from "@tanstack/react-router";

import logo from "@/assets/brand/logo.svg";
import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { siteConfig } from "@/config/site";
import { navLinks } from "@/content/navigation";

export function SiteFooter() {
  const { name, whatsappLabel, email, cnpj, region, partners } = siteConfig;
  return (
    <footer className="site-footer">
      {partners.length > 0 && (
        <section className="parc wrap" aria-labelledby="parceiros">
          <h2 id="parceiros">Nossos parceiros</h2>
          <ul>
            {partners.map((partner) => {
              const image = <img src={partner.logo} alt={partner.name} loading="lazy" />;
              return (
                <li key={partner.name}>
                  {partner.url ? (
                    <a href={partner.url} target="_blank" rel="noopener noreferrer">
                      {image}
                    </a>
                  ) : (
                    image
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <div className="wrap cols">
        <div>
          <img
            className="footer-logo"
            src={logo}
            alt={name}
            width="160"
            height="72"
            loading="lazy"
          />
          <p>
            Porta pallets, mini porta pallets, mezaninos e soluções para uma armazenagem mais
            eficiente.
          </p>
        </div>
        <nav aria-label="Rodapé">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="fale">
          <WhatsAppLink className="link">{whatsappLabel}</WhatsAppLink>
          {email && <a href={`mailto:${email}`}>{email}</a>}
          {region && <p>{region}</p>}
          {cnpj && <p>CNPJ {cnpj}</p>}
        </div>
      </div>
    </footer>
  );
}
