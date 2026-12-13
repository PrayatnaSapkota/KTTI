/*
  KTTI static website controls + EmailJS enrollment form.

  Paste the three values from your EmailJS dashboard below.
  They are client-side EmailJS values and are expected to be present in this file
  for a static GitHub / Cloudflare Pages website.
*/
const EMAILJS_SERVICE_ID = "service_fsri808";
const EMAILJS_TEMPLATE_ID = "template_8fslobp";
const EMAILJS_PUBLIC_KEY = "moobRUsxpk3LX9Mjc";

const modal = document.querySelector("#enroll-modal");
const menu = document.querySelector(".main-nav");
const menuButton = document.querySelector(".menu-toggle");
const header = document.querySelector("#site-header");

function openEnrollment() {
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  const firstInput = modal.querySelector("input");
  if (firstInput) setTimeout(() => firstInput.focus(), 0);
}

function closeEnrollment() {
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-open-enroll]").forEach((button) => button.addEventListener("click", openEnrollment));
document.querySelectorAll("[data-close-enroll]").forEach((button) => button.addEventListener("click", closeEnrollment));

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeEnrollment();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeEnrollment();
});

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

window.addEventListener("scroll", () => {
  if (header) header.classList.toggle("scrolled", window.scrollY > 20);
});

const currentFile = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".main-nav a").forEach((link) => {
  const href = link.getAttribute("href") || "";
  const linkFile = href.split("#")[0] || "index.html";
  if (linkFile === currentFile && !href.includes("#")) link.classList.add("active");
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const enrollmentForm = document.querySelector("[data-enroll-form]");
if (enrollmentForm) {
  enrollmentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const status = enrollmentForm.querySelector("[data-form-status]");
    const submitButton = enrollmentForm.querySelector("[data-submit-enroll]");
    const missingConfiguration = [EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY]
      .some((value) => !value || value.includes("PASTE_YOUR"));

    if (missingConfiguration) {
      status.textContent = "EmailJS is not configured yet. Add the three EmailJS values at the top of site.js.";
      return;
    }

    if (!window.emailjs || typeof window.emailjs.sendForm !== "function") {
      status.textContent = "Email service could not start. Please refresh the page and try again.";
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    status.textContent = "";

    try {
      window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      await window.emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, enrollmentForm);
      enrollmentForm.reset();
      status.textContent = "Message sent! We’ll get back to you soon about upcoming programs.";
      submitButton.textContent = "Message Sent";
    } catch (error) {
      console.error("EmailJS error:", error);
      status.textContent = "Something went wrong. Please try again or contact KTTI directly.";
      submitButton.textContent = "Submit Interest";
    } finally {
      submitButton.disabled = false;
    }
  });
}





// ==========================================
// KTTI OFFICIAL NOTICE POPUP
// ==========================================

const kttiNotice = document.getElementById("ktti-notice");

if (kttiNotice) {

  const closeButtons =
    kttiNotice.querySelectorAll("[data-close-notice]");

  let dismissed = false;

  try {
    dismissed =
      sessionStorage.getItem("ktti-notice-dismissed") === "true";
  } catch (error) {
    console.warn("Notice storage unavailable.");
  }

  // Automatically display the notice
  if (!dismissed) {
    kttiNotice.hidden = false;
    document.body.classList.add("notice-open");
  }

  // Close popup
  function closeKttiNotice() {
    kttiNotice.hidden = true;
    document.body.classList.remove("notice-open");

    try {
      sessionStorage.setItem("ktti-notice-dismissed", "true");
    } catch (error) {
      console.warn("Could not save notice dismissal.");
    }
  }

  // X and Close Notice buttons
  closeButtons.forEach(button => {
    button.addEventListener("click", closeKttiNotice);
  });

  // Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !kttiNotice.hidden) {
      closeKttiNotice();
    }
  });
}
