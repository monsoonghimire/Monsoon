/* Reveal-on-scroll. Elements with .reveal fade in once; skipped for reduced motion. */
(function () {
  "use strict";
  var P = (window.Portfolio = window.Portfolio || {});
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var supported = "IntersectionObserver" in window && !reduce;
  var io = null;

  if (supported) {
    document.documentElement.classList.add("js-ready");
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  }

  P.reveal = function (root) {
    (root || document).querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
      if (io) { io.observe(el); } else { el.classList.add("is-visible"); }
    });
  };
})();
