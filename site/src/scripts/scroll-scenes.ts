const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** Map the native scroll position to independent, reversible photographic movements. */
export function createScrollScenes(signal: AbortSignal) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const figures = document.querySelectorAll<HTMLElement>(
    "[data-scroll-figure]",
  );
  const depthScenes = document.querySelectorAll<HTMLElement>("[data-depth]");
  const plates = Array.from(
    document.querySelectorAll<HTMLElement>("[data-folio-plate]"),
  );
  const markers = Array.from(
    document.querySelectorAll<HTMLElement>("[data-folio-marker]"),
  );
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("[data-folio-link]"),
  );
  const track = document.querySelector<HTMLElement>(".folio-plates");
  const mast = document.querySelector<HTMLElement>(".masthead");
  const hero = document.querySelector<HTMLElement>(".atelier");
  const heroMedia = hero?.querySelector<HTMLElement>(".hero-media");
  const folio = document.querySelector<HTMLElement>(".project-folio");
  const active = new Set<HTMLElement>();
  let lastIndex = -1;
  let lastHeight = innerHeight;

  function update(height: number) {
    lastHeight = height;
    if (hero && heroMedia && active.has(hero) && !reduced.matches) {
      // On phones the photograph ends well before the copy does.
      const travel = clamp(scrollY / Math.max(heroMedia.offsetHeight, 1));
      hero.style.setProperty("--departure", travel.toFixed(4));
    }
    for (const figure of figures) {
      if (!active.has(figure) || reduced.matches) continue;
      const rect = figure.getBoundingClientRect();
      figure.style.setProperty(
        "--phase",
        String(clamp((height - rect.top) / (height + rect.height))),
      );
    }
    // Scroll controls the framing, independently of the film's playback clock.
    for (const scene of depthScenes) {
      if (!active.has(scene) || reduced.matches) continue;
      const rect = scene.getBoundingClientRect();
      const phase = clamp((height - rect.top) / (height + rect.height));
      scene.style.setProperty("--depth", phase.toFixed(4));
    }
    if (!folio || !active.has(folio)) return;
    const tops = markers.map((marker) => marker.getBoundingClientRect().top);
    const pin = (mast?.offsetHeight ?? 70) + 35;
    let current = 0;
    for (let i = 0; i < plates.length; i++) {
      const plate = plates[i];
      if (tops[i] < height * 0.48) current = i;
      if (reduced.matches) continue;
      const size = plate.offsetHeight;
      const cover =
        i + 1 < plates.length ? clamp(1 - (tops[i + 1] - pin) / size) : 0;
      plate.style.setProperty("--covered", String(cover));
      plate.style.setProperty(
        "--unfold",
        String(clamp((tops[i] / height - 0.35) / 0.64)),
      );
      plate.style.setProperty(
        "--image-travel",
        String(clamp((height - tops[i]) / (height + size))),
      );
    }
    if (current !== lastIndex) {
      links.forEach((link, i) => {
        if (i === current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      lastIndex = current;
    }
  }

  const visibility = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) active.add(el);
        else active.delete(el);
      }
      update(lastHeight);
    },
    { rootMargin: "80px 0px" },
  );
  for (const el of [hero, folio, ...figures, ...depthScenes]) if (el) visibility.observe(el);
  track?.classList.add("is-enhanced");

  // A keyboard user tabbing back through a stack should see the focused photograph.
  plates.forEach((plate, i) =>
    plate.addEventListener(
      "focusin",
      () => {
        if (
          !plate.matches(":has(:focus-visible)") ||
          getComputedStyle(plate).position !== "sticky"
        )
          return;
        const next = markers[i + 1]?.getBoundingClientRect();
        if (next && next.top < innerHeight * 0.55)
          markers[i].scrollIntoView({ block: "start", behavior: "instant" });
      },
      { signal },
    ),
  );

  const arrival = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const repeat = entry.target.getAttribute("data-arrival") === "repeat";
        if (entry.isIntersecting) {
          entry.target.classList.add("enter-view");
          if (!repeat) arrival.unobserve(entry.target);
        } else if (repeat) {
          entry.target.classList.remove("enter-view");
        }
      }
    },
    { rootMargin: "0px 0px -56px", threshold: 0 },
  );
  document
    .querySelectorAll("[data-arrival], [data-arrival] + p")
    .forEach((el) => {
      el.classList.add("arrival-ready");
      arrival.observe(el);
    });
  signal.addEventListener(
    "abort",
    () => {
      visibility.disconnect();
      arrival.disconnect();
      active.clear();
    },
    { once: true },
  );
  return update;
}
