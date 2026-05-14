// ================================
// Page Load Animation
// ================================
window.addEventListener("load", function () {
  const pageWrapper = document.querySelector(".page-wrapper");

  pageWrapper.classList.add("loaded");
});


// ================================
// Smooth Scroll for Scroll Button
// ================================
const scrollButton = document.querySelector(".scroll-down");

scrollButton.addEventListener("click", function (event) {
  event.preventDefault();

  const aboutSection = document.querySelector("#about");

  aboutSection.scrollIntoView({
    behavior: "smooth"
  });
});


// ================================
// Simple Active Nav Link Interaction
// ================================
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {
  link.addEventListener("mouseenter", function () {
    navLinks.forEach(function (nav) {
      nav.classList.remove("active");
    });

    link.classList.add("active");
  });

  link.addEventListener("mouseleave", function () {
    link.classList.remove("active");
  });
});