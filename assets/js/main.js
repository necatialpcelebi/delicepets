/* =========================================================
   Delice Pets — interactions
   Vanilla JS, no dependencies. Progressive & accessible.
   ========================================================= */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Current year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Seamless marquee (duplicate content once) ---- */
  var marquee = document.getElementById("marquee");
  if (marquee) {
    marquee.innerHTML += marquee.innerHTML;
  }

  /* ---- Sticky header shadow ---- */
  var header = document.getElementById("header");
  var onScroll = function () {
    if (window.scrollY > 8) header.classList.add("is-stuck");
    else header.classList.remove("is-stuck");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Mobile drawer ---- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("menuToggle");
  var backdrop = document.getElementById("navBackdrop");
  var drawerClose = document.getElementById("drawerClose");

  function openMenu() {
    nav.classList.add("is-open");
    backdrop.classList.add("is-on");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    nav.classList.remove("is-open");
    backdrop.classList.remove("is-on");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (toggle) toggle.addEventListener("click", openMenu);
  if (backdrop) backdrop.addEventListener("click", closeMenu);
  if (drawerClose) drawerClose.addEventListener("click", closeMenu);

  // close drawer when a real link is tapped
  nav.querySelectorAll("a[href]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) closeMenu();
    });
  });
  // escape closes
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) closeMenu();
  });

  /* ---- Smooth scroll for in-page anchors ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    a.addEventListener("click", function (e) {
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
    });
  });

  /* ---- Cart counter + toast ---- */
  var cartCount = document.getElementById("cartCount");
  var count = 0;
  var toast = document.getElementById("toast");
  var toastText = document.getElementById("toastText");
  var toastTimer;

  function showToast(msg) {
    if (toastText) toastText.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 2600);
  }

  document.querySelectorAll("[data-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      count += 1;
      cartCount.textContent = count;
      cartCount.classList.add("is-on");
      // little pop
      cartCount.style.transform = "scale(1.35)";
      setTimeout(function () { cartCount.style.transform = ""; }, 160);
      showToast("Ürün sepete eklendi");
    });
  });

  /* ---- Wishlist hearts (visual toggle) ---- */
  document.querySelectorAll(".product__fav").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var svg = btn.querySelector("svg");
      var active = btn.getAttribute("data-on") === "1";
      if (active) {
        btn.removeAttribute("data-on");
        svg.setAttribute("fill", "none");
      } else {
        btn.setAttribute("data-on", "1");
        svg.setAttribute("fill", "currentColor");
        showToast("İstek listesine eklendi");
      }
    });
  });

  /* ---- Newsletter ---- */
  var form = document.getElementById("newsForm");
  var email = document.getElementById("newsEmail");
  var note = document.getElementById("newsNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = (email.value || "").trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      note.classList.remove("is-ok");
      if (!ok) {
        note.textContent = "Lütfen geçerli bir e-posta adresi girin.";
        email.focus();
        return;
      }
      note.textContent = "Teşekkürler! DLC10 kodunuz hazır — ilk siparişinizde %10 indirim sizi bekliyor.";
      note.classList.add("is-ok");
      form.reset();
    });
  }

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          // small stagger for siblings entering together
          var delay = Math.min(i * 60, 240);
          setTimeout(function () { entry.target.classList.add("is-in"); }, delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- Cart button feedback ---- */
  var cartBtn = document.getElementById("cartBtn");
  if (cartBtn) {
    cartBtn.addEventListener("click", function () {
      if (count === 0) showToast("Sepetiniz henüz boş");
      else showToast(count + " ürün sepetinizde");
    });
  }
})();
