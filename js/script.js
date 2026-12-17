// ===== Menu mobile =====
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

// Ouvre ou ferme le menu
function setMenu(open) {
  menu.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", open);
}

toggle.addEventListener("click", () => {
  setMenu(!menu.classList.contains("is-open"));
});

// Ferme le menu après un clic sur un lien
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// ===== Année automatique dans le footer =====
document.querySelector("#year").textContent = new Date().getFullYear();
