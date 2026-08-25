/**
 * contact.js
 * Lightweight front-end handling for the reservation form. There is no
 * backend in this project, so a valid submission simply confirms
 * receipt to the guest.
 */

(function () {
  "use strict";

  var form = document.querySelector("[data-reservation-form]");
  var status = document.querySelector("[data-form-status]");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var name = form.elements["name"].value.trim();
    var date = form.elements["date"].value;
    var time = form.elements["time"].value;
    var guests = form.elements["guests"].value;

    if (status) {
      status.textContent =
        "Thank you, " +
        name +
        ". Your table for " +
        guests +
        " on " +
        date +
        " at " +
        time +
        " has been requested. Our host will confirm shortly by phone or email.";
    }

    form.reset();
  });
})();
