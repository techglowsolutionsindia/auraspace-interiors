/* ==================================================
   01. GLOBAL WEBSITE INITIALIZATION STARTED
================================================== */

(() => {
  "use strict";

  let initialized = false;

  function initializeWebsite() {
    if (initialized) return;
    initialized = true;

    initializeHeaderHeight();
    initializePageExplore();
    initializeMobileNavigation();
    initializeActiveSectionTracking();
    initializeGlobalFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeWebsite, {
      once: true,
    });
  } else {
    initializeWebsite();
  }

  /* ==================================================
     02. HEADER HEIGHT SYNCHRONIZATION STARTED
  ================================================== */

  function initializeHeaderHeight() {
    const header = document.querySelector(".site-header");

    if (!header) return;

    const root = document.documentElement;

    function updateHeaderHeight() {
      const height = Math.ceil(header.getBoundingClientRect().height);

      if (height <= 0) return;

      const currentHeight = root.style.getPropertyValue("--header-height");

      const newHeight = `${height}px`;

      if (currentHeight !== newHeight) {
        root.style.setProperty("--header-height", newHeight);
      }
    }

    updateHeaderHeight();

    if ("ResizeObserver" in window) {
      const headerObserver = new ResizeObserver(updateHeaderHeight);

      headerObserver.observe(header);
    } else {
      window.addEventListener("resize", updateHeaderHeight);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateHeaderHeight);
    }

    window.addEventListener("load", updateHeaderHeight, {
      once: true,
    });
  }

  /* ==================================================
     02. HEADER HEIGHT SYNCHRONIZATION ENDED
  ================================================== */

  /* ==================================================
     03. MOBILE NAVIGATION STARTED
  ================================================== */

  function initializeMobileNavigation() {
    const header = document.querySelector(".site-header");
    const navToggle = document.querySelector(".nav-toggle");
    const navigation = document.getElementById("primary-navigation");

    if (!header || !navToggle || !navigation) return;

    const desktopMedia = window.matchMedia("(min-width: 1280px)");

    const openClass = "is-open";

    function isMenuOpen() {
      return navigation.classList.contains(openClass);
    }

    function openMenu() {
      if (desktopMedia.matches) return;

      navigation.classList.add(openClass);

      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", "Close navigation");
    }

    function closeMenu(restoreFocus = false) {
      navigation.classList.remove(openClass);

      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");

      if (restoreFocus && !desktopMedia.matches) {
        navToggle.focus();
      }
    }

    function toggleMenu() {
      if (isMenuOpen()) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    navToggle.addEventListener("click", toggleMenu);

    /* Close when a navigation link is selected */

    navigation.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a[href]");

      if (!link || !isMenuOpen()) return;

      closeMenu();

      if (navigation.contains(document.activeElement)) {
        navToggle.focus({ preventScroll: true });
      }
    });

    /* Close when the header CTA is selected */

    header.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;

      const cta = event.target.closest(".header-cta");

      if (cta && isMenuOpen()) {
        closeMenu();
      }
    });

    /* Close when clicking outside the header */

    document.addEventListener("click", (event) => {
      if (!isMenuOpen()) return;

      if (!header.contains(event.target)) {
        closeMenu();

        if (navigation.contains(document.activeElement)) {
          navToggle.focus({ preventScroll: true });
        }
      }
    });

    /* Escape-key accessibility */

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !event.defaultPrevented && isMenuOpen()) {
        closeMenu(true);
      }
    });

    /* Close when keyboard focus leaves the header */

    header.addEventListener("focusout", (event) => {
      if (!isMenuOpen()) return;

      if (event.relatedTarget && !header.contains(event.relatedTarget)) {
        closeMenu();
      }
    });

    /* Reset navigation when viewport changes */

    function handleBreakpointChange() {
      const focusInsideNavigation = navigation.contains(document.activeElement);

      closeMenu(!desktopMedia.matches && focusInsideNavigation);
    }

    if (typeof desktopMedia.addEventListener === "function") {
      desktopMedia.addEventListener("change", handleBreakpointChange);
    } else {
      desktopMedia.addListener(handleBreakpointChange);
    }

    /* Establish the initial closed state */

    closeMenu();
  }

  /* ==================================================
   03. MOBILE NAVIGATION ENDED
================================================== */

  /* ==================================================
     EXPLORE THIS PAGE DROPDOWN STARTED
  ================================================== */

  function initializePageExplore() {
    const dropdown = document.querySelector(".inner-page .page-explore");

    if (!dropdown) return;

    const toggle = dropdown.querySelector(".page-explore-toggle");
    const menu = dropdown.querySelector(".page-explore-menu");

    if (!toggle || !menu) return;

    const desktopMedia = window.matchMedia("(min-width: 1280px)");

    function isOpen() {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    function closeDropdown(restoreFocus = false) {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;

      if (restoreFocus) {
        toggle.focus({ preventScroll: true });
      }
    }

    function openDropdown() {
      toggle.setAttribute("aria-expanded", "true");
      menu.hidden = false;
    }

    toggle.addEventListener("click", () => {
      if (isOpen()) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    /* Close after selecting a section link */

    menu.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a[href]");

      if (link) {
        closeDropdown(true);
      }
    });

    /* Close when clicking outside the dropdown */

    document.addEventListener("click", (event) => {
      if (isOpen() && !dropdown.contains(event.target)) {
        closeDropdown(menu.contains(document.activeElement));
      }
    });

    /* Escape-key accessibility */

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) {
        event.preventDefault();
        closeDropdown(true);
      }
    });

    /* Close when keyboard focus leaves the dropdown */

    dropdown.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !dropdown.contains(event.relatedTarget)) {
        closeDropdown();
      }
    });

    /* Reset dropdown when navigation breakpoint changes */

    function handleBreakpointChange() {
      closeDropdown(
        desktopMedia.matches && menu.contains(document.activeElement),
      );
    }

    if (typeof desktopMedia.addEventListener === "function") {
      desktopMedia.addEventListener("change", handleBreakpointChange);
    } else {
      desktopMedia.addListener(handleBreakpointChange);
    }

    closeDropdown();
  }

  /* ==================================================
     EXPLORE THIS PAGE DROPDOWN ENDED
  ================================================== */

  /* ==================================================
     04. ACTIVE SECTION TRACKING STARTED
  ================================================== */

  function initializeActiveSectionTracking() {
    const header = document.querySelector(".site-header");
    const navigation = document.getElementById("primary-navigation");
    const sections = document.querySelectorAll("main section[id]");

    if (!header || !navigation || !sections.length) return;

    const navLinks = Array.from(
      navigation.querySelectorAll(
        '.nav-link[href^="#"], .page-explore-link[href^="#"]',
      ),
    );

    if (!navLinks.length) return;

    let framePending = false;

    function updateActiveSection() {
      const headerBottom = header.getBoundingClientRect().bottom;
      const availableHeight = Math.max(0, window.innerHeight - headerBottom);

      const activationPoint = headerBottom + availableHeight * 0.25;

      let activeSectionId = "";

      for (const section of sections) {
        const rect = section.getBoundingClientRect();

        if (rect.top <= activationPoint && rect.bottom > activationPoint) {
          activeSectionId = section.id;
          break;
        }
      }

      navLinks.forEach((link) => {
        const isActive =
          activeSectionId !== "" &&
          link.getAttribute("href") === `#${activeSectionId}`;

        if (isActive) {
          if (link.getAttribute("aria-current") !== "location") {
            link.setAttribute("aria-current", "location");
          }
        } else {
          link.removeAttribute("aria-current");
        }
      });

      framePending = false;
    }

    function scheduleUpdate() {
      if (framePending) return;

      framePending = true;
      window.requestAnimationFrame(updateActiveSection);
    }

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);

    scheduleUpdate();
  }

  /* ==================================================
   04. ACTIVE SECTION TRACKING ENDED
================================================== */

  /* ==================================================
     05. FOOTER LEGAL NAVIGATION STARTED
  ================================================== */

  async function initializeGlobalFooter() {
  const placeholder = document.getElementById("global-footer");

  if (!placeholder) {
    initializeFooterLegalNavigation();
    return;
  }

  try {
    const response = await fetch("components/footer.txt");

    if (!response.ok) {
      throw new Error(`Footer loading failed: ${response.status}`);
    }

    const footerHTML = await response.text();

placeholder.innerHTML = footerHTML.replace(
  /<!-- Code injected by live-server -->\s*<script\b[^>]*>[\s\S]*?<\/script>/gi,
  ""
);

    initializeFooterLegalNavigation();

  } catch (error) {
    console.error("Global footer loading error:", error);
    placeholder.textContent = "Footer temporarily unavailable.";
  }
}

