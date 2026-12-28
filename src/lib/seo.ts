import { siteConfig } from "@/config/site";

/**
 * Converte um caminho em URL absoluta usando `siteConfig.url`.
 * Retorna null enquanto a URL do site não estiver configurada (as tags são omitidas).
 */
export function absoluteUrl(path: string, baseUrl: string = siteConfig.url): string | null {
  if (!baseUrl) return null;
  return new URL(path, baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`).toString();
}

type PageSeo = {
  title: string;
  description: string;
  /** Caminho com barra no final, ex.: "/porta-pallet/". */
  path: string;
  type?: "website" | "article";
  /** Dados estruturados (schema.org) da página. */
  jsonLd?: Record<string, unknown>;
};

/** Título, descrição, canonical e compartilhamento de uma página. */
export function pageHead({ title, description, path, type = "website", jsonLd }: PageSeo) {
  const url = absoluteUrl(path);
  const image = absoluteUrl("/compartilhar.jpg");
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      ...(url ? [{ property: "og:url", content: url }] : []),
      ...(image
        ? [
            { property: "og:image", content: image },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
          ]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
    scripts: jsonLd
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({ "@context": "https://schema.org", ...jsonLd }),
          },
        ]
      : [],
  };
}
