// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');

hamburger.addEventListener('click', () => {
  menu.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// ── ACCORDION ──
const accordions = document.querySelectorAll('.accordion-btn');

accordions.forEach(btn => {
  btn.addEventListener('click', () => {
    const content = btn.nextElementSibling;

    // Chiude tutti gli altri
    document.querySelectorAll('.accordion-content').forEach(c => {
      if (c !== content) c.style.maxHeight = null;
    });

    // Toggle corrente
    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
});


// ── SCROLL ANIMATION (approach items) ──
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.approach-item, .fade-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      } else {
        entry.target.classList.remove('show');
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));
});


// ── HERO GRADIENT FOLLOW MOUSE ──
const hero = document.querySelector('.hero-section');

hero.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const xPercent = (x / rect.width) * 100;
  const yPercent = (y / rect.height) * 100;

  hero.style.background = `
    radial-gradient(
      circle at ${xPercent}% ${yPercent}%,
      var(--azzurro),
      var(--lilla)
    )
  `;

  // ── HEADER SCROLL COLOR ──
const header = document.querySelector('header');
const heroSection = document.querySelector('.hero-section');

const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Siamo nella hero → header bianco
      header.classList.remove('header-scrolled');
    } else {
      // Siamo fuori dalla hero → header con gradiente
      header.classList.add('header-scrolled');
    }
  });
}, { threshold: 0.1 });

heroObserver.observe(heroSection);

});
