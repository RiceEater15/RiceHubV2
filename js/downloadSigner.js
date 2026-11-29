// RiceHub V2 — iOS signer list
(() => {
  const SOURCE = 'json/downloadSigner.json';
  const BUTTON = 'Download App';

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

  const version = (v) => (/^\d/.test(String(v ?? '')) ? 'v' + v : v);

  const card = (app) => `
    <article class="app-card">
      <div class="app-top">
        <div class="app-icon"><img src="${esc(app.icon)}" alt="" loading="lazy"></div>
        <div class="app-main">
          <h2 class="app-name">${esc(app.name)}</h2>
          <p class="app-meta">
            ${app.version ? `<span class="app-version">${esc(version(app.version))}</span>` : ''}
            <span class="app-bundle">${esc(app.bundle_id)}</span>
          </p>
        </div>
      </div>
      <a class="btn btn-ghost btn-sm" href="${esc(app.download)}">
        <i class="fa-solid fa-download"></i>${BUTTON}
      </a>
    </article>`;

  function render(apps, query = '') {
    if (!apps.length) {
      list.innerHTML = `<p class="empty">No apps match “${esc(query)}”.</p>`;
    } else {
      list.innerHTML = apps.map(card).join('');
    }
    status.textContent = query
      ? `${apps.length} of ${all.length} apps`
      : `${all.length} apps`;
  }

  // Hide broken icons instead of showing the browser's broken-image glyph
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
      list.innerHTML = '<p class="empty">Couldn’t load the app list. Try refreshing.</p>';
    });

  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      render(q ? all.filter((a) => String(a.name).toLowerCase().includes(q)) : all, search.value.trim());
    });
  }
})();