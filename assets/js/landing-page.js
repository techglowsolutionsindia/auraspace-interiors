/* ==================================================
   00. HOMEPAGE INITIALIZATION STARTED
================================================== */

(() => {
  "use strict";

  let initialized = false;

  function initializeHomepage() {
    if (initialized) return;

    const homepage = document.querySelector(".homepage");

    if (!homepage) return;

    initialized = true;

    /*
      Homepage-specific functionality will be initialized
      here as individual sections are developed and approved.

      Global navigation and header behaviour are handled
      exclusively by main.js.
    */
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeHomepage, {
      once: true,
    });
  } else {
    initializeHomepage();
  }
})();

/* ==================================================
   00. HOMEPAGE INITIALIZATION ENDED
================================================== */

/* =================================================
   01. HERO SLIDESHOW STARTED
================================================== */

(() => {
  "use strict";

  function initHeroSlideshow() {
    const hero = document.querySelector(".hero-visual");

    if (!hero || hero.dataset.sliderInitialized === "true") {
      return;
    }

    const slides = [...hero.querySelectorAll(".hero-slide")];
    const dots = [...hero.querySelectorAll(".hero-slider-dot")];
    const controls = hero.querySelector(".hero-slider-controls");
    const toggle = hero.querySelector(".hero-slider-toggle");
    const slideArea = hero.querySelector(".hero-slides");

    if (
      slides.length < 2 ||
      slides.length !== dots.length ||
      !controls ||
      !toggle ||
      !slideArea
    ) {
      return;
    }

    hero.dataset.sliderInitialized = "true";

    const slideDuration = 5000;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let currentIndex = 0;
    let timer = null;
    let userPaused = reducedMotion.matches;
    let isHovered = false;
    let hasFocus = false;
    let touchStartX = 0;
    let touchStartY = 0;

    /* Display Selected Slide */

    function showSlide(index) {
      currentIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        const isActive = i === currentIndex;

        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
      });

      dots.forEach((dot, i) => {
        const isActive = i === currentIndex;

        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-pressed", String(isActive));
      });
    }

    /* Stop Automatic Slideshow */

    function stopAutoplay() {
      window.clearInterval(timer);
      timer = null;
    }

    /* Synchronize Slideshow State */

    function syncAutoplay() {
      stopAutoplay();

const shouldPause =
  userPaused ||
  document.hidden ||
  isHovered ||
  hasFocus;

      hero.classList.toggle("is-slider-paused", shouldPause);

      if (!shouldPause) {
        timer = window.setInterval(() => {
          showSlide(currentIndex + 1);
        }, slideDuration);
      }
    }

    /* Update Pause / Play Button */

    function updateToggle() {
      toggle.setAttribute(
        "aria-label",
        userPaused ? "Play slideshow" : "Pause slideshow",
      );

      toggle.querySelector("span").textContent = userPaused ? "▶" : "Ⅱ";
    }

    /* Navigation Dots */

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        syncAutoplay();
      });
    });

    /* Manual Pause / Play */

    toggle.addEventListener("click", () => {
      userPaused = !userPaused;

      updateToggle();
      syncAutoplay();
    });

    /* Pause On Mouse Hover */

    hero.addEventListener("mouseenter", () => {
      isHovered = true;
      syncAutoplay();
    });

    hero.addEventListener("mouseleave", () => {
      isHovered = false;
      syncAutoplay();
    });

    /* Pause On Keyboard Focus */

    hero.addEventListener("focusin", () => {
      hasFocus = true;
      syncAutoplay();
    });

    hero.addEventListener("focusout", (event) => {
      if (!hero.contains(event.relatedTarget)) {
        hasFocus = false;
        syncAutoplay();
      }
    });

    /* Mobile Swipe Navigation */

    slideArea.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
        touchStartY = event.changedTouches[0].clientY;
      },
      { passive: true },
    );

    slideArea.addEventListener(
      "touchend",
      (event) => {
        const differenceX = touchStartX - event.changedTouches[0].clientX;

        const differenceY = touchStartY - event.changedTouches[0].clientY;

        if (
          Math.abs(differenceX) < 50 ||
          Math.abs(differenceX) <= Math.abs(differenceY)
        ) {
          return;
        }

        showSlide(currentIndex + (differenceX > 0 ? 1 : -1));

        syncAutoplay();
      },
      { passive: true },
    );

    /* Pause When Browser Tab Is Inactive */

    document.addEventListener("visibilitychange", syncAutoplay);

    /* Respect Reduced Motion Preferences */

    reducedMotion.addEventListener("change", (event) => {
      if (event.matches) {
        userPaused = true;
      }

      updateToggle();
      syncAutoplay();
    });

    /* Initialize Slideshow */

    showSlide(0);
    updateToggle();

    controls.hidden = false;
    hero.classList.add("is-slider-ready");

    syncAutoplay();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeroSlideshow, {
      once: true,
    });
  } else {
    initHeroSlideshow();
  }
})();

/* =================================================
   01. HERO SLIDESHOW ENDED
================================================== */

/* ==================================================
   02. ABOUT US STARTED
================================================== */

/* ==================================================
   02. ABOUT US ENDED
================================================== */

/* ==================================================
   03. OUR SERVICES STARTED
================================================== */

/* ==================================================
   03. OUR SERVICES ENDED
================================================== */

/* ==================================================
   04. FEATURED PROJECTS STARTED
================================================== */

/* ==================================================
   04. FEATURED PROJECTS ENDED
================================================== */

/* ==================================================
   05. WHY CHOOSE US STARTED
================================================== */

/* ==================================================
   05. WHY CHOOSE US ENDED
================================================== */

/* ==================================================
   06. OUR DESIGN PROCESS STARTED
================================================== */

/* ==================================================
   06. OUR DESIGN PROCESS ENDED
================================================== */

/* ==================================================
   07. DESIGN INSPIRATIONS STARTED
================================================== */

/* ==================================================
   07. DESIGN INSPIRATIONS ENDED
================================================== */

/* ==================================================
   08. FREQUENTLY ASKED QUESTIONS STARTED
================================================== */

/* ==================================================
   08. FREQUENTLY ASKED QUESTIONS ENDED
================================================== */

/* ==================================================
   09. CONTACT / CTA STARTED
================================================== */

/* ==================================================
   09. CONTACT / CTA ENDED
================================================== */
