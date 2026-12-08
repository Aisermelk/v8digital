const header = document.querySelector(".site-header");
const menuToggle = header.querySelector(".menu-toggle");
const navigation = document.getElementById(menuToggle.getAttribute("aria-controls"));

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

header.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuToggle.getAttribute("aria-expanded") !== "true") return;

  setMenuOpen(false);
  menuToggle.focus();
});

header.dataset.menuReady = "";
