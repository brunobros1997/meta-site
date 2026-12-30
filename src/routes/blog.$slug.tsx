import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { PostCard } from "@/components/blog/post-card";
import { Closing } from "@/components/contact/closing";
import { WhatsAppLink } from "@/components/contact/whatsapp-link";
import { PageLayout } from "@/components/layout/page-layout";
import { Heading, Section } from "@/components/layout/section";
import { siteConfig } from "@/config/site";
import { formatDate, getPost, posts } from "@/lib/blog";
import { absoluteUrl, pageHead } from "@/lib/seo";

const productNames = {
  "porta-pallet": "Porta Pallet",
  "mini-porta-pallet": "Mini Porta Pallet",
} as const;

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { slug: post.slug };
  },
  head: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) return {};
    return pageHead({
      title: `${post.title} | ${siteConfig.name}`,
      description: post.summary,
      path: `/blog/${post.slug}/`,
      type: "article",
      jsonLd: {
        "@type": "Article",
        headline: post.title,
        description: post.summary,
        datePublished: post.date,
        image: absoluteUrl(post.cover.src),
        author: { "@type": "Organization", name: siteConfig.name },
      },
    });
  },
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const post = getPost(slug);
  if (!post) return null;
  const product = productNames[post.product];
  const others = posts.filter((other) => other.slug !== slug).slice(0, 2);

  return (
    <PageLayout key={slug} product={product}>
      <article>
        <header className="cab">
          <div className="wrap">
            <Link className="volta" to="/blog/">
              ← Blog
            </Link>
            <h1>{post.title}</h1>
            <p className="lead">{post.summary}</p>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </div>
        </header>
        <div className="wrap corpo">
          <figure>
            <img
              src={post.cover.src}
              srcSet={post.cover.srcSet || undefined}
              sizes="(min-width: 960px) 980px, 100vw"
              alt=""
            />
          </figure>
          <div className="texto">
            {/* O texto vem dos arquivos do próprio repositório, não de visitantes. */}
            <div dangerouslySetInnerHTML={{ __html: post.html }} />
            <aside>
              <h3>Precisa de um {product.toLowerCase()}?</h3>
              <p>Conte o que vai armazenar e receba uma orientação.</p>
              <WhatsAppLink className="btn" product={product}>
                Falar no WhatsApp
              </WhatsAppLink>
              <Link className="aside-link" to={`/${post.product}/`}>
                Conhecer o {product}
              </Link>
            </aside>
          </div>
        </div>
      </article>
      {others.length > 0 && (
        <Section tone="soft">
          <Heading title="Continue lendo" />
          <div className="posts dois">
            {others.map((other) => (
              <PostCard key={other.slug} post={other} />
            ))}
          </div>
        </Section>
      )}
      <Closing
        title="Peça seu orçamento"
        text="Conte o que vai armazenar e receba uma orientação."
        product={product}
      />
    </PageLayout>
  );
}
