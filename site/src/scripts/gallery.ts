type Slide = {
  src: string;
  srcset: string;
  alt: string;
  title: string;
  kind: string;
};
export function setupImages(signal: AbortSignal) {
  const opts = { signal };
  const hero = document.querySelector<HTMLElement>("[data-slides]");
  if (hero) {
    const slides: Slide[] = JSON.parse(hero.dataset.slides!);
    let at = 0;
    let animation: Animation | undefined;
    function change(offset: number) {
      at = (at + offset + slides.length) % slides.length;
      const slide = slides[at],
        img = hero!.querySelector("img")!;
      const avif = hero!.querySelector<HTMLSourceElement>(
        'source[type="image/avif"]',
      )!;
      avif.media = at === 0 ? "all" : "not all";
      hero!.dataset.motif = String(at);
      img.srcset = slide.srcset;
      img.src = slide.src;
      img.alt = slide.alt;
      hero!.querySelector(".hero-kind")!.textContent =
        slide.kind;
      hero!.querySelector(".frame-count strong")!.textContent = String(
        at + 1,
      ).padStart(2, "0");
      hero!.style.setProperty(
        "--amount",
        ((at + 1) / slides.length) * 100 + "%",
      );
      document.getElementById("hero-announcement")!.textContent =
        "Bild " +
        (at + 1) +
        " von " +
        slides.length +
        ". " +
        slide.kind +
        ", " +
        slide.title +
        ".";
      animation?.cancel();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        animation = img.animate(
          [
            { clipPath: "inset(0 0 0 16%)", opacity: 0.45 },
            { clipPath: "inset(0)", opacity: 1 },
          ],
          { duration: 420, easing: "cubic-bezier(.22,.7,.25,1)" },
        );
    }
    hero
      .querySelector(".next")!
      .addEventListener("click", () => change(1), opts);
    hero
      .querySelector(".prev")!
      .addEventListener("click", () => change(-1), opts);
    signal.addEventListener("abort", () => animation?.cancel(), { once: true });
  }
  const dialog = document.querySelector<HTMLDialogElement>(".lightbox");
  if (dialog) {
    const photos: (Slide & { category: string })[] = JSON.parse(
      dialog.dataset.photos!,
    );
    const img = dialog.querySelector<HTMLImageElement>(".lightbox-image")!;
    let at = 0,
      opener: HTMLElement | null = null;
    function show(i: number) {
      at = (i + photos.length) % photos.length;
      const p = photos[at];
      img.src = p.src;
      img.alt = p.alt;
      dialog!.querySelector(".lightbox-title")!.textContent = p.title;
      dialog!.querySelector(".lightbox-index")!.textContent =
        at + 1 + " / " + photos.length + " · " + p.category;
    }
    document
      .querySelectorAll<HTMLAnchorElement>("[data-gallery]")
      .forEach((a) =>
        a.addEventListener(
          "click",
          (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            opener = a;
            show(Number(a.dataset.gallery));
            dialog.showModal();
          },
          opts,
        ),
      );
    dialog
      .querySelector(".prev")!
      .addEventListener("click", () => show(at - 1), opts);
    dialog
      .querySelector(".next")!
      .addEventListener("click", () => show(at + 1), opts);
    dialog
      .querySelector(".close-lightbox")!
      .addEventListener("click", () => dialog.close(), opts);
    dialog.addEventListener(
      "close",
      () => opener?.focus({ preventScroll: true }),
      opts,
    );
    dialog.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          show(at + (e.key === "ArrowRight" ? 1 : -1));
        }
      },
      opts,
    );
    let x = 0,
      y = 0;
    img.addEventListener(
      "touchstart",
      (e) => {
        x = e.changedTouches[0].clientX;
        y = e.changedTouches[0].clientY;
      },
      { ...opts, passive: true },
    );
    img.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - x,
          dy = e.changedTouches[0].clientY - y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
          show(at + (dx < 0 ? 1 : -1));
      },
      { ...opts, passive: true },
    );
  }
  const compare = document.querySelector<HTMLInputElement>(
    ".compare-view input",
  );
  compare?.addEventListener(
    "input",
    () => {
      compare.parentElement!.style.setProperty("--split", compare.value + "%");
      compare.setAttribute("aria-valuetext", compare.value + " Prozent vorher");
    },
    opts,
  );
}
