import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

import { siteConfig } from "./src/config/site";

// O site é gerado como HTML estático (pré-renderizado) em dist/client,
// pronto para ser enviado a qualquer hospedagem comum (ex.: public_html da Hostinger).
export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // As páginas são encontradas pelos links, sempre com barra no final.
      prerender: { enabled: true, crawlLinks: true, autoStaticPathsDiscovery: false },
      // Link para um trecho da página não é outra página: fica fora do sitemap.
      pages: [{ path: "/" }, { path: "/porta-pallet/#mezanino", sitemap: { exclude: true } }],
      sitemap: { enabled: true, host: siteConfig.url },
    }),
    viteReact(),
  ],
});
