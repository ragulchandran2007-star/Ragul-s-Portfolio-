// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); revealObserver.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
});
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('is-open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

// Skill detail panels
let currentPanel = null;
document.querySelectorAll('.stat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const panel = document.getElementById(targetId);
    if (!panel) return;
    if (currentPanel === panel && panel.classList.contains('is-open')) {
      panel.classList.remove('is-open');
      btn.classList.remove('active');
      currentPanel = null;
      return;
    }
    document.querySelectorAll('.skill-detail-panel.is-open').forEach(p => p.classList.remove('is-open'));
    document.querySelectorAll('.stat-btn.active').forEach(b => b.classList.remove('active'));
    panel.classList.add('is-open');
    btn.classList.add('active');
    currentPanel = panel;
    setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  });
});
document.querySelectorAll('.panel-close').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.skill-detail-panel')?.classList.remove('is-open');
    document.querySelectorAll('.stat-btn.active').forEach(b => b.classList.remove('active'));
    currentPanel = null;
  });
});

// Photo Lightbox
const lightbox   = document.getElementById('photoLightbox');
const openBtn    = document.getElementById('openPhoto');
const closeBtn   = lightbox?.querySelector('.lightbox-close');

function openLightbox() {
  lightbox.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}
function closeLightbox() {
  lightbox.classList.remove('is-open');
  document.body.style.overflow = '';
  openBtn.focus();
}

openBtn?.addEventListener('click', openLightbox);
closeBtn?.addEventListener('click', closeLightbox);

// Close on backdrop click
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox?.classList.contains('is-open')) closeLightbox();
});
