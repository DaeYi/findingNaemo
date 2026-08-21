/* NAEMO — findingnaemo.com
   Two small behaviours, no dependencies. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Key insights: highlight the row crossing the middle of the viewport,
          echoing the click-through build on the deck's insight slides. ------ */
  var items = document.querySelectorAll(".insights__item");
  if (items.length && !reduceMotion && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle("is-active", entry.isIntersecting);
      });
    }, { rootMargin: "-35% 0px -35% 0px", threshold: 0 });
    items.forEach(function (item) { observer.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add("is-active"); });
  }

  /* ---- Notify form ---------------------------------------------------------
     TODO: this is deliberately inert. No endpoint is wired up, and the input
     carries no name attribute, so nothing is submitted or stored anywhere.
     To make it real: set action/method on the <form> in index.html, give the
     input a name, and delete this whole block.
     ------------------------------------------------------------------------ */
  var form   = document.getElementById("notify-form");
  var email  = document.getElementById("notify-email");
  var status = document.getElementById("notify-status");

  if (form && email && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!email.value.trim() || !email.checkValidity()) {
        status.dataset.state = "error";
        status.textContent = "Please enter a valid email address.";
        email.focus();
        return;
      }

      delete status.dataset.state;
      status.textContent = "Thanks — we'll be in touch before launch.";
      form.hidden = true;
    });

    email.addEventListener("input", function () {
      if (status.dataset.state === "error") {
        delete status.dataset.state;
        status.textContent = "";
      }
    });
  }
})();
