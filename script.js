// Paste the studio's booking link (for example a Calendly URL) between the quotes.
// While it is empty, "Start a project" buttons lead to the inquiry form.
const BOOKING_URL = "";

if (BOOKING_URL) {
  document.querySelectorAll("[data-book]").forEach((a) => {
    a.href = BOOKING_URL;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

const burger = document.querySelector(".burger");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.hidden = !open;
  burger.setAttribute("aria-expanded", String(open));
  burger.textContent = open ? "Close" : "Menu";
  document.body.style.overflow = open ? "hidden" : "";
}

burger.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });
window.matchMedia("(min-width: 1101px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

// Project filter on the work page.
const chips = document.querySelectorAll("[data-filter]");
chips.forEach((chip) => chip.addEventListener("click", () => {
  const filter = chip.dataset.filter;
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  document.querySelectorAll(".works--all [data-filters]").forEach((card) => {
    card.hidden = filter !== "all" && !card.dataset.filters.split(" ").includes(filter);
  });
}));

// The contact form has no server yet: it opens a prepared email to the studio.
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const body = [
      "Name: " + d.get("name"),
      "Email: " + d.get("email"),
      "Brand or company name: " + d.get("brand"),
      "Website or Instagram: " + d.get("website"),
      "Services: " + d.getAll("service").join(", "),
      "Estimated budget: " + d.get("budget"),
      "Ideal timeline: " + d.get("timing"),
      "",
      "What are you building?",
      d.get("details"),
    ].join("\n");
    const subject = "Project enquiry: " + (d.get("brand") || d.get("name"));
    window.location.href = "mailto:dariashiian@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
}

if (BOOKING_URL) {
  document.querySelectorAll("[data-booking-only]").forEach((el) => { el.hidden = false; });
}

document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

const feature = document.querySelector(".cover-feature");
if (feature) {
  const slides = Array.from(feature.querySelectorAll(".feature-slide"));
  const controls = feature.querySelector(".feature-tools");
  let current = 0;
  controls.hidden = false;
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-direction]");
    if (!button) return;
    slides[current].hidden = true;
    current = (current + Number(button.dataset.direction) + slides.length) % slides.length;
    slides[current].hidden = false;
  });
}
