// Uređivač stola: otvori s ?uredi=1. Povuci predmet mišem ili prstom, strelice = fini pomak.
// Raspored se sprema u pregledniku (localStorage) i može se kopirati kao tekst.
(function () {
 if (!/[?&]uredi=1/.test(location.search)) return;
 const KEY = 'lk-uredi-v1';
 let root, scene, pan, scale = .65, sel = null, drag = null, history = [], saved = {};
 try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; }
 const SKIP = /lk-glass-light|lk-frosted-surface|lk-table-supports|lk-marble|lk-es\b|lk-k-paper/;

 function items() {
  return [...scene.children].filter(c => {
   if (c.tagName.toLowerCase() === 'svg' || SKIP.test(typeof c.className === 'string' ? c.className : '')) return false;
   const r = c.getBoundingClientRect(); return r.width > 4 && r.height > 4;
  });
 }
 function keyOf(el) {
  return [...el.classList].filter(c => /^lk-/.test(c) && !/cursor|is-|lk-object|lk-photo-print|lk-rendered/.test(c)).join('.') || el.tagName;
 }
 function nameOf(el) {
  const l = el.getAttribute('aria-label') || (el.querySelector('img') && el.querySelector('img').alt) || '';
  return (l.split(' — ')[0] || keyOf(el)).trim() + ' [' + keyOf(el) + ']';
 }
 function curScale() { return (scene.offsetWidth / 4000) || scale; }
 function apply(el, x, y) { el.style.translate = (x * curScale()) + 'px ' + (y * curScale()) + 'px'; }
 function get(el) { return saved[keyOf(el)] || { x: 0, y: 0 }; }
 function put(el, x, y) { saved[keyOf(el)] = { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }; apply(el, x, y); store(); updateInfo(); }
 function store() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} }

 function applyAll() { for (const el of items()) { const s = saved[keyOf(el)]; if (s) apply(el, s.x, s.y); } }

 function hit(x, y) {
  const list = items(), els = document.elementsFromPoint(x, y);
  for (const e of els) { const it = list.find(c => c === e || c.contains(e)); if (it) return it; }
  let best = null, bz = -1, ba = 1e12;
  for (const c of list) {
   const r = c.getBoundingClientRect();
   if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
   const z = parseInt(getComputedStyle(c).zIndex) || 0, a = r.width * r.height;
   if (z > bz || (z === bz && a < ba)) { best = c; bz = z; ba = a; }
  }
  return best;
 }

 function select(el) {
  if (sel) sel.style.outline = '';
  sel = el;
  if (sel) { sel.style.outline = '2px dashed #ff3d00'; sel.style.outlineOffset = '2px'; }
  updateInfo();
 }

 let panel, info;
 function updateInfo() {
  if (!info) return;
  if (!sel) { info.textContent = 'Dodirni ili povuci predmet.'; return; }
  const s = get(sel);
  info.textContent = nameOf(sel) + '  pomak ' + s.x + ', ' + s.y;
 }
 function buildPanel() {
  const st = document.createElement('style');
  st.textContent = '#lk-uredi{position:fixed;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:99999;background:#111d;color:#fff;font:13px/1.3 system-ui,Arial,sans-serif;padding:10px 12px;border-radius:12px;display:flex;flex-direction:column;gap:8px;max-width:calc(100vw - 16px);backdrop-filter:blur(8px)}'
   + '#lk-uredi .r{display:flex;gap:6px;flex-wrap:wrap;align-items:center}'
   + '#lk-uredi button{font:inherit;color:#111;background:#fff;border:0;border-radius:8px;padding:7px 10px;cursor:pointer}'
   + '#lk-uredi button.g{background:#ff5a1f;color:#fff}'
   + '#lk-balanced-table .lk-scene>*{touch-action:none!important;-webkit-user-select:none;user-select:none}';
  document.head.appendChild(st);
  panel = document.createElement('div'); panel.id = 'lk-uredi';
  panel.innerHTML = '<div class="r"><b>UREĐIVANJE STOLA</b><span data-i></span></div>'
   + '<div class="r"><button data-a="undo">Poništi korak</button><button data-a="reset1">Vrati ovaj predmet</button><button data-a="resetall">Vrati sve</button>'
   + '<button data-a="copy" class="g">Kopiraj raspored</button><button data-a="exit">Izlaz</button></div>'
   + '<div class="r" style="opacity:.7;font-size:12px">Povuci predmet. Strelice = 1 px, Shift+strelice = 10 px. Raspored se sam sprema.</div>';
  document.body.appendChild(panel);
  info = panel.querySelector('[data-i]'); updateInfo();
  panel.addEventListener('pointerdown', e => e.stopPropagation());
  panel.addEventListener('click', e => {
   const a = e.target.dataset && e.target.dataset.a; if (!a) return;
   if (a === 'undo') { const h = history.pop(); if (h) { put(h.el, h.x, h.y); } }
   else if (a === 'reset1' && sel) { put(sel, 0, 0); }
   else if (a === 'resetall') { if (confirm('Vratiti sve predmete na zadano?')) { saved = {}; store(); for (const el of items()) el.style.translate = ''; updateInfo(); } }
   else if (a === 'copy') copyOut(e.target);
   else if (a === 'exit') location.href = location.href.replace(/([?&])uredi=1&?/, '$1').replace(/[?&]$/, '');
  });
 }
 function copyOut(btn) {
  const sc = curScale(), rows = [];
  for (const el of items()) {
   const s = saved[keyOf(el)]; if (!s || (!s.x && !s.y)) continue;
   rows.push(nameOf(el) + ': pomak x ' + s.x + ', y ' + s.y + ' (jedinice plana 4000x800; px na ekranu = x*' + sc.toFixed(3) + ')');
  }
  const txt = 'RASPORED STOLA (pomak od zadanog)\n' + (rows.join('\n') || '(nema promjena)') + '\n\nJSON: ' + JSON.stringify(saved);
  const done = () => { const o = btn.textContent; btn.textContent = 'Kopirano'; setTimeout(() => btn.textContent = o, 1500); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => prompt('Kopiraj ručno:', txt));
  else prompt('Kopiraj ručno:', txt);
 }

 function autoScroll(x) {
  const w = innerWidth, m = 70;
  if (x > w - m) pan.scrollLeft += 18; else if (x < m) pan.scrollLeft -= 18;
 }

 function onDown(e) {
  if (e.target.closest && e.target.closest('#lk-uredi')) return;
  if (e.button !== undefined && e.button > 0) return;
  const el = hit(e.clientX, e.clientY);
  if (!el) return;
  e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
  select(el);
  const s = get(el);
  drag = { el, sx: e.clientX, sy: e.clientY, ox: s.x, oy: s.y, sl: pan.scrollLeft, id: e.pointerId, moved: false };
  try { el.setPointerCapture && el.setPointerCapture(e.pointerId); } catch (_) {}
 }
 function onMove(e) {
  if (!drag || (drag.id !== undefined && e.pointerId !== drag.id)) return;
  e.preventDefault();
  const sc = curScale();
  const dx = (e.clientX - drag.sx + (pan.scrollLeft - drag.sl)) / sc, dy = (e.clientY - drag.sy) / sc;
  if (!drag.moved && Math.hypot(dx, dy) * sc < 3) return;
  if (!drag.moved) { history.push({ el: drag.el, x: drag.ox, y: drag.oy }); drag.moved = true; }
  apply(drag.el, drag.ox + dx, drag.oy + dy);
  drag.cur = { x: drag.ox + dx, y: drag.oy + dy };
  autoScroll(e.clientX);
 }
 function onUp(e) {
  if (!drag) return;
  if (drag.moved && drag.cur) put(drag.el, drag.cur.x, drag.cur.y);
  drag = null;
 }
 function blockClick(e) {
  if (e.target.closest && e.target.closest('#lk-uredi')) return;
  if (hit(e.clientX, e.clientY)) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
 }
 function onKey(e) {
  if (!sel || !/^Arrow/.test(e.key)) return;
  const st = e.shiftKey ? 10 : 1, s = get(sel), k = e.key;
  history.push({ el: sel, x: s.x, y: s.y });
  const d = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[k];
  put(sel, s.x + d[0] / curScale() * 1, s.y + d[1] / curScale() * 1);
  e.preventDefault(); e.stopPropagation();
 }

 function start() {
  root = document.getElementById('lk-balanced-table'); if (!root) return;
  scene = root.querySelector('.lk-scene'); pan = root.querySelector('.lk-pan');
  if (!scene || !pan) return;
  window.LK_EDIT_MODE = true;
  buildPanel(); applyAll();
  for (const t of ['pointerdown', 'mousedown', 'touchstart']) window.addEventListener(t, t === 'pointerdown' ? onDown : e => {
   if (e.target.closest && e.target.closest('#lk-uredi')) return;
   const p = e.touches ? e.touches[0] : e; if (hit(p.clientX, p.clientY)) { e.stopPropagation(); e.stopImmediatePropagation(); }
  }, true);
  window.addEventListener('pointermove', onMove, { capture: true, passive: false });
  window.addEventListener('pointerup', onUp, true); window.addEventListener('pointercancel', onUp, true);
  for (const t of ['click', 'dblclick', 'auxclick']) window.addEventListener(t, blockClick, true);
  window.addEventListener('keydown', onKey, true);
  window.addEventListener('resize', () => setTimeout(applyAll, 300));
  setTimeout(applyAll, 800); setTimeout(applyAll, 2500);
 }
 if (document.readyState === 'complete') setTimeout(start, 600); else window.addEventListener('load', () => setTimeout(start, 600));
})();
