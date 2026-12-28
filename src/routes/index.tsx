import { Link, createFileRoute } from "@tanstack/react-router";

import { PostCard } from "@/components/blog/post-card";
import { QuoteForm } from "@/components/contact/quote-form";
import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { PageLayout } from "@/components/layout/page-layout";
import { Picture } from "@/components/layout/picture";
import { Arrow, Heading, ItemList, Section } from "@/components/layout/section";
import { Architect } from "@/components/sections/architect";
import { Hero } from "@/components/sections/hero";
import { Segments } from "@/components/sections/segments";
import { siteConfig } from "@/config/site";
import { advantages, seo } from "@/content/home";
import { posts } from "@/lib/blog";
import { absoluteUrl, pageHead } from "@/lib/seo";
import { UNDECIDED } from "@/lib/whatsapp";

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
      },
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <PageLayout>
      <Hero
        eyebrow="INTELIGÊNCIA EM ARMAZENAGEM"
        title={
          <>
            Estruturas de armazenagem para uma operação <span>mais eficiente.</span>
          </>
        }
        text="Porta pallets, mini porta pallets e mezaninos para aproveitar melhor seu espaço e organizar sua operação."
        cta="Solicitar orçamento"
        product={UNDECIDED}
        photo="galpao-porta-pallets"
        position="62% 50%"
        wide
        illustrative
      />
      <Section>
        <Heading
          eyebrow="ESCOLHA SUA SOLUÇÃO"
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
            <Picture name="projeto-layout-3d" alt="" sizes="104px" />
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
      <Section tone="dark">
        <div className="lado">
          <Heading
            eyebrow="UM OLHAR TÉCNICO PARA SUA OPERAÇÃO"
            title="Mais do que estruturas. Soluções para sua operação."
          />
          <ItemList items={advantages} />
        </div>
      </Section>
      <Architect />
      <Segments tone="soft" />
      <Section>
        <div className="topo">
          <Heading eyebrow="BLOG" title="Para comprar e organizar melhor" />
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
      <QuoteForm
        title="Vamos encontrar a solução ideal para sua armazenagem?"
        text="Conte o que precisa guardar e onde. Se ainda não souber qual estrutura usar, tudo bem."
      />
    </PageLayout>
  );
}
