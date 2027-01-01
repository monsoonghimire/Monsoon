// Generate static pages with Node's standard library. No browser-side data dependency.
const fs = require("node:fs");
const { createHash } = require("node:crypto");
process.chdir(__dirname + "/..");
const check = process.argv.includes("--check");

// Keep old fingerprints available to browsers with cached HTML.
function fingerprint(source) {
  const bytes = fs.readFileSync(source);
  const digest = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  const file = source.replace(/\.(css|js)$/, `.${digest}.$1`);
  if (file === source) throw Error("Unsupported asset: " + source);
  if (!fs.existsSync(file)) {
    if (check) throw Error("Missing generated asset: " + file);
    fs.writeFileSync(file, bytes, { flag: "wx" });
  } else if (!fs.readFileSync(file).equals(bytes)) {
    throw Error("Unexpected contents in fingerprinted file: " + file);
  }
  return file;
}
const stylesheet = fingerprint("css/style.css");
const browserScript = fingerprint("js/main.js");
const data = require("../js/data.js");
const { profile: p, projects, certificates, social, skills } = data;
const e = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function url(value) {
  const target = new URL(value);
  if (target.protocol !== "https:" || target.username || target.password)
    throw Error("Expected a public HTTPS URL without credentials");
  return e(value);
}
function local(file) {
  if (!/^assets\/[\w/-]+\.(webp|png|jpg|svg)$/.test(file))
    throw Error("Invalid media path");
  return fs.existsSync(file);
}
const symbols = {
  arrow: "M5 19 19 5M5 5h14v14",
  down: "M12 3v18M5 14l7 7 7-7",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  mail: "M2 5h20v14H2zM2 6l10 8 10-8",
  instagram:
    "M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M18 6h.1",
  database:
    "M3 5a9 3 0 1 0 18 0 9 3 0 1 0-18 0v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0",
  chip: "M5 5h14v14H5zM9 9h6v6H9zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3",
  network:
    "M6 6l12 6-12 6M6 6v12M6 4a2 2 0 1 0 .01 0M6 16a2 2 0 1 0 .01 0M18 10a2 2 0 1 0 .01 0M12 3l6 9-6 9",
  tree: "M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4",
  close: "M5 5l14 14M19 5 5 19",
};
function icon(key) {
  if (Object.hasOwn(symbols, key))
    return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${symbols[key]}"/></svg>`;
  const file = "assets/icons/" + key + ".svg";
  if (!local(file)) throw Error("Missing icon " + key);
  return `<img src="${file}" class="${e(key)}" alt="">`;
}
const contactURL = (s) => {
  if (s.icon !== "mail") return url(s.url);
  if (!/^[\w.+-]+@[\w.-]+$/.test(s.value)) throw Error("Invalid email");
  return "mailto:" + s.value;
};
const site = "https://monsoonghimire.com.np/";
const title = p.name + " — " + p.role;
function page(name, body) {
  const path = name === "index" ? "" : name + ".html";
  const heading = e(
    name === "index"
      ? title
      : name === "404"
        ? "Page not found"
        : "Projects — " + p.name,
  );
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'self'; object-src 'none'; form-action 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${heading}</title>
<meta name="description" content="${e(name === "projects" ? "Projects by " + p.name + " on GitHub." : p.intro)}">
<meta name="theme-color" content="#111111">
${name === "404" ? '<base href="/"><meta name="robots" content="noindex">' : `<link rel="canonical" href="${site + path}">`}
<meta property="og:type" content="website">
<meta property="og:url" content="${site + path}">
<meta property="og:title" content="${heading}">
<meta property="og:description" content="${e(p.intro)}">
<meta property="og:image" content="${site}assets/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/icons/favicon.svg">
<link rel="preload" href="assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${stylesheet}">
</head>
<body>
${body}
</body>
</html>
`;
}
const logo =
  '<a class="logo" href="#home" aria-label="Monsoon Ghimire home">monsoon.</a>';
// Require approved, reviewable public variants. The suffix alone cannot prove stamping.
for (const cert of certificates) {
  if (!/^assets\/certificates\/[a-z0-9_-]+-portfolio\.webp$/i.test(cert.file))
    throw Error("Expected a watermarked -portfolio.webp certificate");
}
const certs = certificates
  .map(
    (c) => `<article>
${local(c.file) ? `<a class="preview" href="${c.file}"><img width="${c.width}" height="${c.height}" src="${c.file}" alt="Open ${e(c.title)}" fetchpriority="low"></a>` : ""}
<div class="meta">${e(c.type)} <span>${e(c.date)}</span></div>
<h3>${e(c.title)}</h3><strong>${e(c.issuer)}</strong>
<p>${e(c.description)}<br>${e(c.details)}</p></article>`,
  )
  .join("\n");
const portrait = local(p.photo);
if (!portrait || certificates.some((c) => !local(c.file)))
  throw Error("Missing portfolio media");
const work = projects.map((x) => {
  if (x.image && (!local(x.image) || !x.imageAlt || !Number.isInteger(x.imageWidth) || !Number.isInteger(x.imageHeight) || x.imageWidth < 1 || x.imageHeight < 1))
    throw Error("Invalid project preview: " + x.name);
  const image = x.image ? `<div class="project-media"><img src="${e(x.image)}" alt="${e(x.imageAlt)}" width="${x.imageWidth}" height="${x.imageHeight}" loading="lazy" decoding="async"></div>` : "";
  const stack = x.stack?.length ? `<p class="project-stack">${x.stack.map(e).join(" · ")}</p>` : "";
  const actions = [
    x.demo && `<a class="project-action primary" href="${url(x.demo)}">${e(x.demoLabel || "View site")} ${icon("arrow")}</a>`,
    x.repo && `<a class="project-action" href="${url(x.repo)}">${icon("github")} ${e(x.repoLabel || "Source code")}</a>`,
  ].filter(Boolean).join("");
  return `<article class="project-card${x.image ? " has-preview" : ""}">
${image}<div class="project-copy">
<h3>${e(x.name)}</h3>
<p>${x.showStatus === false ? "" : e(x.status) + " · "}${e(x.summary)}</p>
${stack}${actions ? `<div class="project-actions">${actions}</div>` : ""}
</div></article>`;
}).join("\n");
const github = social.find((s) => s.icon === "github");
const intro = data.projectIntro;
const projectBody = `<div class="project-body">
${work || `<h3>${e(intro.title)}</h3><p>${e(intro.description)}</p>
<a class="github-link" href="${url(github.url)}">${e(intro.action)} ${icon("arrow")}</a>`}</div>`;
const home = `<a class="skip" href="#main">Skip to content</a>
<header><nav class="wrap" aria-label="Main">
${logo}
<button id="menu" aria-expanded="false" aria-controls="links" hidden>Menu</button>
<div id="links">${[
  "Home",
  "About",
  "Skills",
  "Certificates",
  "Projects",
  "Contact",
]
  .map(
    (label) =>
      `<a href="${"#" + label.toLowerCase()}">${label}${label === "Contact" ? icon("arrow") : ""}</a>`,
  )
  .join("\n")}</div>
</nav></header>
<main id="main" class="wrap">
<section id="home">
${portrait ? `<div class="portrait"><img src="${p.photo}" alt="${e(p.photoAlt)}" fetchpriority="high"></div>` : ""}
<div class="copy">
<h1>${e(p.greeting)}<br>${e(p.firstName)}.</h1>
<p class="tag">${p.tagline.map(e).join("<br>")}</p>
<p class="role">${e(p.role)}</p><p class="intro">${e(p.intro)}</p>
<a class="button" href="#about">Get to know me ${icon("down")}</a>
</div>
<div class="baseline"><span>${icon("pin")} Based in ${e(p.location)}</span>
${social
  .slice(1, 4)
  .map(
    (s) =>
      `<a aria-label="${e(s.label)}" href="${contactURL(s)}">${icon(s.icon)}</a>`,
  )
  .join("")}</div>
</section>
<section id="about"><h2>About me</h2><div>${p.about.map((a) => `<p>${e(a)}</p>`).join("\n")}</div></section>
<section id="skills"><h2>Technical skills</h2><ul>${skills.map((s) => `<li>${icon(s.icon)}<h3>${e(s.name)}</h3>${e(s.level)}</li>`).join("\n")}</ul></section>
<section id="certificates"><h2>Certificates</h2><div class="gallery">${certs}</div></section>
<section id="projects"><h2>Projects</h2>${projectBody}</section>
<section id="contact"><div><h2>Let's connect.</h2><p>${e(data.contactIntro)}</p></div>
<div class="rows">${social.map((s) => `<a href="${contactURL(s)}">${icon(s.icon)}<strong>${e(s.label)}</strong><span>${e(s.value)}</span>${icon("arrow")}</a>`).join("\n")}</div></section>
</main>
<footer class="wrap">${logo}<small>© ${new Date().getFullYear()} ${e(p.name)}</small></footer>
<dialog aria-label="Certificate viewer"><button aria-label="Close certificate">${icon("close")}</button><img alt=""><a href="#certificates">Open full-size image ${icon("arrow")}</a></dialog>
<script src="${browserScript}"></script>`;
const pages = {
  index: home,
  projects: `<main class="single projects-page"><h1>Projects</h1>${projectBody.replaceAll("<h3>", "<h2>").replaceAll("</h3>", "</h2>")}<a href="index.html#projects">Back to portfolio</a></main>`,
  404: '<main class="single"><h1>Page not found.</h1><a class="button" href="/">Back home</a></main>',
};
for (const [name, body] of Object.entries(pages)) {
  const html = page(name, body);
  if (check) {
    if (fs.readFileSync(name + ".html", "utf8") !== html)
      throw Error("Regenerate " + name);
  } else fs.writeFileSync(name + ".html", html);
}
