/* ================================================
   FJORALB CALA — PORTFOLIO  |  script.js
   ================================================ */

/* ─── CUSTOM CURSOR ─── */
const dot  = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');

let dotX = 0, dotY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  dotX = e.clientX;
  dotY = e.clientY;
  dot.style.left = dotX + 'px';
  dot.style.top  = dotY + 'px';
});

(function animateRing() {
  ringX += (dotX - ringX) * 0.12;
  ringY += (dotY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button, .skill-card, .roadmap-card, .contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width   = '48px';
    ring.style.height  = '48px';
    ring.style.opacity = '1';
    ring.style.background = 'rgba(59,130,246,0.08)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width   = '32px';
    ring.style.height  = '32px';
    ring.style.opacity = '0.6';
    ring.style.background = 'transparent';
  });
});

/* ─── NAV SCROLL ─── */
const navHeader = document.getElementById('navHeader');
window.addEventListener('scroll', () => {
  navHeader.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ─── HAMBURGER MENU ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

document.addEventListener('click', e => {
  if (!navHeader.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

/* ─── SCROLL REVEAL ─── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
    const idx = siblings.indexOf(entry.target);
    setTimeout(() => entry.target.classList.add('visible'), idx * 80);
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ─── PROFICIENCY BARS ─── */
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.prof-fill').forEach(fill => {
      setTimeout(() => {
        fill.style.width = fill.getAttribute('data-width') + '%';
      }, 250);
    });
    barObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });

document.querySelectorAll('.proficiency').forEach(el => barObserver.observe(el));

/* ─── ACTIVE NAV SECTION HIGHLIGHT ─── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.getAttribute('id');
    navItems.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));

/* ─── CARD TILT ON HOVER ─── */
document.querySelectorAll('.skill-card, .cert-card, .contact-card, .roadmap-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x  = e.clientX - rect.left;
    const y  = e.clientY - rect.top;
    const cx = rect.width  / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -5;
    const rotY = ((x - cx) / cx) *  5;
    card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ─── SMOOTH SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── FOOTER YEAR (auto-update) ─── */
const yearEl = document.querySelector('.footer-copy');
if (yearEl) {
  yearEl.textContent = yearEl.textContent.replace(/\d{4}/, new Date().getFullYear());
}

/* ─── CONSOLE EASTER EGG ─── */
console.log(
  '%c\n  ██████╗    ██████╗\n  ██╔════╝  ██╔════╝\n  █████╗    ██║     \n  ██╔══╝    ██║     \n  ██║       ╚██████╗\n  ╚═╝        ╚═════╝\n\n  👋 Hi! I\'m Fjoralb Cala.\n  CS&E Student @ University of Ioannina\n  Stack: Java · Spring Boot · Python · SQL\n  📧 fjoralbcala@gmail.com\n',
  'color: #3b82f6; font-family: monospace; font-size: 11px;'
);
