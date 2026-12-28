import { Link } from "@tanstack/react-router";

import { Arrow } from "@/components/layout/section";
import type { Post } from "@/lib/blog";

export function PostCard({ post, big = false }: { post: Post; big?: boolean }) {
  return (
    <article className={big ? "post big" : "post"}>
      <Link to="/blog/$slug/" params={{ slug: post.slug }}>
        <img
          src={post.cover.src}
          srcSet={post.cover.srcSet || undefined}
          sizes={big ? "(min-width: 960px) 640px, 100vw" : "(min-width: 700px) 390px, 100vw"}
          alt=""
          loading="lazy"
        />
        <div>
          <small>{post.category}</small>
          <h3>{post.title}</h3>
          <p>{post.summary}</p>
          <b>
            Ler artigo <Arrow />
          </b>
        </div>
      </Link>
    </article>
  );
}
