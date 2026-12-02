// THERA BEAUTY GLOW — interactions
const WHATSAPP_NUMBER = "628XXXXXXXXXX"; // Replace with the clinic's real number (digits only).

const header = document.querySelector("#siteHeader");
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

function updateHeader() {
  const hero = document.querySelector("#home");
  const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
  header.classList.toggle("scrolled-light", heroBottom <= header.offsetHeight);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", updateHeader);

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Reveal content as it enters the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

// Gallery lightbox.
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxClose = document.querySelector("#lightboxClose");
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = image.alt;
    lightbox.hidden = false;
    lightboxClose.focus();
    document.body.style.overflow = "hidden";
  });
});
function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = "";
}
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});

// Reservation request: validate, preview, then hand off to WhatsApp.
const bookingForm = document.querySelector("#bookingForm");
const bookingPreview = document.querySelector("#bookingPreview");
const formError = document.querySelector("#formError");
const previewDetails = document.querySelector("#previewDetails");
const editBooking = document.querySelector("#editBooking");
const confirmBooking = document.querySelector("#confirmBooking");
let bookingData = null;

const dateInput = bookingForm.elements.date;
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
dateInput.min = localToday;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  formError.textContent = "";
  if (!bookingForm.reportValidity()) return;

  const data = new FormData(bookingForm);
  const phone = String(data.get("phone")).trim();
  if (!/^[+()\d\s.-]{8,20}$/.test(phone)) {
    formError.textContent = "Please enter a valid WhatsApp number.";
    bookingForm.elements.phone.focus();
    return;
  }
  if (data.get("date") < localToday) {
    formError.textContent = "Please choose today or a future date.";
    dateInput.focus();
    return;
  }

  bookingData = Object.fromEntries(data.entries());
  const rows = [
    ["Full name", bookingData.name],
    ["WhatsApp", bookingData.phone],
    ["Treatment", bookingData.treatment],
    ["Preferred date", bookingData.date],
    ["Preferred time", bookingData.time],
    ["Additional notes", bookingData.notes || "—"]
  ];
  previewDetails.innerHTML = rows.map(([label, value]) =>
    `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`
  ).join("");

  bookingForm.hidden = true;
  bookingPreview.hidden = false;
  bookingPreview.scrollIntoView({ behavior: "smooth", block: "center" });
});

editBooking.addEventListener("click", () => {
  bookingPreview.hidden = true;
  bookingForm.hidden = false;
  bookingForm.scrollIntoView({ behavior: "smooth", block: "center" });
});

confirmBooking.addEventListener("click", () => {
  if (!bookingData) return;
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Demo mode: please replace WHATSAPP_NUMBER in js/script.js with the clinic's real WhatsApp number before using this form.");
    return;
  }
  const message = [
    "Hello THERA BEAUTY GLOW, I would like to request an appointment.",
    "",
    `Name: ${bookingData.name}`,
    `WhatsApp: ${bookingData.phone}`,
    `Treatment: ${bookingData.treatment}`,
    `Preferred date: ${bookingData.date}`,
    `Preferred time: ${bookingData.time}`,
    `Notes: ${bookingData.notes || "- "}`,
    "",
    "I understand this is a request and the appointment is subject to confirmation."
  ].join("\n");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = new Date().getFullYear();
