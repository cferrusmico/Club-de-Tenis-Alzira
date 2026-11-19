/**
 * Club de Tenis Alzira — Phase 1 interactions
 *
 * Membership enquiries are sent to this address for now.
 */
(function () {
  "use strict";

  const MEMBERSHIP_EMAIL = "cferrusmico@gmail.com";

  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const siteHeader = document.querySelector(".site-header");
  const navLinks = siteNav ? siteNav.querySelectorAll("a") : [];
  const form = document.getElementById("membership-form");
  const formStatus = document.getElementById("form-status");
  const revealItems = document.querySelectorAll(
    ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale"
  );
  const accessLinks = document.querySelectorAll('a[href="#acceso"]');
  const toast = document.getElementById("access-toast");
  let toastTimer;

  function setNavOpen(isOpen) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    siteNav.classList.toggle("is-open", isOpen);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!open);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNavOpen(false);
    });
  }

  function onScrollHeader() {
    if (!siteHeader) return;
    const hero = document.querySelector(".hero");
    const headerHeight = siteHeader.offsetHeight;
    const threshold = hero
      ? hero.offsetTop + hero.offsetHeight - headerHeight
      : headerHeight;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > threshold);
  }

  window.addEventListener("scroll", onScrollHeader, { passive: true });
  window.addEventListener("resize", onScrollHeader);
  onScrollHeader();

  function showAccessToast() {
    if (!toast) return;
    toast.hidden = false;
    requestAnimationFrame(function () {
      toast.classList.add("is-visible");
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
      setTimeout(function () {
        toast.hidden = true;
      }, 250);
    }, 3200);
  }

  accessLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      setNavOpen(false);
      showAccessToast();
    });
  });

  function revealOnScroll() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 9;
  }

  function setFieldValidity(input, valid) {
    input.classList.toggle("is-invalid", !valid);
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const emailInput = form.elements.namedItem("email");
      const phoneInput = form.elements.namedItem("phone");
      const honeypot = form.elements.namedItem("company");

      if (honeypot && honeypot.value.trim() !== "") {
        return;
      }

      const email = emailInput ? emailInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const emailOk = isValidEmail(email);
      const phoneOk = isValidPhone(phone);

      if (emailInput) setFieldValidity(emailInput, emailOk);
      if (phoneInput) setFieldValidity(phoneInput, phoneOk);

      if (!emailOk || !phoneOk) {
        if (formStatus) {
          formStatus.textContent = "Revisa el email y el teléfono e inténtalo de nuevo.";
          formStatus.classList.add("is-error");
          formStatus.classList.remove("is-success");
        }
        return;
      }

      const subject = encodeURIComponent("Solicitud de información — Hazte socio");
      const body = encodeURIComponent(
        "Hola,\n\nMe interesa hacerme socio del Club de Tenis Alzira.\n\n" +
          "Email: " +
          email +
          "\nTeléfono: " +
          phone +
          "\n\nGracias."
      );

      if (formStatus) {
        formStatus.textContent = "Abriendo tu aplicación de correo…";
        formStatus.classList.remove("is-error");
        formStatus.classList.add("is-success");
      }

      window.location.href =
        "mailto:" + MEMBERSHIP_EMAIL + "?subject=" + subject + "&body=" + body;
    });
  }

  revealOnScroll();
})();
