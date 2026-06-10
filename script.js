// ── FORM SUBMIT ──
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit');
  const original = btn.textContent;
  btn.textContent = 'Terkirim ✓';
  btn.style.background = '#4ade80';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = '';
    btn.disabled = false;
    e.target.reset();
  }, 3000);
}

// ── SKILL BAR ANIMATION ──
function animateBars() {
  const fills = document.querySelectorAll('.skill-bar-fill');
  fills.forEach(fill => {
    const target = fill.getAttribute('data-width');
    fill.style.width = target + '%';
  });
}

// ── FADE IN ON SCROLL ──
function setupObserver() {
  const items = document.querySelectorAll('.project-card, .skill-card, .about-grid, .contact-item');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(el => {
      if (el.isIntersecting) {
        el.target.classList.add('visible');
        fadeObserver.unobserve(el.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach(el => {
    el.classList.add('fade-item');
    fadeObserver.observe(el);
  });

  // Skill bar trigger
  const skillSection = document.querySelector('#skills');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(el => {
      if (el.isIntersecting) {
        animateBars();
        barObserver.unobserve(el.target);
      }
    });
  }, { threshold: 0.3 });

  if (skillSection) barObserver.observe(skillSection);
}

// ── ACTIVE NAV HIGHLIGHT ──
function setupActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(sec => navObserver.observe(sec));
}

// ── INJECT FADE CSS ──
function injectFadeStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .fade-item { opacity: 0; transform: translateY(16px); transition: opacity 0.5s ease, transform 0.5s ease; }
    .fade-item.visible { opacity: 1; transform: translateY(0); }
    .nav-links a.active { color: var(--text) !important; }
  `;
  document.head.appendChild(style);
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  injectFadeStyles();
  setupObserver();
  setupActiveNav();
});
