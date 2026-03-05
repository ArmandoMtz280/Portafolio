import { Home, About, Projects, Contact } from "./views.js";



const app = document.getElementById("app");

const routes = {
  "/": Home,
  "/about": About,
  "/projects": Projects,
  "/contact": Contact
};

function router() {
  const path = window.location.pathname;
  const view = routes[path] || Home;
  app.innerHTML = view();
}

function navigateTo(url) {
  history.pushState(null, null, url);
  router();
}

// Captura clicks en enlaces internos
document.addEventListener("click", e => {
  const link = e.target.closest("[data-link]");
  if (!link) return;

  e.preventDefault();
  navigateTo(link.getAttribute("href"));
});

// Maneja botón atrás/adelante
window.addEventListener("popstate", router);

// Render inicial
router();

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

/* Cerrar menú al navegar */
document.addEventListener("click", e => {
  const link = e.target.closest("[data-link]");
  if (!link) return;

  navLinks.classList.remove("active");
  hamburger.classList.remove("active");
});