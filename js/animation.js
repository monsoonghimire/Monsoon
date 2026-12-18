/* Animate once on entry. Unobserved elements remain readable. */
(function () {
  "use strict";
  var P = (window.Portfolio = window.Portfolio || {});
  P.reveal = function (root) {
    if (typeof window.IntersectionObserver !== "function" ||
        (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    root.querySelectorAll(".reveal:not(.is-visible)").forEach(function (element) {
      observer.observe(element);
    });
  };
})();
