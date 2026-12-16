/** Keep the reading position semantic while the frame follows pointer and keyboard focus. */
export function setupNavigation(signal: AbortSignal) {
  const options = { signal };
  const nav = document.querySelector<HTMLElement>(".desktop-nav")!;
  const links = Array.from(
    nav.querySelectorAll<HTMLAnchorElement>("a[data-bay]"),
  );
  const mobile = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(".menu-dialog [data-bay]"),
  );
  const stops = links.map((link) =>
    document.getElementById(link.hash.slice(1)),
  );
  const edge = nav.querySelector<SVGPathElement>(".marker-edge")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let current = -1;
  let pointer = -1;
  let keyboard = -1;
  let drawn = -1;
  let trace: Animation | undefined;

  function placeFrame() {
    const next = keyboard >= 0 ? keyboard : pointer >= 0 ? pointer : current;
    nav.dataset.visible = String(next >= 0);
    if (next === drawn) return;
    drawn = next;
    trace?.cancel();
    if (next < 0) return;
    nav.style.setProperty("--marker-index", String(next));
    if (!reduced.matches && keyboard < 0 && nav.getClientRects().length) {
      trace = edge.animate(
        [
          { strokeDasharray: "1", strokeDashoffset: ".92" },
          { strokeDasharray: "1", strokeDashoffset: "0" },
        ],
        { duration: 420, easing: "cubic-bezier(.22,.7,.25,1)" },
      );
    }
  }

  links.forEach((link, index) => {
    link.addEventListener(
      "pointerenter",
      (event) => {
        if (event.pointerType === "touch") return;
        pointer = index;
        keyboard = -1;
        placeFrame();
      },
      options,
    );
    link.addEventListener(
      "focus",
      () => {
        keyboard = link.matches(":focus-visible") ? index : -1;
        placeFrame();
      },
      options,
    );
  });
  nav.addEventListener(
    "pointerleave",
    () => {
      pointer = -1;
      placeFrame();
    },
    options,
  );
  nav.addEventListener(
    "focusout",
    (event) => {
      if (
        event.relatedTarget instanceof Node &&
        nav.contains(event.relatedTarget)
      )
        return;
      keyboard = -1;
      placeFrame();
    },
    options,
  );
  reduced.addEventListener("change", () => trace?.cancel(), options);
  signal.addEventListener("abort", () => trace?.cancel(), { once: true });

  return function updateReadingPosition(height: number) {
    // Each named destination also covers its following editorial sections.
    let next = -1;
    stops.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= height * 0.4)
        next = index;
    });
    if (next === current) return;
    current = next;
    for (const link of [...links, ...mobile]) {
      if (Number(link.dataset.bay) === current)
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    placeFrame();
  };
}
