import { createFileRoute } from "@tanstack/react-router";

import { PostCard } from "@/components/blog/post-card";
import { QuoteForm } from "@/components/contact/quote-form";
import { PageLayout } from "@/components/layout/page-layout";
import { Section } from "@/components/layout/section";
import { posts } from "@/lib/blog";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead({
      title: "Blog | Meta Porta Pallet",
      description:
        "Orientações para escolher a estrutura, planejar o espaço e organizar o estoque.",
      path: "/blog/",
    }),
  component: BlogPage,
});

function BlogPage() {
  const [latest, ...others] = posts;
  return (
    <PageLayout>
      <section className="cab">
        <div className="wrap">
          <p className="eyebrow">BLOG</p>
          <h1>
            Armazenagem <span>sem complicação.</span>
          </h1>
          <p className="lead">
            Orientações para escolher a estrutura, planejar o espaço e organizar o estoque.
          </p>
        </div>
      </section>
      <Section>
        {latest && <PostCard post={latest} big />}
        <div className="posts dois">
          {others.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Section>
      <QuoteForm title="Ficou com alguma dúvida?" text="Conte o seu caso e peça uma orientação." />
    </PageLayout>
  );
}