function initializeFooterLegalNavigation() {
  const links = document.querySelectorAll(
    ".site-footer .footer-links a[href], " +
    ".site-footer .footer-legal-links a[href]"
  );

  links.forEach((link) => {
    const target = new URL(link.href, window.location.href);

    const isCurrentPage =
      target.origin === window.location.origin &&
      target.pathname === window.location.pathname &&
      target.hash === "" &&
      target.search === window.location.search;

    if (!isCurrentPage) return;

    const currentPage = document.createElement("span");

    currentPage.className = "is-current";
    currentPage.setAttribute("aria-current", "page");
    currentPage.textContent = link.textContent.trim();

    link.replaceWith(currentPage);
  });
}

  /* ==================================================
     05. FOOTER LEGAL NAVIGATION ENDED
  ================================================== */

})();

/* ==================================================
   01. GLOBAL WEBSITE INITIALIZATION ENDED
================================================== */

/* =================================================
   MODULAR KITCHENS — SMART STORAGE CAROUSEL STARTED
================================================== */

(() => {
  "use strict";

  function initializeStorageCarousel() {

    const carousel = document.querySelector(
      ".modular-kitchens-page .kitchen-storage-carousel"
    );

    if (!carousel) return;

    if (carousel.dataset.initialized === "true") return;

    const slides = Array.from(
      carousel.querySelectorAll(".storage-carousel-slide")
    );

    const dots = Array.from(
      carousel.querySelectorAll(".storage-carousel-dot")
    );

    const previousButton = carousel.querySelector(
      ".storage-carousel-prev"
    );

    const nextButton = carousel.querySelector(
      ".storage-carousel-next"
    );

    const status = carousel.querySelector(
      ".storage-carousel-status"
    );

    if (
      !slides.length ||
      slides.length !== dots.length ||
      !previousButton ||
      !nextButton
    ) return;

    carousel.dataset.initialized = "true";

    let currentIndex = 0;

    function showSlide(index, announce = true) {

      currentIndex =
        (index + slides.length) % slides.length;

      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex !== currentIndex;
      });

      dots.forEach((dot, dotIndex) => {

        const isActive = dotIndex === currentIndex;

        dot.classList.toggle("is-active", isActive);

        if (isActive) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }

      });

      if (status && announce) {

        const caption = slides[currentIndex]
          .querySelector("figcaption");

        status.textContent =
          `Image ${currentIndex + 1} of ${slides.length}` +
          (caption ? `: ${caption.textContent.trim()}` : "");

      }

    }

    previousButton.addEventListener("click", () => {
      showSlide(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
      showSlide(currentIndex + 1);
    });

    dots.forEach((dot, index) => {

      dot.addEventListener("click", () => {
        showSlide(index);
      });

      dot.disabled = false;

    });

    carousel.addEventListener("keydown", (event) => {

      if (event.key === "ArrowLeft") {

        event.preventDefault();
        showSlide(currentIndex - 1);

      } else if (event.key === "ArrowRight") {

        event.preventDefault();
        showSlide(currentIndex + 1);

      }

    });

    previousButton.disabled = false;
    nextButton.disabled = false;

    showSlide(0, false);

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeStorageCarousel,
      { once: true }
    );

  } else {

    initializeStorageCarousel();

  }

})();

/* =================================================
   MODULAR KITCHENS — SMART STORAGE CAROUSEL ENDED
================================================== */