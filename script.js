/* ══════════════════════════════════════
   EL SALVADOR TOURISM — script.js
   Elementos Interactivos con JavaScript
   ══════════════════════════════════════ */

/* ─────────────────────────────────────
   1. NAVBAR — efecto scroll
   ───────────────────────────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ─────────────────────────────────────
   2. MENÚ HAMBURGUESA (móvil)
   ───────────────────────────────────── */
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Cerrar menú al hacer clic en un enlace
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ─────────────────────────────────────
   3. FILTRO DE GALERÍA (JavaScript interactivo)
      Elemento principal interactivo
   ───────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const cards      = document.querySelectorAll('.card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Actualizar botón activo
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        // Mostrar tarjeta con animación
        card.classList.remove('hidden');
        card.style.animation = 'cardReveal 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ─────────────────────────────────────
   4. CONTADOR ANIMADO (Intersection Observer)
   ───────────────────────────────────── */
const statItems  = document.querySelectorAll('.stat-item');
let countersRun  = false;

function animateCounter(el, target, suffix) {
  const display  = el.querySelector('.stat-number');
  const duration = 1800;   // ms
  const step     = 16;     // ~60fps
  const steps    = Math.floor(duration / step);
  let   current  = 0;

  const easeOut = t => 1 - Math.pow(1 - t, 3); // cúbica ease-out

  const interval = setInterval(() => {
    current++;
    const progress = easeOut(current / steps);
    const value    = Math.round(progress * target);
    display.textContent = value + (current >= steps ? suffix : '');

    if (current >= steps) {
      clearInterval(interval);
      display.textContent = target + suffix;
    }
  }, step);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersRun) {
      countersRun = true;
      statItems.forEach(item => {
        const target = parseInt(item.dataset.target, 10);
        const suffix = item.dataset.suffix || '';
        animateCounter(item, target, suffix);
      });
    }
  });
}, { threshold: 0.4 });

const statsSection = document.querySelector('.section-stats');
if (statsSection) statsObserver.observe(statsSection);

/* ─────────────────────────────────────
   5. REVEAL ON SCROLL (tarjetas y secciones)
   ───────────────────────────────────── */
const revealEls = document.querySelectorAll('.card, .info-card, .stat-item');

// Agregar estilos iniciales vía JS para no bloquear CSS
revealEls.forEach((el, i) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(28px)';
  el.style.transition = `opacity 0.5s ease ${i % 6 * 0.07}s, transform 0.5s ease ${i % 6 * 0.07}s`;
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ─────────────────────────────────────
   6. SMOOTH ACTIVE NAV LINK (scroll spy)
   ───────────────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navItems  = document.querySelectorAll('.nav-links a:not(.nav-cta)');

const spyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--color-gold)';
        }
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(s => spyObserver.observe(s));

/* ─────────────────────────────────────
   Inyectar keyframe CSS para card reveal
   ───────────────────────────────────── */
const style = document.createElement('style');
style.textContent = `
  @keyframes cardReveal {
    from { opacity: 0; transform: translateY(16px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0)    scale(1); }
  }
`;
document.head.appendChild(style);
