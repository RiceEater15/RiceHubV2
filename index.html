// RiceHub V2 — shared nav script (load on every page)

// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close after picking a link or pressing Escape
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  // Reset when resizing up to desktop
  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });
}

// Copy-to-clipboard buttons: <button data-copy="text">
document.querySelectorAll('[data-copy]').forEach((btn) => {
  const icon = btn.querySelector('i');
  const label = btn.getAttribute('aria-label');

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
    } catch {
      return;
    }
    btn.classList.add('is-copied');
    btn.setAttribute('aria-label', 'Copied');
    if (icon) icon.className = 'fa-solid fa-check';

    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove('is-copied');
      if (label) btn.setAttribute('aria-label', label);
      if (icon) icon.className = 'fa-regular fa-copy';
    }, 1500);
  });
});

// Highlight the current page, so the header can be identical on every page
const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach((link) => {
  if (link.getAttribute('href').toLowerCase() === current.toLowerCase()) {
    link.classList.add('is-active');
    link.setAttribute('aria-current', 'page');
  }
});