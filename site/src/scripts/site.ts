import {createScrollScenes} from "./scroll-scenes";
import { setupNavigation } from "./navigation";
import { setupImages } from "./gallery";
import { setupFilms } from "./films";
import { setupForm } from "./form";

function initialize() {
  const controller = new AbortController(),
    { signal } = controller,
    opts = { signal };
  setupImages(signal);
  setupForm(signal);
  setupFilms(signal);
  const closed: IntersectionObserver[] = [];
  const menu = document.querySelector<HTMLDialogElement>(".menu-dialog")!;
  const trigger = document.querySelector<HTMLButtonElement>(".menu-toggle")!;
  trigger.addEventListener("click", () => {
    menu.showModal();
    trigger.setAttribute("aria-expanded", "true");
  }, opts);
  menu.addEventListener("close", () => trigger.setAttribute("aria-expanded", "false"), opts);
  menu
    .querySelector(".menu-close")!
    .addEventListener("click", () => menu.close(), opts);
  menu
    .querySelectorAll("nav a")
    .forEach((a) => a.addEventListener("click", () => menu.close(), opts));
  matchMedia("(min-width:801px)").addEventListener(
    "change",
    (e) => {
      if (e.matches && menu.open) menu.close();
    },
    opts,
  );
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width:760px)");
  const mast = document.querySelector<HTMLElement>(".masthead")!;
  const updateScenes=createScrollScenes(signal);
  const services = Array.from(
    document.querySelectorAll<HTMLElement>("[data-service]"),
  );
  const pics = Array.from(
    document.querySelectorAll<HTMLElement>(".stage-slide"),
  );
  const stage = document.querySelector<HTMLElement>(".service-stage");
  const stageNo = document.getElementById("stage-number");
  const updateNavigation = setupNavigation(signal);
  let frame = 0,
    active = 0;
  function paint() {
    frame = 0;
    const y = scrollY,
      h = innerHeight;
    mast.classList.toggle("compact", y > 60);
    mast.style.setProperty(
      "--read",
      String(y / Math.max(1, document.documentElement.scrollHeight - h)),
    );
    updateScenes(h);
    if (stage && desktop.matches) {
      const bounds = stage.parentElement!.getBoundingClientRect();
      if (bounds.top < h && bounds.bottom > 0) {
        let current = 0;
        services.forEach((s, i) => {
          if (s.getBoundingClientRect().top < Math.min(h * 0.32, 240))
            current = i;
        });
        if (current !== active) {
          active = current;
          pics.forEach((p, i) => {
            p.classList.toggle("active", i === active);
            p.setAttribute("aria-hidden", String(i !== active));
            services[i].classList.toggle("active", i === active);
          });
          stage.style.setProperty(
            "--portion",
            String((current + 1) / services.length),
          );
          if (stageNo)
            stageNo.textContent = String(current + 1).padStart(2, "0");
        }
      }
    }
    updateNavigation(h);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  window.addEventListener("scroll", schedule, { ...opts, passive: true });
  window.addEventListener("resize", schedule, opts);
  reduced.addEventListener("change", schedule, opts);
  paint();
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("seen");
          reveal.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -64px", threshold: 0 },
  );
  document
    .querySelectorAll(".line-reveal,.footer-sign")
    .forEach((el) => {
      el.classList.add("reveal-ready");
      reveal.observe(el);
    });
  closed.push(reveal);
  const map = document.querySelector<HTMLElement>(".map-plate");
  if (map) {
    const motion = map.querySelector<HTMLButtonElement>(".map-motion")!;
    const visibility = new IntersectionObserver(([entry]) => {
      map.classList.toggle("in-view", entry.isIntersecting);
    }, { rootMargin: "0px 0px -80px", threshold: 0 });
    map.classList.add("motion-ready");
    visibility.observe(map);
    closed.push(visibility);
    motion.hidden = false;
    motion.addEventListener("click", () => {
      const paused = map.classList.toggle("paused");
      motion.setAttribute("aria-label", paused ? "Kartenanimation fortsetzen" : "Kartenanimation pausieren");
    }, opts);
  }
  const process = document.querySelector<HTMLElement>(".process");
  if (process) {
    const studies = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        const plate = entry.target.classList.contains("study-plate");
        if (plate) entry.target.classList.toggle("in-view", entry.isIntersecting);
        if (!entry.isIntersecting) continue;
        // A magnified study may be taller than the viewport in landscape.
        const tall = entry.boundingClientRect.height > (entry.rootBounds?.height ?? innerHeight);
        if (entry.intersectionRatio < 0.5 && !tall) continue;
        entry.target.classList.add("seen");
        if (!plate) observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -32px", threshold: [0, 0.5] });
    process.querySelectorAll("[data-study-reveal]").forEach(el => studies.observe(el));
    process.classList.add("is-illustrated");
    closed.push(studies);
  }
  window.addEventListener(
    "pagehide",
    () => {
      controller.abort();
      closed.forEach((o) => o.disconnect());
      cancelAnimationFrame(frame);
    },
    { once: true },
  );
}
initialize();
window.addEventListener("pageshow", (e) => {
  if (e.persisted) initialize();
});
