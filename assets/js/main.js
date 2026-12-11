/* =========================================================
   trazo® — Interacciones
   Menú, progreso de scroll, reveals, contadores, formulario
   y pequeños detalles de movimiento.
   ========================================================= */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const header = document.querySelector("[data-header]");
  const progress = document.querySelector("[data-progress]");
  const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
  const sectionIds = ["inicio", "estudio", "servicios", "metodo", "contacto"];
  let scrollTicking = false;

  /* ---------- Header + scroll progress + active nav ---------- */
  const updateOnScroll = () => {
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    if (header) {
      header.dataset.scrolled = y > 32 ? "true" : "false";
    }

    if (progress) {
      const ratio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }

    if (navLinks.length) {
      let activeId = "";
      const marker = y + window.innerHeight * 0.38;

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) activeId = id;
      });

      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    scrollTicking = false;
  };

  const requestScrollUpdate = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  };

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateOnScroll();

  /* ---------- Mobile menu ---------- */
  const menu = document.querySelector("[data-menu]");
  const menuOpen = document.querySelector("[data-menu-open]");
  const menuClose = document.querySelector("[data-menu-close]");
  const menuFocusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const pageRegions = [
    header,
    document.querySelector("main"),
    document.querySelector("footer"),
    document.querySelector(".skip-link"),
  ].filter(Boolean);
  let lastFocusedElement = null;
  let menuIsOpen = false;

  const focusMenuFirstElement = () => {
    if (!menu) return;
    const first = menu.querySelector(menuFocusableSelector);
    if (first) first.focus({ preventScroll: true });
  };

  const openMenu = () => {
    if (!menu) return;
    lastFocusedElement = document.activeElement;
    menuIsOpen = true;
    menu.removeAttribute("inert");
    menu.setAttribute("aria-hidden", "false");
    menu.classList.add("is-open");
    menu.dataset.open = "true";
    if (menuOpen) menuOpen.setAttribute("aria-expanded", "true");
    pageRegions.forEach((region) => region.setAttribute("inert", ""));
    document.body.classList.add("menu-open");
    document.body.style.overflow = "hidden";
    window.setTimeout(focusMenuFirstElement, 120);
  };

  const closeMenu = (restoreFocus = true) => {
    if (!menu) return;
    menuIsOpen = false;
    menu.classList.remove("is-open");
    menu.dataset.open = "false";
    menu.setAttribute("aria-hidden", "true");
    menu.setAttribute("inert", "");
    if (menuOpen) menuOpen.setAttribute("aria-expanded", "false");
    pageRegions.forEach((region) => region.removeAttribute("inert"));
    document.body.classList.remove("menu-open");
    document.body.style.overflow = "";

    if (restoreFocus && lastFocusedElement) {
      const focusTarget = menuOpen || lastFocusedElement;
      window.setTimeout(() => {
        try {
          focusTarget.focus({ preventScroll: true });
        } catch {
          focusTarget.focus();
        }
      }, 60);
    }
  };

  if (menu && menuOpen) {
    menuOpen.addEventListener("click", openMenu);

    if (menuClose) {
      menuClose.addEventListener("click", () => closeMenu(true));
    }

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu(true));
    });

    document.addEventListener("keydown", (event) => {
      if (!menuIsOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab") return;

      const items = Array.from(menu.querySelectorAll(menuFocusableSelector)).filter(
        (element) => element.offsetParent !== null
      );

      if (!items.length) return;

      const firstItem = items[0];
      const lastItem = items[items.length - 1];

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 981px)");
    const closeOnDesktop = (event) => {
      if (event.matches && menuIsOpen) closeMenu(true);
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", closeOnDesktop);
    }
  }

  /* ---------- Preselect a service from the service cards ---------- */
  const serviceSelect = document.getElementById("service");

  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      if (!serviceSelect) return;
      const value = link.getAttribute("data-service");
      const matchingOption = Array.from(serviceSelect.options).find(
        (option) => option.value === value
      );
      if (matchingOption) serviceSelect.value = value;
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  const showEverything = () => {
    revealItems.forEach((item) => {
      item.dataset.in = "true";
    });
  };

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    showEverything();
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.in = "true";
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -7% 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ---------- Count-up numbers ---------- */
  const counters = Array.from(document.querySelectorAll("[data-count]"));

  const formatCounter = (value, element) => {
    const decimals = Number(element.dataset.decimals || 0);
    const pad = Number(element.dataset.pad || 0);
    const prefix = element.dataset.prefix || "";
    const suffix = element.dataset.suffix || "";
    let text = value.toFixed(decimals).replace(".", ",");
    if (pad > 0) text = text.padStart(pad, "0");
    return `${prefix}${text}${suffix}`;
  };

  const animateCounter = (element) => {
    if (element.dataset.animated === "true") return;
    element.dataset.animated = "true";

    const target = Number(element.dataset.count);
    const duration = 1500;
    const startTime = performance.now();

    if (!Number.isFinite(target)) return;

    const tick = (now) => {
      const progressValue = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progressValue, 3);
      element.textContent = formatCounter(target * eased, element);

      if (progressValue < 1) {
        window.requestAnimationFrame(tick);
      } else {
        element.textContent = formatCounter(target, element);
      }
    };

    window.requestAnimationFrame(tick);
  };

  if (counters.length && !reduceMotion.matches && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.65 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }

  /* ---------- Contact form (front-end demo) ---------- */
  const form = document.getElementById("contact-form");
  const successPanel = document.querySelector(".form-success");
  const formStatus = form ? form.querySelector(".form-status") : null;
  const submitButton = form ? form.querySelector('button[type="submit"]') : null;
  const submitLabel = form ? form.querySelector("[data-submit-label]") : null;
  const honeypot = form ? form.querySelector("#company") : null;

  const validators = {
    name: (input) =>
      input.value.trim().length >= 2 ? "" : "Escribí tu nombre para saber con quién hablamos.",
    email: (input) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())
        ? ""
        : "Escribí un mail válido para poder responderte.",
    service: (input) => (input.value ? "" : "Elegí el servicio que más te encaje."),
    message: (input) =>
      input.value.trim().length >= 10
        ? ""
        : "Contanos un poco más (mínimo 10 caracteres).",
    consent: (input) =>
      input.checked ? "" : "Necesitamos tu permiso para poder responderte.",
  };

  const clearFieldError = (input) => {
    const field = input.closest(".field");
    const errorId = input.getAttribute("aria-describedby");
    const errorElement = errorId ? document.getElementById(errorId) : null;

    if (field) delete field.dataset.invalid;
    input.removeAttribute("aria-invalid");
    if (errorElement) errorElement.textContent = "";
  };

  const showFieldError = (input, message) => {
    const field = input.closest(".field");
    const errorId = input.getAttribute("aria-describedby");
    const errorElement = errorId ? document.getElementById(errorId) : null;

    if (field) field.dataset.invalid = "true";
    input.setAttribute("aria-invalid", "true");
    if (errorElement) errorElement.textContent = message;
  };

  const validateField = (input) => {
    const validator = validators[input.name];
    if (!validator) return true;
    const message = validator(input);
    if (message) {
      showFieldError(input, message);
      return false;
    }
    clearFieldError(input);
    return true;
  };

  if (form) {
    const requiredFields = Array.from(
      form.querySelectorAll("input[required], select[required], textarea[required]")
    );

    requiredFields.forEach((input) => {
      const eventName =
        input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "input";

      input.addEventListener(eventName, () => {
        if (input.getAttribute("aria-invalid") === "true") {
          validateField(input);
        }
      });

      input.addEventListener("blur", () => {
        if (input.value.trim() || input.type === "checkbox") validateField(input);
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (honeypot && honeypot.value.trim() !== "") {
        return;
      }

      let firstInvalid = null;

      requiredFields.forEach((input) => {
        const isValid = validateField(input);
        if (!isValid && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        if (formStatus) formStatus.textContent = "Revisá los campos marcados para continuar.";
        firstInvalid.focus();
        return;
      }

      if (formStatus) formStatus.textContent = "";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute("aria-busy", "true");
      }
      if (submitLabel) submitLabel.textContent = "Enviando…";

      // Demo estática: aquí conectarías tu endpoint, CRM o servicio de email.
      window.setTimeout(() => {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.removeAttribute("aria-busy");
        }
        if (submitLabel) submitLabel.textContent = "Enviar mensaje";

        form.reset();
        requiredFields.forEach(clearFieldError);
        form.hidden = true;

        if (successPanel) {
          successPanel.hidden = false;
          successPanel.setAttribute("tabindex", "-1");
          successPanel.focus({ preventScroll: true });
        }
      }, reduceMotion.matches ? 100 : 850);
    });

    const resetButton = document.querySelector("[data-form-reset]");
    if (resetButton) {
      resetButton.addEventListener("click", () => {
        if (successPanel) {
          successPanel.hidden = true;
          successPanel.removeAttribute("tabindex");
        }
        form.hidden = false;
        requiredFields.forEach(clearFieldError);
        if (formStatus) formStatus.textContent = "";
        const firstField = form.querySelector("#name");
        if (firstField) {
          firstField.focus({ preventScroll: true });
        }
      });
    }
  }

  /* ---------- Magnetic buttons (desktop only) ---------- */
  if (finePointer.matches && !reduceMotion.matches) {
    document.querySelectorAll(".magnetic").forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);

        element.style.setProperty("--mx", `${x * 0.16}px`);
        element.style.setProperty("--my", `${y * 0.22}px`);
      });

      element.addEventListener("pointerleave", () => {
        element.style.setProperty("--mx", "0px");
        element.style.setProperty("--my", "0px");
      });
    });
  }

  /* ---------- Current year ---------- */
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();
