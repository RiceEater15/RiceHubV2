// RiceHub V2 — Script Library list
(() => {
  const SOURCE = 'json/scripts.json';

  const list = document.getElementById('app-list');
  const search = document.getElementById('search-input');
  if (!list) return;

  const status = document.createElement('p');
  status.className = 'list-status';
  list.before(status);

  let all = [];

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const tagsOf = (app) => String(app.tags ?? '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const card = (app, i) => `
    <article class="app-card">
      <div class="app-top">
        <div class="app-icon"><img src="${esc(app.icon)}" alt="" loading="lazy"></div>
        <div class="app-main">
          <h2 class="app-name">${esc(app.name)}</h2>
          <p class="app-meta"><span class="app-bundle">${esc(app.game)}</span></p>
        </div>
      </div>
      ${tagsOf(app).length ? `<div class="app-tags">${tagsOf(app).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>` : ''}
      <button class="btn btn-ghost btn-sm copy-script" data-index="${i}">
        <i class="fa-regular fa-copy"></i><span>Copy Script</span>
      </button>
    </article>`;

  let shown = [];

  function render(apps, query = '') {
    shown = apps;
    list.innerHTML = apps.length
      ? apps.map(card).join('')
      : `<p class="empty">No scripts match “${esc(query)}”.</p>`;
    status.textContent = query
      ? `${apps.length} of ${all.length} scripts`
      : `${all.length} scripts`;
  }

  // Copy, with a fallback for browsers that block the Clipboard API
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    }
  }

  list.addEventListener('click', async (e) => {
    const btn = e.target.closest('.copy-script');
    if (!btn) return;
    const app = shown[Number(btn.dataset.index)];
    if (!app || !(await copy(app.copylink))) return;

    const icon = btn.querySelector('i');
    const label = btn.querySelector('span');
    btn.classList.add('is-copied');
    icon.className = 'fa-solid fa-check';
    label.textContent = 'Copied!';

    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      btn.classList.remove('is-copied');
      icon.className = 'fa-regular fa-copy';
      label.textContent = 'Copy Script';
    }, 1500);
  });

  list.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') e.target.classList.add('is-broken');
  }, true);

  list.innerHTML = '<div class="spinner" style="display:block"></div>';

  fetch(SOURCE)
    .then((res) => {
      if (!res.ok) throw new Error(res.status);
      return res.json();
    })
    .then((apps) => {
      all = apps;
      list.classList.add('is-entering');
      render(all);
      setTimeout(() => list.classList.remove('is-entering'), 800);
    })
    .catch((err) => {
      console.error(`Failed to load ${SOURCE}:`, err);
      status.textContent = '';
      list.innerHTML = '<p class="empty">Couldn’t load the scripts. Try refreshing.</p>';
    });

  // Search by name, game or tag
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      const filtered = q
        ? all.filter((a) =>
            String(a.name).toLowerCase().includes(q) ||
            String(a.game ?? '').toLowerCase().includes(q) ||
            tagsOf(a).some((t) => t.toLowerCase().includes(q)))
        : all;
      render(filtered, search.value.trim());
    });
  }
})();