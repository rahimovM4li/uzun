type Slide = {
  src: string;
  srcset: string;
  alt: string;
  title: string;
};
export function setupImages(signal: AbortSignal) {
  const opts = { signal };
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
