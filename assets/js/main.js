/* ============================================================
   BLOG: Modelo de Referencia OSI
   Archivo: assets/js/main.js
   Autor:   Ener Ivandrio Vásquez Barrios
   Curso:   Redes de Computadoras I — UMG 2026
   ============================================================ */

/* ─────────────────────────────────────────
   1. ANIMACIÓN DE SCROLL (Reveal on scroll)
   ───────────────────────────────────────── */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ─────────────────────────────────────────
   2. HIGHLIGHT DEL LINK ACTIVO EN NAV
   ───────────────────────────────────────── */
function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.topbar-nav a');

  function updateActiveLink() {
    let currentId = '';

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 120) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === '#' + currentId;
      link.classList.toggle('active', isActive);
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
}

/* ─────────────────────────────────────────
   3. MENÚ MÓVIL
   ───────────────────────────────────────── */
function initMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const navLinks = document.querySelectorAll('.topbar-nav a');

  if (!menuBtn || !mobileNav) return;

  menuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
    });
  });
}

/* ─────────────────────────────────────────
   4. INICIALIZACIÓN
   ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initActiveNav();
  initMobileMenu();
});
