/**
 * index.js
 * Renders the "Signature Dishes" strip on the homepage using the
 * items flagged featured: true in dishes.js.
 */

(function () {
  "use strict";

  var grid = document.querySelector("[data-featured-grid]");
  if (!grid) return;

  var featured = YUXUAN_DISHES.filter(function (dish) {
    return dish.featured;
  });

  grid.innerHTML = featured.map(renderDishCard).join("");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    grid.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  } else {
    grid.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
