const menu = document.querySelector("#menu");
const links = document.querySelector("#links");
const mobile = matchMedia("(max-width: 800px)");
function setMenu(open) {
  menu.hidden = !mobile.matches;
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
  links.hidden = mobile.matches && !open;
}
setMenu(false);
mobile.addEventListener("change", () => setMenu(false));
menu.onclick = () => setMenu(links.hidden);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobile.matches && !links.hidden) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.querySelector("nav").addEventListener("focusout", (event) => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
    setMenu(false);
});

const sections = Array.from(document.querySelectorAll("main section"));
const header = document.querySelector("header");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let frame;
function stopScroll() {
  cancelAnimationFrame(frame);
}
for (const type of ["wheel", "touchstart", "keydown", "popstate", "resize"]) {
  addEventListener(type, stopScroll, { passive: true });
}
motion.addEventListener("change", stopScroll);

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (
    !link ||
    event.defaultPrevented ||
    event.button ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  const target = sections.find((section) => link.hash === "#" + section.id);
  if (!target) return;
  stopScroll();
  if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  event.preventDefault();
  target.tabIndex = -1;
  target.focus({ preventScroll: true, focusVisible: false });
  const start = scrollY;
  const end = Math.max(
    0,
    Math.min(
      document.documentElement.scrollHeight - innerHeight,
      start + target.getBoundingClientRect().top - header.offsetHeight,
    ),
  );
  const distance = end - start;
  const duration = motion.matches
    ? 0
    : Math.min(820, 360 + Math.abs(distance) * 0.16);
  const then = performance.now();
  function step(now) {
    const t = duration ? Math.max(0, Math.min(1, (now - then) / duration)) : 1;
    const eased = t * t * (3 - 2 * t);
    scrollTo({ top: start + distance * eased, behavior: "instant" });
    if (t < 1) frame = requestAnimationFrame(step);
    else highlight();
  }
  step(then);
});

function highlight() {
  const edge = header.offsetHeight;
  const atEnd =
    innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const selected = sections.find((s) => "#" + s.id === location.hash);
  const current = atEnd
    ? selected && selected.getBoundingClientRect().top >= edge - 2
      ? selected
      : sections.at(-1)
    : sections
        .filter((s) => s.getBoundingClientRect().top <= edge + 30)
        .at(-1) || sections[0];
  for (const link of links.children) {
    if (link.hash === "#" + current.id)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
highlight();
for (const event of ["scroll", "resize", "hashchange", "pageshow"]) {
  addEventListener(event, highlight, { passive: true });
}

const viewer = document.querySelector("dialog");
const image = viewer.querySelector("img");
let opener;
for (const link of document.querySelectorAll(".preview")) {
  link.onclick = (event) => {
    if (
      !viewer.showModal ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    opener = link;
    image.src = viewer.querySelector("a").href = link.href;
    image.alt = link.querySelector("img").alt.slice(5);
    viewer.showModal();
    event.preventDefault();
    viewer.querySelector("button").focus();
  };
}
viewer.querySelector("button").onclick = () => viewer.close();
viewer.onclick = (event) => {
  if (event.target === viewer) viewer.close();
};
viewer.onclose = () => opener?.focus();

// Elements are visible even if the observer is unavailable or never fires.
if (!motion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add("enter");
      }
    },
    { rootMargin: "0px 0px -5% 0px" },
  );
  sections.slice(1).forEach((section) => observer.observe(section));
}
