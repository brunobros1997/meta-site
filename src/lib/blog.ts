import { marked } from "marked";

import { getPhoto, isPhotoName } from "@/content/images";

export type BlogProduct = "porta-pallet" | "mini-porta-pallet";

export type Post = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  /** Data no formato AAAA-MM-DD. */
  date: string;
  cover: { src: string; srcSet?: string };
  product: BlogProduct;
  html: string;
};

/** Lê um artigo: cabeçalho entre `---` e texto em Markdown. */
export function parsePost(slug: string, raw: string): Post {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(raw.replace(/^\uFEFF/, ""));
  if (!match) throw new Error(`Artigo "${slug}": falta o cabeçalho entre linhas ---`);
  const fields = new Map<string, string>();
  for (const line of (match[1] ?? "").split(/\r?\n/)) {
    const index = line.indexOf(":");
    if (index > 0) fields.set(line.slice(0, index).trim(), line.slice(index + 1).trim());
  }
  const field = (name: string) => {
    const value = fields.get(name);
    if (!value) throw new Error(`Artigo "${slug}": preencha o campo "${name}" no cabeçalho`);
    return value;
  };

  const date = field("data");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
    throw new Error(`Artigo "${slug}": a data deve estar no formato AAAA-MM-DD`);
  const product = field("produto");
  if (product !== "porta-pallet" && product !== "mini-porta-pallet")
    throw new Error(`Artigo "${slug}": produto deve ser porta-pallet ou mini-porta-pallet`);
  // A capa é o nome de uma foto do site ou um arquivo em public/blog, ex.: /blog/capa.jpg
  const cover = field("capa");
  if (!cover.startsWith("/") && !isPhotoName(cover))
    throw new Error(`Artigo "${slug}": a capa "${cover}" não existe`);

  return {
    slug,
    title: field("titulo"),
    summary: field("resumo"),
    category: field("categoria"),
    date,
    product,
    cover: isPhotoName(cover) ? getPhoto(cover) : { src: cover },
    html: marked.parse(match[2] ?? "", { async: false }),
  };
}

const files = import.meta.glob<string>("../content/blog/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

/** Artigos do blog, do mais novo para o mais antigo. */
export const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => parsePost(path.replace(/^.*\/(.+)\.md$/, "$1"), raw))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
