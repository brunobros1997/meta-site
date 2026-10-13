import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Boxes, Layers3, Ruler, Warehouse, MessagesSquare, PencilRuler, Expand, Settings2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/brand";
import { QuoteButton } from "@/components/quote-button";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { siteConfig } from "@/lib/site-config";
import hero from "@/assets/warehouse-hero.jpg";
import pallet from "@/assets/pallet-racks.jpg";
import mini from "@/assets/mini-racks.jpg";
import project from "@/assets/storage-project.jpg";
import mezzanine from "@/assets/mezzanine-racks.jpg";
import detail from "@/assets/rack-detail.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Otimiza Porta Pallet | Porta Pallets, Mezaninos e Projetos de Armazenagem" },
    { name: "description", content: "Porta pallets, mini porta pallets, mezaninos e projetos de armazenagem para organizar sua operação e aproveitar seu espaço. Solicite uma proposta à Otimiza Porta Pallet." },
    { property: "og:title", content: "Otimiza Porta Pallet — Soluções de Armazenagem" },
    { property: "og:description", content: "Estruturas porta pallets, mini porta pallets e projetos planejados para as necessidades da sua operação. Entre em contato e solicite um orçamento." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const products = [
  { number: "01", title: "Porta Pallet", image: pallet, alt: "Imagem ilustrativa de porta pallets com montantes, longarinas e cargas paletizadas em um galpão", description: "Soluções de armazenagem vertical para organizar estoques, aproveitar o espaço disponível e facilitar o acesso às mercadorias.", cta: "ORÇAR PORTA PALLET" },
  { number: "02", title: "Mini Porta Pallet", image: mini, alt: "Imagem ilustrativa de mini porta pallets com caixas e pequenos produtos em prateleiras para acesso manual", description: "Estruturas para organizar produtos, caixas e mercadorias com acesso prático e melhor aproveitamento do espaço.", cta: "ORÇAR MINI PORTA PALLET" },
  { number: "03", title: "Mezanino", image: mezzanine, alt: "Imagem ilustrativa de mezanino industrial com estrutura metálica, escada e porta pallets instalados no pavimento inferior", description: "Estruturas mezanino que multiplicam a área útil do galpão, aproveitando a altura do pé-direito para ampliar o espaço de armazenagem ou de trabalho.", cta: "ORÇAR MEZANINO" },
  { number: "04", title: "Soluções de Armazenagem", image: project, alt: "Representação tridimensional ilustrativa de um layout de armazenagem com corredores e estruturas porta pallets", description: "Projetos de armazenagem planejados conforme o espaço disponível, as características da operação e as necessidades do seu negócio.", cta: "SOLICITAR PROJETO" },
];
const advantages = [
  { icon: MessagesSquare, title: "Atendimento consultivo", text: "Entendemos sua necessidade antes de recomendar uma solução." },
  { icon: PencilRuler, title: "Orientação técnica", text: "Auxiliamos na escolha das estruturas adequadas ao seu projeto." },
  { icon: Settings2, title: "Soluções personalizadas", text: "Consideramos o espaço, as mercadorias e a dinâmica da sua operação." },
  { icon: Expand, title: "Aproveitamento do espaço", text: "Buscamos uma organização de estoque mais eficiente para seu negócio." },
];
const steps = ["Entendimento da necessidade.", "Levantamento das informações do espaço e da operação.", "Definição da solução e elaboração da proposta.", "Alinhamento do fornecimento e das próximas etapas conforme o escopo contratado."];
const navLinks = [{ href: "#solucoes", label: "Soluções" }, { href: "#projetos", label: "Projetos" }, { href: "#contato", label: "Contato" }];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <header className="site-header" id="inicio">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navLinks.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}
          <QuoteButton />
        </nav>
        <Button variant="ghost" size="icon" className="mobile-menu-toggle" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
      {menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação móvel">
        {navLinks.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
        <QuoteButton />
      </nav>}
    </header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-photo" src={hero} alt="Galpão com estruturas porta pallets, longarinas laranja e mercadorias armazenadas — imagem ilustrativa" width={1920} height={1024} fetchPriority="high" />
        <div className="container hero-inner">
          <p className="eyebrow">INTELIGÊNCIA EM ARMAZENAGEM</p>
          <h1 id="hero-title">Estruturas de armazenagem<br /> para uma operação<br /> <span>mais eficiente.</span></h1>
          <p className="hero-description"><strong>Porta pallets, mini porta pallets, mezaninos e soluções de armazenagem</strong> desenvolvidos para aproveitar melhor seu espaço e organizar sua operação.</p>
          <div className="hero-actions">
            <QuoteButton />
            <Button asChild variant="industrialOutline"><a href="#solucoes">CONHECER SOLUÇÕES<ArrowDown aria-hidden="true" /></a></Button>
          </div>
        </div>
        <span className="photo-caption">Imagem ilustrativa</span>
      </section>
      <div className="specialties">
        <div className="container specialties-inner">
          <span className="specialty"><Layers3 aria-hidden="true" />Porta pallets</span>
          <span className="specialty"><Boxes aria-hidden="true" />Mini porta pallets</span>
          <span className="specialty"><Warehouse aria-hidden="true" />Mezaninos</span>
          <span className="specialty"><Ruler aria-hidden="true" />Soluções de armazenagem</span>
          <span className="specialties-note">ESTRUTURAS QUE ORGANIZAM. SOLUÇÕES QUE OTIMIZAM.</span>
        </div>
      </div>
      <section className="section" id="solucoes" aria-labelledby="solutions-title">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">ESTRUTURAS E PROJETOS</p><h2 id="solutions-title">Soluções para sua armazenagem</h2></div>
            <p>Da organização de produtos à armazenagem de cargas paletizadas. A solução certa começa pela sua necessidade.</p>
          </div>
          <div className="product-grid">
            {products.map(item => <article className="product" key={item.number}>
              <div className="product-media"><img className="product-image" src={item.image} alt={item.alt} loading="lazy" width={1200} height={912} /></div>
              <div className="product-title"><span className="product-number">{item.number}</span><h3>{item.title}</h3></div>
              <p className="product-description">{item.description}</p>
              <QuoteButton variant="industrialLink" product={item.title}>{item.cta}</QuoteButton>
            </article>)}
          </div>
          <p className="image-disclaimer">Imagens ilustrativas das soluções. A configuração das estruturas é definida conforme cada necessidade.</p>
        </div>
      </section>
      <section className="section differentials" aria-labelledby="advantages-title">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">UM OLHAR TÉCNICO PARA SUA OPERAÇÃO</p><h2 id="advantages-title">Mais do que estruturas.<br />Soluções para sua operação.</h2></div>
            <p>Espaço, produtos e rotina de trabalho.<br />Cada detalhe importa na escolha da estrutura.</p>
          </div>
          <div className="differential-grid">{advantages.map(({ icon: Icon, title, text }) => <article key={title} className="differential"><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="section" id="projetos" aria-labelledby="projects-title">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">PLANEJAMENTO QUE FAZ A DIFERENÇA</p><h2 id="projects-title">Soluções planejadas<br />para cada espaço.</h2></div>
            <p>Cada operação possui necessidades específicas. Conheça as possibilidades e solicite uma proposta adequada à sua necessidade.</p>
          </div>
          <div className="project-gallery">
            <figure className="gallery-figure"><img src={project} alt="Estudo ilustrativo de layout tridimensional de um galpão com corredores de armazenagem" loading="lazy" width={1200} height={912} /><figcaption>Planejamento do espaço<span>VISUALIZAÇÃO 3D ILUSTRATIVA</span></figcaption></figure>
            <figure className="gallery-figure"><img src={detail} alt="Detalhe ilustrativo de montantes metálicos e longarinas de uma estrutura porta pallet" loading="lazy" width={700} height={800} /><figcaption>Estruturas e detalhes<span>IMAGEM ILUSTRATIVA</span></figcaption></figure>
          </div>
          <p className="image-disclaimer">Referências ilustrativas de configuração e estrutura. Não representam projetos executados pela Otimiza.</p>
        </div>
      </section>
      {siteConfig.clients.length > 0 && <section className="section clients-section" aria-labelledby="clients-title">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">QUEM JÁ CONTOU COM A OTIMIZA</p><h2 id="clients-title">Clientes atendidos</h2></div>
            <p>Empresas que já organizaram sua armazenagem com a Otimiza Porta Pallet.</p>
          </div>
          <ul className="clients-grid">{siteConfig.clients.map(client => <li key={client}>{client}</li>)}</ul>
        </div>
      </section>}
      <section className="section process-section" aria-labelledby="process-title">
        <div className="container process-inner">
          <p className="eyebrow">DO PRIMEIRO CONTATO À PROPOSTA</p><h2 id="process-title">Como funciona o atendimento</h2>
          <div className="process-grid">{steps.map((step, index) => <article key={step}><div className="process-number">0{index + 1}</div><h3>{step}</h3></article>)}</div>
        </div>
      </section>
      <section className="final-cta" id="contato" aria-labelledby="contact-title">
        <div className="container cta-inner">
          <div><p className="eyebrow">O PRÓXIMO PASSO COMEÇA AQUI</p><h2 id="contact-title">Vamos encontrar a solução ideal para sua armazenagem?</h2></div>
          <div className="cta-aside"><p>Entre em contato com a Otimiza Porta Pallet e apresente sua necessidade. Nossa equipe poderá orientar você sobre os próximos passos para desenvolver uma proposta.</p><QuoteButton icon="whatsapp">SOLICITAR ORÇAMENTO PELO WHATSAPP</QuoteButton></div>
        </div>
      </section>
    </main>
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand"><Brand /><p>Porta pallets, mini porta pallets, mezaninos e soluções para uma armazenagem mais eficiente.</p></div>
          <div><h2 className="footer-title">NAVEGAÇÃO</h2><nav className="footer-links" aria-label="Navegação do rodapé">{navLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav></div>
          <div className="footer-contact"><h2 className="footer-title">FALE COM A OTIMIZA</h2>{siteConfig.phone && <p><a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>{siteConfig.phone}</a></p>}{siteConfig.email && <p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>}{siteConfig.commercialInfo && <p>{siteConfig.commercialInfo}</p>}<p>{!siteConfig.whatsappNumber && "Contato comercial em breve."}</p><QuoteButton variant="industrialLink" icon="whatsapp">WHATSAPP</QuoteButton></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Otimiza Porta Pallet. Todos os direitos reservados.</span><span>{siteConfig.cnpj ? `CNPJ ${siteConfig.cnpj}` : "Estruturas de armazenagem. Organização para sua operação."}</span></div>
      </div>
    </footer>
    <WhatsAppFloat />
  </>;
}
