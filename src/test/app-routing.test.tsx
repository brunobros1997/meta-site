import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { navLinks } from "@/content/navigation";
import { posts } from "@/lib/blog";
import { routeTree } from "@/routeTree.gen";

const router = createRouter({ routeTree });
const paths = [...navLinks.map((link) => link.to), ...posts.map((post) => `/blog/${post.slug}/`)];

describe("Rotas", () => {
  it.each(paths)("encontra a página %s", (path) => {
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
