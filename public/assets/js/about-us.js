/* about-us.js - behaviour used only on the About Us page */
(function () {
  "use strict";

  /* ----- Story video modal -----
     The video only loads when the modal opens and is removed when it
     closes, so it stops playing and does not slow the page down. */
  var modal = document.getElementById("story-modal");
  if (!modal) {
    return;
  }

  var frame = modal.querySelector("iframe");
  var source = frame ? frame.getAttribute("data-src") : "";

  modal.addEventListener("show.bs.modal", function () {
    if (frame && source) {
      var joiner = source.indexOf("?") === -1 ? "?" : "&";
      frame.setAttribute("src", source + joiner + "autoplay=1");
    }
  });

  modal.addEventListener("hidden.bs.modal", function () {
    if (frame) {
      frame.setAttribute("src", "");
    }
  });
})();
