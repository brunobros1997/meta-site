/**
 * Animações do site: marca os elementos com data-reveal e --progress; os estilos ficam em
 * `src/styles/movimento.css`. Com "reduzir movimento" ligado no aparelho, nada se mexe nem se esconde.
 */
const FADE =
  ".head, .titulo, .setas, .fecho .wrap > div, .outros article, .topo > .mais, .rack, .pedido, .faq, .folha, .numeros, .mande, .texto > aside, .split > div > .btn";
const MEDIA =
  ".prod, .pic, .foto, .post, .segs article, .aplica article, .gallery .zoom, .trilho figure";
const LINES = ".lista";
const PROGRESS = ".hero .bg, .pic:not(.plana), .lista";
const EASE = "cubic-bezier(0.22, 0.8, 0.3, 1)";

const inMain = (selector: string) =>
  document.querySelectorAll<HTMLElement>(`main :is(${selector})`);

/** Cabeçalho encolhido e balão do WhatsApp fora do topo da página. */
function markScroll() {
  document.querySelector(".top")?.toggleAttribute("data-scrolled", window.scrollY > 24);
  document.documentElement.toggleAttribute("data-topo", window.scrollY < 320);
}

/** Troca suave: usada ao mudar de página, de foto e de número. */
function settle(element: Element | null, y: number, duration: number) {
  element?.animate(
    [
      { opacity: 0, transform: `translateY(${y}px)` },
      { opacity: 1, transform: "none" },
    ],
    { duration, easing: EASE },
  );
}

let started = false;

/** Chamado uma vez, na abertura do site. Um observador acompanha as trocas de página. */
export function startMotion() {
  if (started) return;
  started = true;
  window.addEventListener("scroll", markScroll, { passive: true });
  markScroll();

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduced) return;

  const seen = new WeakSet<Element>();
  let tracked: HTMLElement[] = [];

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, boundingClientRect, target } of entries)
        if (isIntersecting || boundingClientRect.top < 0) show(target as HTMLElement);
    },
    { rootMargin: "0px 0px -6% 0px" },
  );
  function show(element: HTMLElement) {
    element.dataset["revealState"] = "shown";
    observer.unobserve(element);
  }

  function mark(selector: string, kind: "fade" | "media" | "lines") {
    for (const element of inMain(selector)) {
      if (seen.has(element)) continue;
      seen.add(element);
      element.dataset["reveal"] = kind;
      const { top, left } = element.getBoundingClientRect();
      // Só espera o que está abaixo da tela. O que já se vê, ou está fora pela lateral, fica como está.
      if (top <= window.innerHeight || left >= window.innerWidth) continue;
      // Itens lado a lado entram em sequência curta.
      let order = 0;
      let sibling = element.previousElementSibling;
      for (; sibling && order < 3; sibling = sibling.previousElementSibling)
        if (Math.abs(sibling.getBoundingClientRect().top - top) < 4) order++;
      element.style.setProperty("--order", String(order));
      element.dataset["revealState"] = "pending";
      observer.observe(element);
    }
  }

  let frame = 0;
  function update() {
    frame = 0;
    const boxes = tracked.map((element) => [element, element.getBoundingClientRect()] as const);
    for (const [element, { top, height }] of boxes) {
      const progress = (window.innerHeight - top) / (window.innerHeight + height);
      element.style.setProperty("--progress", Math.min(1, Math.max(0, progress)).toFixed(4));
    }
  }
  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };

  function scan() {
    mark(MEDIA, "media");
    mark(LINES, "lines");
    mark(FADE, "fade");
    tracked = [...inMain(PROGRESS)];
    schedule();
  }

  let heading = document.querySelector("main h1")?.textContent;
  let queued = false;
  new MutationObserver((changes) => {
    for (const { type, target } of changes) {
      if (type === "attributes" && (target as Element).closest(".pic"))
        settle(target as Element, 0, 260);
      if (type === "characterData" && target.parentElement?.matches(".conta output"))
        settle(target.parentElement, 6, 220);
    }
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const current = document.querySelector("main h1")?.textContent;
      if (heading !== current) {
        heading = current;
        settle(document.querySelector("main"), 10, 320);
      }
      scan();
      markScroll();
    });
  }).observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["src"],
  });

  // Ao trocar de página, a nova já começa no topo, em vez de a tela subir deslizando por ela.
  let restore = 0;
  const jump = () => {
    const { style } = document.documentElement;
    style.scrollBehavior = "auto";
    window.clearTimeout(restore);
    restore = window.setTimeout(() => (style.scrollBehavior = ""), 900);
  };
  document.addEventListener(
    "click",
    (event) => {
      if ((event.target as Element).closest?.('a[href^="/"]')) jump();
    },
    true,
  );
  window.addEventListener("popstate", jump);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("beforeprint", () =>
    document.querySelectorAll<HTMLElement>('[data-reveal-state="pending"]').forEach(show),
  );
  scan();
}
