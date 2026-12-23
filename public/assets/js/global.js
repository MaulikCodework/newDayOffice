/* global.js - behaviour shared by every page */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- Back to top button ----- */
  var toTop = document.getElementById("back-to-top");
  if (toTop) {
    var toggleToTop = function () {
      toTop.classList.toggle("is-visible", window.scrollY > 400);
    };
    toggleToTop();
    window.addEventListener("scroll", toggleToTop, { passive: true });

    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      // Move keyboard focus to the top of the page so it is not lost
      var skip = document.querySelector(".skip-link");
      if (skip) {
        skip.focus({ preventScroll: true });
      }
    });
  }

  /* ----- Header menu: focus handling and Escape key ----- */
  var menu = document.getElementById("site-menu");
  var menuButton = document.querySelector(".menu-btn");

  if (menu && menuButton && window.bootstrap) {
    menu.addEventListener("shown.bs.collapse", function () {
      var first = menu.querySelector("a");
      if (first) {
        first.focus();
      }
    });

    menu.addEventListener("hidden.bs.collapse", function () {
      menuButton.focus();
    });

    menu.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  }
})();
