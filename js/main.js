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
function highlight() {
  const atEnd =
    innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const current = atEnd
    ? sections.at(-1)
    : sections.filter((s) => s.getBoundingClientRect().top <= 115).at(-1) ||
      sections[0];
  for (const link of links.children) {
    if (link.hash === "#" + current.id)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
highlight();
addEventListener("scroll", highlight, { passive: true });
addEventListener("resize", highlight);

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
