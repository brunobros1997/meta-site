import { useState } from "react";
import { Link } from "@tanstack/react-router";

import logo from "@/assets/brand/logo-cabecalho.svg";
import { QuoteButton } from "@/components/contact/quote-button";
import { siteConfig } from "@/config/site";
import { navLinks } from "@/content/navigation";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <div className="wrap">
        <Link className="logo" to="/">
          <img src={logo} alt={siteConfig.name} width="88" height="44" />
        </Link>
        <nav id="menu" className={open ? "main-nav open" : "main-nav"} aria-label="Principal">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <QuoteButton className="btn orc">Orçamento</QuoteButton>
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
