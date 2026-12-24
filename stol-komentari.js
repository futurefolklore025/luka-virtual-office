// Komentari Luke na raspored stola (desktop). Poziva se na kraju svakog rasporeda iz index.html.
window.LK_PHONE = window.LK_PHONE || '+38598865939';   // broj za telefon na stolu, npr. '+385…'
window.LK_NUDGE = function (root, scene, scale) {
 const q = s => root.querySelector(s);
 // 1) Grupa IKEA listovi + vizitka + spajalice + otisak kamena malo ulijevo.
 const dx = 60 * scale;
 for (const sel of ['.lk-print-1', '.lk-business-card', '.lk-clip-0', '.lk-clip-1']) {
  const el = q(sel); if (el) el.style.left = (parseFloat(el.style.left) || el.offsetLeft) - dx + 'px';
 }
 // FF LABS maketa (okrugli dio koji se vrti): malo gore i ulijevo.
 const mq = q('.lk-maquette');
 if (mq) { mq.style.left = mq.offsetLeft - 45 * scale + 'px'; mq.style.top = mq.offsetTop - 45 * scale + 'px'; }
 const stone = q('.lk-clay-stone');
 if (stone) {
  stone.style.left = ''; stone.style.left = stone.offsetLeft - dx + 'px';
  // Kamen koji je ostavio otisak: leži uz glinenu ploču (izrez iz izvorne slike K-stone-impression-v014).
  let pebble = scene.querySelector(':scope > .lk-kamen');
  if (!pebble) {
   pebble = new Image(); pebble.className = 'lk-kamen'; pebble.alt = ''; pebble.setAttribute('aria-hidden', 'true');
   pebble.src = 'photos/kamen-izrez-v001.webp'; scene.append(pebble);
  }
  const w = stone.offsetWidth, cx = stone.offsetLeft + w * .42, cy = stone.offsetTop + w * .74;
  pebble.style.width = w * .5 + 'px'; pebble.style.left = cx + 'px'; pebble.style.top = cy + 'px';
 }

 // 2) Bomboni: gore, jedan bliže drugome, uz mali uređaj koji mijenja boje.
 const device = q('.lk-print-3'), candy = q('.lk-bonbons');
 if (device && candy) {
  const dw = device.offsetWidth, dh = device.offsetHeight;
  const dl = parseFloat(device.style.left) || device.offsetLeft, dt = parseFloat(device.style.top) || device.offsetTop;
  candy.style.left = dl - dw * .33 + 'px';
  candy.style.top = dt - dh * .08 + 'px';
  const star = candy.querySelector('.lk-star-candy'), heart = candy.querySelector('.lk-heart-candy');
  if (star) { star.style.left = '15%'; star.style.top = '42%'; }
  if (heart) { heart.style.left = '50%'; heart.style.top = '24%'; }
 }

 // 3) Telefon: klik odmah zove.
 const phone = q('.lk-contact');
 if (phone && window.LK_PHONE) phone.setAttribute('href', 'tel:' + window.LK_PHONE.replace(/\s+/g, ''));
};

// Pleksi kod SKYN-a: može se malo pomaknuti rukom (do ~45 px od početnog mjesta).
document.addEventListener('DOMContentLoaded', () => {
 const pane = document.querySelector('#lk-balanced-table .lk-skyn-staklo');
 if (!pane) return;
 const MAX = 45;
 let drag = null, ox = 0, oy = 0, moved = false;
 Object.assign(pane.style, { pointerEvents: 'auto', cursor: 'pointer', touchAction: 'none' });
 pane.addEventListener('pointerdown', e => {
  if (e.button !== 0) return;
  e.stopPropagation();
  drag = { id: e.pointerId, x: e.clientX - ox, y: e.clientY - oy, sx: e.clientX, sy: e.clientY }; moved = false;
  try { pane.setPointerCapture(e.pointerId); } catch (_) {}
  pane.style.cursor = 'grabbing';
 });
 pane.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) moved = true;
  ox = Math.max(-MAX, Math.min(MAX, e.clientX - drag.x));
  oy = Math.max(-MAX, Math.min(MAX, e.clientY - drag.y));
  pane.style.translate = ox + 'px ' + oy + 'px';
 });
 const end = e => { if (drag && e.pointerId === drag.id) { drag = null; pane.style.cursor = 'pointer'; } };
 pane.addEventListener('pointerup', end);
 pane.addEventListener('pointercancel', end);
 pane.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); if (!moved) { const b = pane.closest('[data-project]'); if (b) b.click(); } moved = false; });
});

// Mobilni pogled: početni pomak stola (okvir stakla ~36 px od lijevog ruba); ?mx= je dodatni pomak.
function lkMobileStart() {
 if (innerWidth > 700) return;
 const sc = document.querySelector('#lk-balanced-table .lk-scene'), p = document.querySelector('#lk-balanced-table .lk-pan');
 if (!sc || !p) return;
 const s = sc.offsetWidth / 4000, dx = parseFloat(new URLSearchParams(location.search).get('mx')) || 0;
 p.scrollLeft = Math.max(0, 200 * s - 36 + dx);
}
lkMobileStart(); document.addEventListener('DOMContentLoaded', lkMobileStart); requestAnimationFrame(lkMobileStart);
window.lkMobileStart = lkMobileStart;
window.addEventListener('load', function () { lkMobileStart(); setTimeout(lkMobileStart, 400); setTimeout(lkMobileStart, 1200); });

// Početni kadar: konstante koje se mogu mijenjati URL-om (?zd= zoom, ?dy= gore/dolje, ?dx= početni pomak desktopa, ?mx= mobilni pomak).
window.LK_VIEW = window.LK_VIEW || { zd: 1.26, dy: -152, dx: 0 };
function lkDesktopStart() {
 if (innerWidth <= 700) return;
 const p = document.querySelector('#lk-balanced-table .lk-pan');
 if (!p) return;
 const q = new URLSearchParams(location.search), v = parseFloat(q.get('dx'));
 const dx = isNaN(v) ? (window.LK_VIEW.dx || 0) : v;
 if (dx) p.scrollLeft = dx;
}
window.addEventListener('load', function () { lkDesktopStart(); setTimeout(lkDesktopStart, 400); setTimeout(lkDesktopStart, 1200); });
