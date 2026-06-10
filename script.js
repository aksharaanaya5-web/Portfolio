// ===========================
// script.js — Anaya G S Portfolio
// ===========================

// 1. SCROLL REVEAL
// Watches elements and adds "visible" class when they scroll into view

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

// Add reveal class to cards and sections automatically
const revealTargets = document.querySelectorAll(
  '.skill-card, .project-card, .beyond-card, .about-grid, .soft-tag'
);
revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  // Slight stagger delay for grids
  el.style.transitionDelay = `${i * 0.06}s`;
  observer.observe(el);
});


// 2. ACTIVE NAV LINK HIGHLIGHT
const navLinks = document.querySelectorAll('.nav-links a');
const allSections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => (link.style.color = ''));
        const activeLink = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );
        if (activeLink) activeLink.style.color = 'var(--accent)';
      }
    });
  },
  { threshold: 0.4 }
);

allSections.forEach((section) => navObserver.observe(section));


// 3. SMOOTH SCROLL for nav links
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
