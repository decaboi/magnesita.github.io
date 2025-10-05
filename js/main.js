/**
* main.js – Comportamientos interactivos del sitio
* Proyecto: Magnesita (MgCO3) – Venezuela
* Autor: Desarrollador Web
* Fecha: 2025
*/
// Suavizado de scroll al hacer clic en enlaces del menú
document.addEventListener('DOMContentLoaded', function () {
const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach(link => {
link.addEventListener('click', function (e) {
e.preventDefault();
const targetId = this.getAttribute('href');
const targetElement = document.querySelector(targetId);
if (targetElement) {
window.scrollTo({
top: targetElement.offsetTop - 80, // Compensar altura del navbar
behavior: 'smooth'
});
}
});
});
});
