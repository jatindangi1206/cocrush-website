// Shared by every page.

// ── Fill these in before the site goes live. Every page reads them from here. ──
const SITE = {
  appStore: 'https://apps.apple.com/in/app/cocrush/id6843382461',  // App Store Connect → your app → App Information → "View on App Store"
  email: 'cocrush.online@gmail.com', // used for contact, privacy requests and grievances
  operator: 'Jatin Dangi', // who runs cocrush: your full legal name, or the company's registered name
  city: 'Delhi', // the city whose courts handle disputes, e.g. Delhi
};

for (const a of document.querySelectorAll('[data-app-store]')) if (SITE.appStore) a.href = SITE.appStore;
for (const el of document.querySelectorAll('[data-site]')) {
  const key = el.dataset.site, value = SITE[key];
  if (!value) continue;
  el.textContent = value;
  if (el.tagName === 'A' && key === 'email') el.href = 'mailto:' + value;
}

// Scroll progress of each [data-scene] into --p (see below); the bar turns dark over [data-dark].
const scenes = [...document.querySelectorAll('[data-scene]')];
const darks = [...document.querySelectorAll('[data-dark]')];
const bar = document.querySelector('.bar');
let queued = false;
function update() {
  queued = false;
  const vh = innerHeight;
  for (const s of scenes) {
    const r = s.getBoundingClientRect();
    // -1 → 0 while the scene scrolls into view, 0 → 1 while it's pinned.
    const p = r.top > 0 ? Math.max(-1, -r.top / vh) : Math.min(1, -r.top / Math.max(1, r.height - vh));
    s.style.setProperty('--p', p.toFixed(4));
  }
  if (bar) bar.classList.toggle('dark', darks.some(d => { const r = d.getBoundingClientRect(); return r.top < 40 && r.bottom > 40; }));
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
update();
