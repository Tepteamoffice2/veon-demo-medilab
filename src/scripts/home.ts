// Homepage behaviour: mobile menu, "you are here" in the nav, department switcher, arrival at a department.
// Without scripting the page stays complete: the menu is a plain list and every department is open.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktop = window.matchMedia("(min-width: 1080px)");

/* ---------- Mobile menu ---------- */
const burger = document.querySelector<HTMLButtonElement>(".burger");
const nav = document.getElementById("site-nav");

function setMenu(open: boolean) {
  if (!burger || !nav) return;
  burger.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
  if (!open && document.activeElement && nav.contains(document.activeElement)) burger.focus();
}
burger?.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
nav?.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && burger?.getAttribute("aria-expanded") === "true") setMenu(false);
});
desktop.addEventListener("change", () => setMenu(false));

/* ---------- Bottom contact bar: hidden while the hero buttons are on screen ---------- */
const bar = document.querySelector<HTMLElement>(".mobile-bar");
const heroCta = document.querySelector<HTMLElement>(".hero__cta-mobile");
if (bar && heroCta && "IntersectionObserver" in window) {
  bar.classList.add("is-hidden");
  new IntersectionObserver(([e]) => bar.classList.toggle("is-hidden", e.isIntersecting && e.boundingClientRect.height > 0)).observe(heroCta);
}

/* ---------- "You are here" in the nav ---------- */
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav]")];
const tracked = navLinks
  .map((a) => document.getElementById(a.dataset.nav!))
  .filter((el): el is HTMLElement => Boolean(el));
if ("IntersectionObserver" in window && tracked.length) {
  const visible = new Map<string, number>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
      let best = "";
      let bestRatio = 0;
      for (const [id, r] of visible) if (r > bestRatio) { best = id; bestRatio = r; }
      for (const a of navLinks) {
        if (a.dataset.nav === best) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.01, 0.25, 0.5, 1] },
  );
  tracked.forEach((el) => io.observe(el));
}

/* ---------- Departments: one open at a time on desktop, accordion on phones ---------- */
const items = [...document.querySelectorAll<HTMLElement>("[data-dept-item]")];
const toggles = items.map((it) => it.querySelector<HTMLButtonElement>(".dept__toggle")!);
const bodies = items.map((it) => it.querySelector<HTMLElement>("[data-dept-body]")!);

function animateIn(body: HTMLElement) {
  if (reduceMotion.matches) return;
  body.classList.remove("is-entering");
  void body.offsetWidth;
  body.classList.add("is-entering");
  body.addEventListener("animationend", () => body.classList.remove("is-entering"), { once: true });
}

function open(index: number, opts: { exclusive: boolean; animate: boolean }) {
  items.forEach((_, i) => {
    const isTarget = i === index;
    if (opts.exclusive || isTarget) {
      const expanded = opts.exclusive ? isTarget : true;
      toggles[i].setAttribute("aria-expanded", String(expanded));
      bodies[i].hidden = !expanded;
    }
  });
  if (opts.animate) animateIn(bodies[index]);
}

function layout() {
  if (!items.length) return;
  if (desktop.matches) {
    const current = toggles.findIndex((t) => t.getAttribute("aria-expanded") === "true");
    open(current < 0 ? 0 : current, { exclusive: true, animate: false });
  } else {
    items.forEach((_, i) => {
      const expanded = toggles[i].getAttribute("aria-expanded") === "true";
      bodies[i].hidden = !expanded;
    });
  }
}

toggles.forEach((t, i) => {
  t.addEventListener("click", () => {
    if (desktop.matches) {
      if (t.getAttribute("aria-expanded") === "true") return;
      open(i, { exclusive: true, animate: true });
    } else {
      const expanded = t.getAttribute("aria-expanded") === "true";
      t.setAttribute("aria-expanded", String(!expanded));
      bodies[i].hidden = expanded;
      if (!expanded) animateIn(bodies[i]);
    }
  });
  // Arrow keys move between department buttons on desktop.
  t.addEventListener("keydown", (e) => {
    if (!desktop.matches) return;
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + toggles.length) % toggles.length;
    toggles[next].focus();
    open(next, { exclusive: true, animate: true });
  });
});
layout();
bodies.forEach((b) => b.removeAttribute("data-init-hidden"));
desktop.addEventListener("change", layout);

/* ---------- Arrival: a sign, footer link or hash leads into a department ---------- */
function arrive(id: string) {
  const index = items.findIndex((it) => it.querySelector(".dept__head")?.id === id);
  if (index < 0) return;
  open(index, { exclusive: desktop.matches, animate: false });
  const item = items[index];
  if (reduceMotion.matches) return;
  item.classList.remove("is-arrived");
  void item.offsetWidth;
  item.classList.add("is-arrived");
  window.setTimeout(() => item.classList.remove("is-arrived"), 700);
}

// On desktop the panel sits beside the list, so the whole catalogue block is brought into view.
const catalog = document.getElementById("catalog");
document.querySelectorAll<HTMLAnchorElement>("[data-dept-link]").forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.dataset.deptLink!;
    if (desktop.matches && catalog) {
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      catalog.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
    }
    arrive(id);
  });
});
window.addEventListener("hashchange", () => arrive(location.hash.slice(1)));
if (location.hash) {
  arrive(location.hash.slice(1));
  if (desktop.matches && catalog && items.some((it) => it.querySelector(".dept__head")?.id === location.hash.slice(1))) {
    catalog.scrollIntoView();
  }
}
