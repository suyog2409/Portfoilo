// Enable animation
const fadeElements = document.querySelectorAll(".fade-up");

function revealOnScroll() {
  fadeElements.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// MOBILE MENU
function toggleMenu() {
  document.getElementById("nav").classList.toggle("open");
}

function closeMenu() {
  document.getElementById("nav").classList.remove("open");
}
