// Paste the studio's booking link (for example a Calendly URL) between the quotes.
// While it is empty, every "Book a call" button opens an email to the studio.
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
