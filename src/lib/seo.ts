import { siteConfig } from "@/config/site";

/**
 * Converte um caminho em URL absoluta usando `siteConfig.url`.
 * Retorna null enquanto a URL do site não estiver configurada (as tags são omitidas).
 */
export function absoluteUrl(path: string, baseUrl: string = siteConfig.url): string | null {
  if (!baseUrl) return null;
  return new URL(path, baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`).toString();
}
