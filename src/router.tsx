import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Cada página é uma pasta com index.html; a barra no final evita um redirecionamento do servidor.
    trailingSlash: "always",
  });
