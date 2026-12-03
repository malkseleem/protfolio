/**
 * Malk Seleem portfolio interactions.
 *
 * Private forms and files are connected from CONFIG only.
 * Leave the endpoints empty until a real service is ready.
 * Submitted feedback is never written into the page.
 *
 * CV
 *   1. Save the PDF as assets/cv/Malk-Seleem-CV.pdf
 *   2. Set cvAvailable to true
 *
 * Certificates
 *   1. Save each original PDF at the path in CERTIFICATES
 *   2. Set that item's available value to true
 *   Image files (.png, .jpg, .jpeg, .webp) preview as images.
 *   PDF files preview in a frame.
 *
 * Forms
 *   Create two separate Formspree forms (contact, and private feedback)
 *   that deliver only to Malk's inbox. Paste each endpoint below.
 *   https://formspree.io/f/yourFormId
 *   Do not use a service that publishes submissions on a public page.
 */

const CONFIG = {
  cvPath: "assets/cv/Malk-Seleem-CV.pdf",
  cvAvailable: false,
  contactEndpoint: "",
  feedbackEndpoint: ""
};

const CERTIFICATES = {
  "assets/certificates/hp-life-cybersecurity-awareness.pdf": false,
  "assets/certificates/hp-life-ai-for-beginners.pdf": false,
  "assets/certificates/hp-life-data-science-analytics.pdf": false,
  "assets/certificates/hp-life-effective-leadership.pdf": false,
  "assets/certificates/hp-life-effective-presentations.pdf": false,
  "assets/certificates/nti-itida-linux-red-hat.pdf": false
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobileNavQuery = window.matchMedia("(max-width: 1120px)");

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  initHeader();
  initNav();
  initScrollSpy();
  initReveal();
  initDialogs();
  initCertificates();
  initCv();
  initRequests();
  initForm(document.getElementById("contact-form"), {
    endpoint: CONFIG.contactEndpoint,
    statusId: "contact-status",
    subject: "Portfolio contact — Malk Seleem",
    success: "Your message was sent privately to Malk. It will not appear on this website.",
    unconfigured: "This message was not sent or saved. The contact form is not connected yet. Please use email, LinkedIn, or WhatsApp instead."
  });
  initForm(document.getElementById("feedback-form"), {
    endpoint: CONFIG.feedbackEndpoint,
    statusId: "feedback-status",
    subject: "Private portfolio feedback — Malk Seleem",
    success: "Thank you. Your feedback was sent privately to Malk and is not shown on this portfolio.",
    unconfigured: "Your feedback was not sent or saved. Private delivery is not connected yet, and nothing was stored on this page. Please use email or WhatsApp if you would like a reply now."
  });
  initBackToTop();
});

function initHeader() {
  const header = document.querySelector("[data-header]");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  const label = toggle.querySelector(".sr-only");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    const mobile = mobileNavQuery.matches;
    document.body.classList.toggle("nav-open", open && mobile);
    menu.setAttribute("aria-hidden", mobile && !open ? "true" : "false");
    if (label) label.textContent = open ? "Close menu" : "Open menu";
    if (open) {
      const first = menu.querySelector("a");
      if (first) first.focus();
    }
  };

  setOpen(false);

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  mobileNavQuery.addEventListener("change", () => setOpen(false));
}

function initScrollSpy() {
  const links = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-42% 0px -48% 0px", threshold: 0.01 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((item) => observer.observe(item));
}

function initDialogs() {
  document.querySelectorAll("[data-open-dialog]").forEach((button) => {
    const dialog = document.getElementById(button.dataset.openDialog);
    if (!dialog) return;
    button.addEventListener("click", () => openDialog(dialog));
  });

  document.querySelectorAll("dialog.modal").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
    });
    dialog.querySelectorAll("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => dialog.close());
    });
  });

  document.addEventListener("keydown", (event) => {
    const open = document.querySelector("dialog[open]");
    if (!open || event.key !== "Tab") return;
    trapFocus(open, event);
  });
}

function openDialog(dialog) {
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
  document.body.classList.add("modal-open");
  const closeButton = dialog.querySelector(".modal-close");
  if (closeButton) closeButton.focus();
}

function trapFocus(dialog, event) {
  const focusable = [...dialog.querySelectorAll("a[href], button:not([disabled]), input, select, textarea, iframe")]
    .filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function initCertificates() {
  const dialog = document.getElementById("certificate-modal");
  if (!dialog) return;

  document.querySelectorAll("[data-certificate]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".cert-card");
      const title = card.querySelector("h3").textContent.trim();
      const issuer = card.querySelector(".cert-issuer").textContent.trim();
      const extra = [...card.querySelectorAll(".cert-date, .cert-extra li")].map((node) => node.textContent.trim());
      const file = button.dataset.file || "";

      dialog.querySelector("#certificate-modal-title").textContent = title;
      dialog.querySelector("#certificate-modal-issuer").textContent = issuer;
      dialog.querySelector("#certificate-modal-meta").textContent = extra.join(" · ");

      const preview = dialog.querySelector("#certificate-modal-preview");
      preview.replaceChildren();

      const available = CERTIFICATES[file] === true;
      if (!available) {
        preview.append(placeholderBlock(
          "The original certificate will appear in this window once the file is connected. The certificate design is not recreated here."
        ));
      } else {
        const frame = document.createElement("div");
        frame.className = "cert-preview-frame";
        if (/\.(png|jpe?g|webp)$/i.test(file)) {
          const image = document.createElement("img");
          image.src = file;
          image.alt = `${title} certificate from ${issuer}`;
          frame.append(image);
        } else {
          const frameView = document.createElement("iframe");
          frameView.src = file;
          frameView.title = `${title} certificate preview`;
          frame.append(frameView);
        }
        preview.append(frame);
      }

      openDialog(dialog);
    });
  });
}

