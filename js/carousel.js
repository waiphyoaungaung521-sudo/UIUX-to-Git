/**
 * carousel.js
 * Builds the "Signature Dishes" carousel on the homepage from the
 * items flagged featured: true in dishes.js. Supports arrow buttons,
 * dot navigation, keyboard arrows, and touch swipe.
 */

(function () {
    "use strict";
  
    var root = document.querySelector("[data-dish-carousel]");
    if (!root) return;
  
    var track = root.querySelector("[data-carousel-track]");
    var prevBtn = root.querySelector("[data-carousel-prev]");
    var nextBtn = root.querySelector("[data-carousel-next]");
    var dotsWrap = root.querySelector("[data-carousel-dots]");
  
    var featured = YUXUAN_DISHES.filter(function (dish) {
      return dish.featured;
    });
  
    if (!featured.length) return;
  
    track.innerHTML = featured
      .map(function (dish) {
        return (
          '<div class="carousel-slide">' + renderDishCard(dish) + "</div>"
        );
      })
      .join("");
  
    var slides = Array.prototype.slice.call(
      track.querySelectorAll(".carousel-slide")
    );
  
    // Build dots
    slides.forEach(function (slide, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", "Go to slide " + (index + 1));
      dot.addEventListener("click", function () {
        goTo(index);
      });
      dotsWrap.appendChild(dot);
    });
  
    var dots = Array.prototype.slice.call(
      dotsWrap.querySelectorAll(".carousel-dot")
    );
  
    var current = 0;
  
    function slidesPerView() {
      var w = window.innerWidth;
      if (w < 700) return 1;
      if (w < 1020) return 2;
      return 3;
    }
  
    function maxIndex() {
      return Math.max(0, slides.length - slidesPerView());
    }
  
    function update() {
      var clamped = Math.min(current, maxIndex());
      current = clamped;
      var slide = slides[0];
      var gap = parseFloat(getComputedStyle(track).columnGap || 0) || 0;
      var slideWidth = slide ? slide.getBoundingClientRect().width + gap : 0;
      track.style.transform = "translateX(-" + slideWidth * current + "px)";
  
      dots.forEach(function (dot, index) {
        dot.setAttribute("aria-current", index === current ? "true" : "false");
      });
  
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current >= maxIndex();
    }
  
    function goTo(index) {
      current = Math.max(0, Math.min(index, maxIndex()));
      update();
    }
  
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(current - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(current + 1);
      });
    }
  
    root.setAttribute("tabindex", "0");
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") goTo(current - 1);
      if (e.key === "ArrowRight") goTo(current + 1);
    });
  
    // Touch swipe
    var touchStartX = null;
    track.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true }
    );
    track.addEventListener(
      "touchend",
      function (e) {
        if (touchStartX === null) return;
        var delta = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(delta) > 40) {
          goTo(delta < 0 ? current + 1 : current - 1);
        }
        touchStartX = null;
      },
      { passive: true }
    );
  
    window.addEventListener("resize", update);
  
    // Reveal animation for injected cards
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
      track.querySelectorAll(".reveal").forEach(function (el) {
        observer.observe(el);
      });
    } else {
      track.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  
    update();
  })();