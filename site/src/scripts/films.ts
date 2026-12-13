/** Autoplay transparent motion graphics while their section is visible. */
export function setupFilms(signal: AbortSignal) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 700px)");
  for (const figure of document.querySelectorAll<HTMLElement>("[data-film]")) {
    const video = figure.querySelector("video")!;
    const image = figure.querySelector<HTMLImageElement>(".film-image")!;
    const toggle = figure.querySelector<HTMLButtonElement>(".film-toggle")!;
    const stage = figure.closest<HTMLElement>(".stage-slide");
    const poster = image.src;
    const source = video.dataset.src!;
    const fallback = video.dataset.fallback!;
    const options = { signal };

    let inView = false;
    let running = false;
    let override: boolean | undefined;
    let useImage = false;
    let verified = false;

    function useAnimatedImage() {
      if (useImage || signal.aborted) return;
      useImage = true;
      video.pause();
      video.removeAttribute("src");
      video.load();
      delete figure.dataset.playback;
      image.src = running ? fallback : poster;
    }

    function verifyAlpha() {
      if (useImage || verified || !video.videoWidth) return;
      // Some decoders accept VP9 yet paint its transparent pixels black.
      // Every frame has a clear top-left corner, including the photographic finale.
      const probe = document.createElement("canvas");
      probe.width = probe.height = 1;
      const ctx = probe.getContext("2d");
      if (!ctx) return useAnimatedImage();
      ctx.drawImage(video, 0, 0, 1, 1, 0, 0, 1, 1);
      if (ctx.getImageData(0, 0, 1, 1).data[3] > 16) return useAnimatedImage();
      verified = true;
      figure.dataset.playback = "video";
    }

    function update() {
      const enabled = override ?? !reduced.matches;
      toggle.dataset.paused = String(!enabled);
      toggle.setAttribute(
        "aria-label",
        `Animation ${enabled ? "pausieren" : "abspielen"} – ${figure.dataset.title}`,
      );
      const shouldRun =
        enabled &&
        inView &&
        !document.hidden &&
        stage?.getAttribute("aria-hidden") !== "true";
      if (shouldRun === running) return;
      running = shouldRun;

      if (useImage) {
        image.src = running ? fallback : poster;
      } else if (running) {
        if (!video.canPlayType('video/webm; codecs="vp9"'))
          return useAnimatedImage();
        // Pick once on first reveal. Rotating a phone must not restart the shot.
        if (!video.hasAttribute("src")) {
          video.src = narrow.matches && video.dataset.mobileSrc
            ? video.dataset.mobileSrc
            : source;
        }
        video.muted = true;
        video.play().catch((error: DOMException) => {
          if (running && error.name !== "AbortError") useAnimatedImage();
        });
      } else {
        video.pause();
      }
    }

    toggle.hidden = false;
    toggle.addEventListener(
      "click",
      () => {
        override = !(override ?? !reduced.matches);
        update();
      },
      options,
    );
    reduced.addEventListener(
      "change",
      () => {
        override = undefined;
        update();
      },
      options,
    );
    video.addEventListener("loadeddata", verifyAlpha, options);
    video.addEventListener("error", useAnimatedImage, options);
    video.addEventListener(
      "play",
      () => {
        if (!running) video.pause();
      },
      options,
    );
    document.addEventListener("visibilitychange", update, options);
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    visibility.observe(figure);
    const stageVisibility = stage ? new MutationObserver(update) : null;
    if (stage)
      stageVisibility?.observe(stage, {
        attributes: true,
        attributeFilter: ["aria-hidden"],
      });
    update();

    signal.addEventListener(
      "abort",
      () => {
        running = false;
        visibility.disconnect();
        stageVisibility?.disconnect();
        video.pause();
        if (useImage) image.src = poster;
      },
      { once: true },
    );
  }
}