function placeholderBlock(text) {
  const note = document.createElement("p");
  note.className = "placeholder-banner";
  const label = document.createElement("span");
  label.className = "placeholder-label";
  label.textContent = "Placeholder";
  note.append(label, document.createTextNode(` ${text}`));
  return note;
}

function initCv() {
  const button = document.getElementById("download-cv");
  const dialog = document.getElementById("cv-modal");
  if (!button || !dialog) return;

  button.addEventListener("click", () => {
    if (!CONFIG.cvAvailable) {
      openDialog(dialog);
      return;
    }

    const link = document.createElement("a");
    link.href = CONFIG.cvPath;
    link.download = "Malk-Seleem-CV.pdf";
    document.body.append(link);
    link.click();
    link.remove();
  });
}

function initRequests() {
  const serviceSelect = document.getElementById("contact-service");
  const packageSelect = document.getElementById("contact-package");
  const contact = document.getElementById("contact");

  document.querySelectorAll("[data-request-service]").forEach((button) => {
    button.addEventListener("click", () => {
      if (serviceSelect) {
        serviceSelect.value = button.dataset.requestService;
        flashField(serviceSelect);
      }
      moveToContact(contact, serviceSelect);
    });
  });

  document.querySelectorAll("[data-request-package]").forEach((button) => {
    button.addEventListener("click", () => {
      if (packageSelect) {
        packageSelect.value = button.dataset.requestPackage;
        flashField(packageSelect);
      }
      moveToContact(contact, packageSelect);
    });
  });
}

function moveToContact(section, field) {
  if (section) {
    section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }
  window.setTimeout(() => {
    if (field) field.focus();
  }, reduceMotion ? 0 : 350);
}

function flashField(field) {
  field.classList.add("select-picked");
  window.setTimeout(() => field.classList.remove("select-picked"), 1600);
}

function initForm(form, options) {
  if (!form) return;
  const status = document.getElementById(options.statusId);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const valid = validateForm(form);
    if (!valid) {
      setStatus(status, "error", "Please check the highlighted fields.");
      const firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const honeypot = form.querySelector("[name='_gotcha']");
    if (honeypot && honeypot.value.trim() !== "") {
      setStatus(status, "error", "The form could not be submitted.");
      return;
    }

    if (!options.endpoint) {
      setStatus(status, "unconfigured", options.unconfigured);
      return;
    }

    const submitButton = form.querySelector("[type='submit']");
    const originalLabel = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = "Sending…";
    setStatus(status, "pending", "Sending privately…");

    const data = new FormData(form);
    data.set("_subject", options.subject);

    try {
      const response = await fetch(options.endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      });

      if (!response.ok) throw new Error("Request failed");

      form.reset();
      clearErrors(form);
      setStatus(status, "success", options.success);
    } catch (error) {
      setStatus(status, "error", "The message could not be delivered. Please try again, or use email or WhatsApp.");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalLabel;
    }
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll("input, textarea, select").forEach((field) => {
    if (field.classList.contains("hp")) return;
    const message = fieldErrorMessage(field);
    const error = field.parentElement.querySelector(".field-error");
    if (message) {
      valid = false;
      field.setAttribute("aria-invalid", "true");
      if (error) error.textContent = message;
    } else {
      field.removeAttribute("aria-invalid");
      if (error) error.textContent = "";
    }
  });
  return valid;
}

function fieldErrorMessage(field) {
  const value = field.value.trim();
  const label = field.labels && field.labels[0] ? field.labels[0].textContent.replace("(optional)", "").trim() : "This field";

  if (field.required && value === "") {
    if (field.name === "message") return "Please write a message.";
    return `Please enter your ${label.toLowerCase()}.`;
  }

  if (field.type === "email" && value !== "" && !field.checkValidity()) {
    return "Please enter a valid email address.";
  }

  return "";
}

function clearErrors(form) {
  form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  form.querySelectorAll(".field-error").forEach((error) => {
    error.textContent = "";
  });
}

function setStatus(status, type, message) {
  if (!status) return;
  status.className = `form-status is-${type}`;
  status.textContent = message;
}

function initBackToTop() {
  const button = document.getElementById("to-top");
  if (!button) return;

  const onScroll = () => {
    button.classList.toggle("is-visible", window.scrollY > 600);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}
