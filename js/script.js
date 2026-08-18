console.log('Driving School V1');

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});