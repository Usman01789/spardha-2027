/* ============================================================
   SPARDHA 2027 — Shared interactions
   Navigation, countdown timer, reveal animation and toasts.
   ============================================================ */

/* ---------- Mobile navigation ---------- */
(function initNav() {
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", function () {
    var isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  links.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && links.classList.contains("open")) {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
})();

/* ---------- Countdown ---------- */
function startCountdown(targetISO, container) {
  if (!container) return null;

  var target = new Date(targetISO).getTime();
  var fields = {
    days: container.querySelector('[data-unit="days"]'),
    hours: container.querySelector('[data-unit="hours"]'),
    minutes: container.querySelector('[data-unit="minutes"]'),
    seconds: container.querySelector('[data-unit="seconds"]')
  };

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function tick() {
    var diff = target - Date.now();

    if (diff <= 0) {
      Object.keys(fields).forEach(function (key) {
        if (fields[key]) fields[key].textContent = "00";
      });
      var label = container.parentElement && container.parentElement.querySelector("[data-countdown-label]");
      if (label) label.textContent = "The tournament is live now";
      return;
    }

    var seconds = Math.floor(diff / 1000);
    var days = Math.floor(seconds / 86400);
    var hours = Math.floor((seconds % 86400) / 3600);
    var minutes = Math.floor((seconds % 3600) / 60);
    var secs = seconds % 60;

    if (fields.days) fields.days.textContent = pad(days);
    if (fields.hours) fields.hours.textContent = pad(hours);
    if (fields.minutes) fields.minutes.textContent = pad(minutes);
    if (fields.seconds) fields.seconds.textContent = pad(secs);
  }

  tick();
  return setInterval(tick, 1000);
}

(function initHeroCountdown() {
  var countdown = document.getElementById("heroCountdown");
  if (!countdown || typeof SPARDHA === "undefined") return;
  startCountdown(SPARDHA.startISO, countdown);
})();

/* ---------- Scroll reveal ---------- */
(function initReveal() {
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach(function (item) {
      item.classList.add("in");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach(function (item) {
    observer.observe(item);
  });
})();

/* ---------- Toast notifications ---------- */
function showToast(message, type) {
  var toast = document.getElementById("toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  toast.innerHTML = message;
  toast.classList.toggle("error", type === "error");
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(function () {
    toast.classList.remove("show");
  }, 4200);
}

/* ---------- Small shared utilities ---------- */
function formatDate(isoDate) {
  var date = new Date(isoDate + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function setFieldError(input, message) {
  if (!input) return;
  var field = input.closest(".field");
  var error = field ? field.querySelector(".error-msg") : null;

  if (field) {
    field.classList.toggle("invalid", Boolean(message));
    field.classList.toggle("valid", !message && input.value.trim() !== "");
  }

  if (error) {
    error.textContent = message || "";
    error.classList.toggle("show", Boolean(message));
  }

  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function clearFormErrors(form) {
  form.querySelectorAll(".field").forEach(function (field) {
    field.classList.remove("invalid", "valid");
  });
  form.querySelectorAll(".error-msg").forEach(function (error) {
    error.textContent = "";
    error.classList.remove("show");
  });
}

/* ---------- Footer year ---------- */
(function initYear() {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
