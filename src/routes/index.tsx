import { createFileRoute } from "@tanstack/react-router";

import { WhatsAppFloat } from "@/components/contact/whatsapp-float";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Clients } from "@/components/sections/clients";
import { Differentials } from "@/components/sections/differentials";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Solutions } from "@/components/sections/solutions";
import { Specialties } from "@/components/sections/specialties";
import { seo } from "@/content/home";
import { absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const pageUrl = absoluteUrl("/");
    const imageUrl = absoluteUrl(seo.ogImage);
    return {
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        { property: "og:title", content: seo.ogTitle },
        { property: "og:description", content: seo.ogDescription },
        { property: "og:type", content: "website" },
        ...(pageUrl ? [{ property: "og:url", content: pageUrl }] : []),
        ...(imageUrl ? [{ property: "og:image", content: imageUrl }] : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: pageUrl ? [{ rel: "canonical", href: pageUrl }] : [],
    };
  },
  component: HomePage,
});

/** Página inicial: cada seção é um componente em `src/components/sections`. */
function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Specialties />
        <Solutions />
        <Differentials />
        <Projects />
        <Clients />
        <Process />
        <FinalCta />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
