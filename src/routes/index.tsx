import { Link, createFileRoute } from "@tanstack/react-router";

import { PostCard } from "@/components/blog/post-card";
import { Closing } from "@/components/contact/closing";
import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { PageLayout } from "@/components/layout/page-layout";
import { Picture } from "@/components/layout/picture";
import { Arrow, Heading, ItemList, Section } from "@/components/layout/section";
import { Architect } from "@/components/sections/architect";
import { Hero } from "@/components/sections/hero";
import { ProductLinks } from "@/components/sections/highlights";
import { Segments } from "@/components/sections/segments";
import { Works } from "@/components/sections/works";
import { siteConfig } from "@/config/site";
import { advantages, seo, works } from "@/content/home";
import { posts } from "@/lib/blog";
import { absoluteUrl, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      ...seo,
      path: "/",
      jsonLd: {
        "@type": "Organization",
        name: siteConfig.name,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/favicon.png"),
        email: siteConfig.email,
        telephone: `+${siteConfig.whatsappNumber}`,
        areaServed: siteConfig.cities.map((name) => ({ "@type": "City", name })),
      },
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <PageLayout>
      <Hero
        eyebrow="Inteligência em armazenagem"
        title={
          <>
            Estruturas de armazenagem para uma operação <span>mais eficiente.</span>
          </>
        }
        text="Porta pallets, mini porta pallets e mezaninos para aproveitar melhor seu espaço e organizar sua operação."
        cta="Solicitar orçamento"
        photo="porta-pallet-carregado"
        position="62% 50%"
      />
      <ProductLinks />
      <Section>
        <Heading
          eyebrow="Escolha sua solução"
          title="Como você movimenta sua mercadoria?"
          text="É isso que define a estrutura certa para o seu estoque."
        />
        <div className="escolha">
          <Link className="prod" to="/porta-pallet/">
            <Picture name="porta-pallet-corredor" alt="Corredor entre estruturas de porta pallet" />
            <div>
              <small>Com empilhadeira</small>
              <h3>Porta Pallet</h3>
              <p>Para cargas em paletes, guardadas em níveis.</p>
              <p className="ficha">2 a 12 m de altura, até 3.500 kg por par de longarinas</p>
              <b>
                Ver Porta Pallet <Arrow />
              </b>
            </div>
          </Link>
          <Link className="prod" to="/mini-porta-pallet/">
            <Picture name="mini-porta-pallet-montado" alt="Mini porta pallet montado em galpão" />
            <div>
              <small>Com as mãos</small>
              <h3>Mini Porta Pallet</h3>
              <p>Para caixas, peças e itens separados um a um.</p>
              <p className="ficha">1 a 3 m de altura, 250 ou 500 kg por nível</p>
              <b>
                Ver Mini Porta Pallet <Arrow />
              </b>
            </div>
          </Link>
        </div>
        <div className="outros">
          <article>
            <Picture name="mezanino-em-porta-pallet" alt="" sizes="104px" />
            <div>
              <h3>Mezanino</h3>
              <p>Um segundo andar montado na estrutura do próprio porta pallet.</p>
              <WhatsAppLink className="link" product="Mezanino">
                Pedir orçamento
              </WhatsAppLink>
            </div>
          </article>
          <article>
            <Picture name="projeto-desenho-corte" alt="" sizes="104px" />
            <div>
              <h3>Projeto de armazenagem</h3>
              <p>Layout planejado conforme o espaço e a operação.</p>
              <Link className="mais" to="/projetos/">
                Conhecer os projetos <Arrow />
              </Link>
            </div>
          </article>
        </div>
      </Section>
      <Works items={works} />
      <Section tone="dark">
        <div className="lado">
          <Heading
            eyebrow="Um olhar técnico para sua operação"
            title="Mais do que estruturas. Soluções para sua operação."
          />
          <ItemList items={advantages} />
        </div>
      </Section>
      <Architect />
      <Segments />
      <Section>
        <div className="topo">
          <Heading eyebrow="Blog" title="Para comprar e organizar melhor" />
          <Link className="mais" to="/blog/">
            Ver todos os artigos <Arrow />
          </Link>
        </div>
        <div className="posts">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Section>
      <Closing
        title="Vamos encontrar a solução ideal para sua armazenagem?"
        text="Conte o que precisa guardar e onde. Se ainda não souber qual estrutura usar, tudo bem."
      />
    </PageLayout>
  );
}
