/**
 * menu.js
 * Renders the full dish grid on the menu page and wires up the
 * category filter tabs.
 */

(function () {
  "use strict";

  var grid = document.querySelector("[data-dish-grid]");
  var toolbar = document.querySelector("[data-menu-toolbar]");
  var emptyState = document.querySelector("[data-menu-empty]");

  if (!grid || !toolbar) return;

  // Build filter tabs from the category list
  YUXUAN_CATEGORIES.forEach(function (category, index) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "filter-tab";
    button.textContent = category;
    button.setAttribute("aria-pressed", index === 0 ? "true" : "false");
    button.setAttribute("data-category", category);
    toolbar.appendChild(button);
  });

  // Render every dish once on load
  grid.innerHTML = YUXUAN_DISHES.map(renderDishCard).join("");

  // Re-observe newly injected .reveal cards so they still fade/slide in
  function observeReveals(container) {
    var items = container.querySelectorAll(".reveal");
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
      items.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  observeReveals(grid);

  function applyFilter(category) {
    var cards = grid.querySelectorAll(".dish-card");
    var visibleCount = 0;

    cards.forEach(function (card) {
      var matches = category === "All" || card.getAttribute("data-category") === category;
      card.style.display = matches ? "" : "none";
      if (matches) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle("is-visible", visibleCount === 0);
    }
  }

  toolbar.addEventListener("click", function (e) {
    var button = e.target.closest(".filter-tab");
    if (!button) return;

    toolbar.querySelectorAll(".filter-tab").forEach(function (btn) {
      btn.setAttribute("aria-pressed", "false");
    });
    button.setAttribute("aria-pressed", "true");

    applyFilter(button.getAttribute("data-category"));
  });
})();
