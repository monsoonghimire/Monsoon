/* Renders content from SITE_DATA and wires up page behaviour. */
(function () {
  "use strict";
  var P = window.Portfolio = window.Portfolio || {};
  var D = window.SITE_DATA;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function link(text, url, cls) {
    var a = el("a", cls, text);
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    return a;
  }
  function byId(id) { return document.getElementById(id); }
  function safe(fn, name) { try { fn(); } catch (e) { console.error("Failed to render " + name, e); } }

  function renderProfile() {
    document.querySelectorAll("[data-bind]").forEach(function (n) {
      var v = D.profile[n.getAttribute("data-bind")];
      if (v) { n.textContent = v; }
    });
    var about = byId("about-text");
    D.profile.about.forEach(function (t) { about.appendChild(el("p", null, t)); });

    var fig = byId("portrait");
    if (D.profile.photo) {
      var img = el("img"); img.src = D.profile.photo; img.alt = D.profile.photoAlt || D.profile.name;
      img.loading = "lazy"; img.decoding = "async";
      img.addEventListener("error", function () { fig.replaceChildren(placeholder()); });
      fig.appendChild(img);
    } else { fig.appendChild(placeholder()); }
    function placeholder() { var p = el("div", "portrait-placeholder", "MG"); p.setAttribute("role", "img"); p.setAttribute("aria-label", "Profile photo placeholder"); return p; }
  }

  function renderSocial() {
    document.querySelectorAll("[data-social]").forEach(function (box) {
      D.social.forEach(function (s) { box.appendChild(link(s.label, s.url)); });
    });
  }

  function renderSkills() {
    var root = byId("skills-list");
    D.skills.forEach(function (g) {
      var row = el("div", "skill-row reveal");
      row.appendChild(el("h3", null, g.category));
      var items = el("ul", "skill-items");
      g.items.forEach(function (s) {
        var li = el("li", "skill");
        var d = el("span", "dot dot-" + s.level); d.setAttribute("aria-hidden", "true");
        li.appendChild(d); li.appendChild(document.createTextNode(s.name));
        var lvl = { using: "actively using", basic: "basic understanding", exploring: "exploring" }[s.level];
        if (lvl) { li.appendChild(el("span", "sr-only", " (" + lvl + ")")); }
        items.appendChild(li);
      });
      row.appendChild(items); root.appendChild(row);
    });
  }

  function renderProjects() {
    var root = byId("projects-list");
    D.projects.forEach(function (p, i) {
      var art = el("article", "project reveal");
      art.appendChild(el("span", "project-num", String(i + 1).padStart(2, "0")));
      var body = el("div");
      body.appendChild(el("h3", null, p.name));
      if (p.image) {
        var f = el("figure", "project-shot"); var im = el("img");
        im.src = p.image; im.alt = p.imageAlt || p.name + " screenshot"; im.loading = "lazy"; im.decoding = "async";
        f.appendChild(im); body.appendChild(f);
      }
      body.appendChild(el("p", "project-summary", p.summary));
      var dl = el("dl");
      [["What it does", p.does], ["What I learned", p.learned]].forEach(function (r) {
        if (r[1]) { dl.appendChild(el("dt", null, r[0])); dl.appendChild(el("dd", null, r[1])); }
      });
      body.appendChild(dl);
      var tags = el("ul", "tags");
      (p.tech || []).forEach(function (t) { tags.appendChild(el("li", "tag", t)); });
      body.appendChild(tags);
      var links = el("div", "project-links");
      if (p.repo) { links.appendChild(link("GitHub repository", p.repo)); }
      else { links.appendChild(el("span", "pending", "Repository link coming soon")); }
      if (p.demo) { links.appendChild(link("Live demo", p.demo)); }
      body.appendChild(links); art.appendChild(body); root.appendChild(art);
    });
  }

  function renderCertificates() {
    var root = byId("certs-list");
    if (!D.certificates.length) {
      var e = el("div", "empty reveal");
      e.appendChild(el("strong", null, "Certificates will appear here."));
      e.appendChild(document.createTextNode("This section is ready. Verified certificates and achievements will be added soon."));
      root.appendChild(e); return;
    }
    var dlg = byId("cert-dialog"), dimg = byId("dialog-img"), dcap = byId("dialog-cap");
    D.certificates.forEach(function (c) {
      var card = el("article", "cert reveal"), media;
      if (c.type === "pdf") {
        media = link("", c.file, "cert-media"); media.appendChild(el("span", "cert-pdf", "PDF · open document"));
        media.setAttribute("aria-label", "Open " + c.title + " (PDF, new tab)");
      } else {
        media = el("button", "cert-media"); media.type = "button";
        media.setAttribute("aria-label", "Preview " + c.title);
        var im = el("img"); im.src = c.file; im.alt = c.alt || c.title + " certificate"; im.loading = "lazy"; im.decoding = "async";
        media.appendChild(im);
        media.addEventListener("click", function () {
          dimg.src = c.file; dimg.alt = c.alt || c.title; dcap.textContent = c.title + (c.issuer ? " — " + c.issuer : "");
          if (dlg.showModal) { dlg.showModal(); } else { window.open(c.file, "_blank", "noopener"); }
        });
      }
      card.appendChild(media);
      var b = el("div", "cert-body");
      b.appendChild(el("h3", null, c.title));
      b.appendChild(el("p", "cert-meta", [c.issuer, c.date].filter(Boolean).join(" · ")));
      if (c.description) { b.appendChild(el("p", null, c.description)); }
      if (c.verifyUrl) { b.appendChild(link("Verify", c.verifyUrl)); }
      card.appendChild(b); root.appendChild(card);
    });
    byId("dialog-close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) { dlg.close(); } });
  }

  function renderJourney() {
    var root = byId("journey-list");
    D.journey.forEach(function (j) {
      var li = el("li", "reveal");
      if (j.when) { li.appendChild(el("span", "when", j.when)); }
      li.appendChild(el("h3", null, j.title));
      li.appendChild(el("p", null, j.text));
      root.appendChild(li);
    });
  }

  function setupContact() {
    var email = D.profile.email, box = byId("contact-email"), form = byId("contact-form"), note = byId("form-note");
    if (email) {
      box.appendChild(document.createTextNode("Email: "));
      var a = el("a", null, email); a.href = "mailto:" + email; box.appendChild(a);
    } else { box.textContent = "Email address coming soon."; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = form.elements.message.value.trim();
      if (!email) { note.textContent = "The email address hasn’t been added yet, so this can’t open an email."; return; }
      if (!msg) { note.textContent = "Please write a message first."; form.elements.message.focus(); return; }
      var name = form.elements.name.value.trim();
      var body = msg + (name ? "\n\n— " + name : "");
      window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Message from your portfolio") + "&body=" + encodeURIComponent(body);
      note.textContent = "Opening your email app…";
    });
  }

  function init() {
    if (!D) { console.error("SITE_DATA missing"); return; }
    safe(renderProfile, "profile"); safe(renderSocial, "social"); safe(renderSkills, "skills");
    safe(renderProjects, "projects"); safe(renderCertificates, "certificates");
    safe(renderJourney, "journey"); safe(setupContact, "contact");
    safe(function () { byId("year").textContent = new Date().getFullYear(); }, "year");
    safe(P.initNavigation, "navigation");
    if (typeof P.reveal === "function") {
      safe(function () { P.reveal(document); }, "animations");
    }
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();