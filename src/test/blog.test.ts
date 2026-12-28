import { describe, expect, it } from "vitest";

import { parsePost, posts } from "@/lib/blog";

const header = `titulo: Teste
resumo: Resumo
categoria: Dicas
data: 2026-01-02
capa: porta-pallet-pneus
produto: porta-pallet`;

describe("Blog", () => {
  it("lê todos os artigos da pasta, do mais novo para o mais antigo", () => {
    expect(posts.length).toBeGreaterThan(0);
    const dates = posts.map((post) => post.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("converte o texto em Markdown", () => {
    const post = parsePost("teste", `---\n${header}\n---\n\n## Título\n\nTexto.`);
    expect(post.title).toBe("Teste");
    expect(post.html).toContain("<h2>Título</h2>");
  });

  it("explica o que falta no cabeçalho", () => {
    const raw = `---\n${header.replace("resumo: Resumo\n", "")}\n---\nTexto`;
    expect(() => parsePost("teste", raw)).toThrow(/preencha o campo "resumo"/);
    expect(() => parsePost("teste", "Texto sem cabeçalho")).toThrow(/falta o cabeçalho/);
  });
});
