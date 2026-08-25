/**
 * modal.js
 * Dish detail modal. Listens for clicks (and Enter/Space) on any
 * .dish-card — whether rendered in the menu grid, the homepage
 * carousel, or anywhere else — and opens a dialog with the full
 * dish details. Markup is built once and reused.
 */

(function () {
    "use strict";
  
    var overlay = null;
    var dialog = null;
    var lastFocused = null;
  
    function buildModal() {
      overlay = document.createElement("div");
      overlay.className = "dish-modal-overlay";
      overlay.setAttribute("data-dish-modal-overlay", "");
  
      overlay.innerHTML =
        '<div class="dish-modal" role="dialog" aria-modal="true" aria-labelledby="dish-modal-title" tabindex="-1">' +
        '<button type="button" class="dish-modal-close" data-dish-modal-close aria-label="Close dish details">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        "</button>" +
        '<div class="dish-modal-media">' +
        '<img data-dish-modal-image src="" alt="">' +
        '<span class="dish-category-tag" data-dish-modal-category></span>' +
        "</div>" +
        '<div class="dish-modal-body">' +
        '<div class="dish-title-row">' +
        '<h3 id="dish-modal-title" data-dish-modal-name></h3>' +
        '<span class="dish-price" data-dish-modal-price></span>' +
        "</div>" +
        '<div class="dish-rating" data-dish-modal-rating></div>' +
        '<p class="dish-description" data-dish-modal-description></p>' +
        '<ul class="dish-ingredients" data-dish-modal-ingredients></ul>' +
        "</div>" +
        "</div>";
  
      document.body.appendChild(overlay);
      dialog = overlay.querySelector(".dish-modal");
  
      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closeModal();
      });
      overlay
        .querySelector("[data-dish-modal-close]")
        .addEventListener("click", closeModal);
  
      document.addEventListener("keydown", function (e) {
        if (!overlay.classList.contains("is-open")) return;
        if (e.key === "Escape") {
          closeModal();
          return;
        }
        if (e.key === "Tab") trapFocus(e);
      });
    }
  
    function trapFocus(e) {
      var focusable = dialog.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
  
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  
    function openModal(dish) {
      if (!overlay) buildModal();
  
      overlay.querySelector("[data-dish-modal-image]").src = dish.image;
      overlay.querySelector("[data-dish-modal-image]").alt = dish.name;
      overlay.querySelector("[data-dish-modal-category]").textContent =
        dish.category;
      overlay.querySelector("[data-dish-modal-name]").textContent = dish.name;
      overlay.querySelector("[data-dish-modal-price]").textContent =
        "$" + dish.price;
      overlay.querySelector("[data-dish-modal-rating]").innerHTML =
        yuxuanStarIcon() + "<span>" + dish.rating.toFixed(1) + " / 5</span>";
      overlay.querySelector("[data-dish-modal-description]").textContent =
        dish.description;
      overlay.querySelector("[data-dish-modal-ingredients]").innerHTML =
        dish.ingredients
          .map(function (ing) {
            return "<li>" + ing + "</li>";
          })
          .join("");
  
      lastFocused = document.activeElement;
      overlay.classList.add("is-open");
      document.body.classList.add("dish-modal-open");
      dialog.focus();
    }
  
    function closeModal() {
      if (!overlay) return;
      overlay.classList.remove("is-open");
      document.body.classList.remove("dish-modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }
  
    function handleTrigger(target) {
      var card = target.closest("[data-dish-id]");
      if (!card) return;
      var dish = yuxuanGetDishById(card.getAttribute("data-dish-id"));
      if (dish) openModal(dish);
    }
  
    document.addEventListener("click", function (e) {
      handleTrigger(e.target);
    });
  
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var card = e.target.closest("[data-dish-id]");
      if (!card) return;
      e.preventDefault();
      handleTrigger(e.target);
    });
  })();