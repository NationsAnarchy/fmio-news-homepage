const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const siteNav = document.querySelector(".site-nav");
const overlay = document.querySelector(".overlay");

function openMenu() {
  siteNav.classList.add("open");
  overlay.classList.add("open");
}

function closeMenu() {
  siteNav.classList.remove("open");
  overlay.classList.remove("open");
}

menuToggle.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);
