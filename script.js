
/* Helper functions */
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

/* ===== Loader Overlay ===== */
const overlay = document.createElement('div');
overlay.className = 'page-overlay';
overlay.innerHTML = `<div class="loader" aria-hidden="true"><span></span><span></span><span></span></div>`;
document.body.appendChild(overlay);

window.addEventListener('load', () => {
  setTimeout(() => overlay.classList.add('hidden'), 250);
  setTimeout(() => $$('.page-content').forEach(el => el.classList.add('entered')), 50);
});

/* ===== Smooth Page Transition ===== */
$$('a[href]').forEach(a => {
  const href = a.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
  a.addEventListener('click', e => {
    const url = a.href;
    if (url && url.indexOf(location.origin) === 0) {
      e.preventDefault();
      overlay.classList.remove('hidden');
      setTimeout(() => { location.href = url; }, 380);
    }
  });
});

/* ===== Typing Effect ===== */
function typeLoop(selector, words, speed=90, pause=1400) {
  const el = document.querySelector(selector);
  if (!el) return;
  let w = 0, ch = 0, forward = true;
  function tick() {
    const word = words[w];
    if (forward) {
      if (ch <= word.length) {
        el.textContent = word.slice(0, ch++);
        setTimeout(tick, speed);
      } else {
        forward = false;
        setTimeout(tick, pause);
      }
    } else {
      if (ch > 0) {
        el.textContent = word.slice(0, --ch);
        setTimeout(tick, Math.round(speed / 2));
      } else {
        forward = true;
        w = (w + 1) % words.length;
        setTimeout(tick, 220);
      }
    }
  }
  tick();
}
typeLoop('.typing-text', [
  'Aspiring ICT Teacher',
  'Basketball Lover',
  'Creative Problem Solver',
  'Future Educator'
], 80, 1500);

/* ===== Active Nav Link ===== */
function setActiveNav() {
  const path = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    const name = href.split('/').pop();
    if (name === path || (href === '#' && path === 'index.html')) a.classList.add('active');
    else a.classList.remove('active');
  });
}
setActiveNav();

/* ===== Mobile Menu ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
  });
}

/* ===== Scroll Reveal ===== */
function revealOnScroll() {
  const items = document.querySelectorAll('.card, .timeline-item, .project-card, .skill');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('entered');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.08 });
  items.forEach(it => {
    it.classList.add('pre-reveal');
    obs.observe(it);
  });
}
revealOnScroll();
