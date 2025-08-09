// Toggle dark mode
function toggleDarkMode() {
  const html = document.documentElement;
  html.classList.toggle("dark");
}

const words = ["Clean", "Modern", "Responsive", "Fast", "Beautiful"];
const typedSpan = document.querySelector(".typed-word");

if (!typedSpan) {
  console.error("Element with class 'typed-word' not found.");
}

const delay = {
  typing: 120,
  erasing: 80,
  newWord: 1000,
};

let wordIndex = 0;
let charIndex = 0;
const colors = ["#00fff7ff", "#007BFF", "#f59e0b", "#E83E8C", "#FFB400"];

function type() {
  if (charIndex < words[wordIndex].length) {
    typedSpan.textContent += words[wordIndex].charAt(charIndex);
    typedSpan.style.color = colors[wordIndex % colors.length];
    charIndex++;
    setTimeout(type, delay.typing);
  } else {
    setTimeout(erase, delay.newWord);
  }
}

function erase() {
  if (charIndex > 0) {
    typedSpan.textContent = words[wordIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, delay.erasing);
  } else {
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, 500); // pause before typing new word
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (typedSpan && words.length) setTimeout(type, 500);
});

// Mobile menu toggle - add this to your index.js
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      mobileMenu.classList.toggle("flex");
    });
  }

  // Close menu when clicking on menu links
  document.querySelectorAll(".mobile-menu-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("flex");
    });
  });
});

AOS.init({
  duration: 1000,
  once: true,
});

// Accordion functionality
document.querySelectorAll(".faq-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    const icon = button.querySelector("svg");

    answer.classList.toggle("hidden");
    icon.classList.toggle("rotate-180");
  });
});

// Update year dynamically
document.getElementById("year").textContent = new Date().getFullYear();

const navWrapper = document.getElementById("navWrapper");
const mainNav = document.getElementById("mainNav");

window.addEventListener("scroll", () => {
  const isDesktop = window.innerWidth >= 1024;

  if (window.scrollY > 150 && isDesktop) {
    navWrapper.classList.add("w-full");
    navWrapper.classList.remove("max-w-[100vw]");

    mainNav.classList.add("shadow-lg", "border-gray-700");
  } else {
    navWrapper.classList.remove("w-full");
    navWrapper.classList.add("max-w-[100vw]");

    mainNav.classList.remove("shadow-lg", "border-gray-700");
  }
});
