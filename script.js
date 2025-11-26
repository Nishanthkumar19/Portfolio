// Typed.js animation for intro text
const typed = new Typed(".typed-text", {
  strings: ["Aspiring Full-Stack Developer", "UI/UX Enthusiast", "JavaScript Learner"],
  typeSpeed: 60,
  backSpeed: 40,
  loop: true
});

// ScrollReveal animations
const sr = ScrollReveal({
  origin: 'bottom',
  distance: '40px',
  duration: 1000,
  delay: 200,
  reset: true
});

// Reveal animations
sr.reveal('.skill-card', { interval: 150 });
sr.reveal('.project-card', { interval: 200 });
sr.reveal('.home-details', { origin: 'left' });
sr.reveal('.home-img', { origin: 'right' });
sr.reveal('.contact-section', { origin: 'bottom' });

// Scroll to top button
const scrollBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
