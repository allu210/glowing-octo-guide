/**
 * Radhakrishna Comforts Lodge — Site Scripts
 * Mobile menu toggle, footer year, smooth scroll
 */

(function () {
  "use strict";

  var header = document.getElementById("header");
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  var yearEl = document.getElementById("year");

  /* ---------- Footer: Auto-update current year ---------- */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Mobile menu toggle ---------- */
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      mainNav.classList.toggle("is-open");
      var isOpen = mainNav.classList.contains("is-open");
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Toggle menu");
    });

    // Close menu when a nav link is clicked (anchor links)
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
      });
    });

    // Optional: close menu when clicking outside
    document.addEventListener("click", function (e) {
      if (mainNav.classList.contains("is-open") && !mainNav.contains(e.target) && !navToggle.contains(e.target)) {
        mainNav.classList.remove("is-open");
      }
    });
  }
})();
