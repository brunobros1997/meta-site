import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import {
  StatusPage,
  primaryActionClass,
  secondaryActionClass,
} from "@/components/layout/status-page";
import { Tracking } from "@/components/layout/tracking";
import { siteConfig } from "@/config/site";
import { startMotion } from "@/lib/motion";
import appCss from "@/styles/index.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: siteConfig.name },
      { name: "theme-color", content: "#292b2e" },
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:locale", content: "pt_BR" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: Root,
  notFoundComponent: NotFound,
  errorComponent: RouteError,
});

function Root() {
  useEffect(startMotion, []);
  return (
    <>
      <Outlet />
      <Tracking />
    </>
  );
}

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <StatusPage
      title={
        <>
          <h1 className="text-7xl font-bold text-foreground">404</h1>
          <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        </>
      }
      description="A página que você procura não existe ou foi movida."
    >
      <Link to="/" className={primaryActionClass}>
        Voltar ao início
      </Link>
    </StatusPage>
  );
}

function RouteError({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <StatusPage
      title={
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Não foi possível carregar a página
        </h1>
      }
      description="Algo deu errado. Tente recarregar ou volte para o início."
    >
      <button
        className={primaryActionClass}
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Tentar novamente
      </button>
      <a href="/" className={secondaryActionClass}>
        Voltar ao início
      </a>
    </StatusPage>
  );
}
