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
 function apply(el, x, y, r) { el.style.translate = (x * curScale()) + 'px ' + (y * curScale()) + 'px'; el.style.rotate = (r || 0) + 'deg'; }
 function get(el) { const s = saved[keyOf(el)] || {}; return { x: s.x || 0, y: s.y || 0, r: s.r || 0 }; }
 function put(el, x, y, r) { if (r === undefined) r = get(el).r; saved[keyOf(el)] = { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, r: Math.round(r * 10) / 10 }; apply(el, x, y, r); store(); updateInfo(); }
 function store() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} }

 function applyAll() { for (const el of items()) { const s = saved[keyOf(el)]; if (s) apply(el, s.x || 0, s.y || 0, s.r || 0); } placeHandle(); }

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
  info.textContent = nameOf(sel) + '  pomak ' + s.x + ', ' + s.y + '  rotacija ' + s.r + '°'; placeHandle();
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
   + '<div class="r"><button data-a="undo">Poništi korak</button><button data-a="rl">⟲ -1°</button><button data-a="rr">⟳ +1°</button><button data-a="reset1">Vrati ovaj predmet</button><button data-a="resetall">Vrati sve</button>'
   + '<button data-a="copy" class="g">Kopiraj raspored</button><button data-a="exit">Izlaz</button></div>'
   + '<div class="r" style="opacity:.7;font-size:12px">Povuci predmet. Strelice = 1 px, Shift+strelice = 10 px. Rotacija: okrugla ručka iznad predmeta, ili tipke Q / E (Shift = 5°). Raspored se sam sprema.</div>';
  document.body.appendChild(panel);
  info = panel.querySelector('[data-i]'); updateInfo();
  panel.addEventListener('pointerdown', e => e.stopPropagation());
  panel.addEventListener('click', e => {
   const a = e.target.dataset && e.target.dataset.a; if (!a) return;
   if (a === 'undo') { const h = history.pop(); if (h) { put(h.el, h.x, h.y, h.r); } }
   else if (a === 'reset1' && sel) { put(sel, 0, 0, 0); }
   else if (a === 'rl' && sel) rotBy(e.shiftKey ? -5 : -1);
   else if (a === 'rr' && sel) rotBy(e.shiftKey ? 5 : 1);
   else if (a === 'resetall') { if (confirm('Vratiti sve predmete na zadano?')) { saved = {}; store(); for (const el of items()) { el.style.translate = ''; el.style.rotate = ''; } updateInfo(); } }
   else if (a === 'copy') copyOut(e.target);
   else if (a === 'exit') location.href = location.href.replace(/([?&])uredi=1&?/, '$1').replace(/[?&]$/, '');
  });
 }
 function copyOut(btn) {
  const sc = curScale(), rows = [];
  for (const el of items()) {
   const s = saved[keyOf(el)]; if (!s || (!s.x && !s.y && !s.r)) continue;
   rows.push(nameOf(el) + ': pomak x ' + s.x + ', y ' + s.y + ', rotacija ' + (s.r || 0) + '° (jedinice plana 4000x800; px na ekranu = x*' + sc.toFixed(3) + ')');
  }
  const txt = 'RASPORED STOLA (pomak od zadanog)\n' + (rows.join('\n') || '(nema promjena)') + '\n\nJSON: ' + JSON.stringify(saved);
  const done = () => { const o = btn.textContent; btn.textContent = 'Kopirano'; setTimeout(() => btn.textContent = o, 1500); };
  const manual = () => {
   let ta = document.getElementById('lk-uredi-ta');
   if (!ta) { ta = document.createElement('textarea'); ta.id = 'lk-uredi-ta'; ta.readOnly = true; ta.style.cssText = 'position:fixed;left:8px;right:8px;top:70px;height:40vh;z-index:100000;font:12px monospace;padding:8px;border-radius:8px'; document.body.appendChild(ta); ta.addEventListener('dblclick', () => ta.remove()); }
   ta.value = txt; ta.focus(); ta.select(); btn.textContent = 'Označeno: kopiraj ručno (dvoklik zatvara)';
  };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, manual); else manual(); } catch (e) { manual(); }
 }

 function rotBy(d) {
  if (!sel) return; const s = get(sel);
  history.push({ el: sel, x: s.x, y: s.y, r: s.r });
  put(sel, s.x, s.y, s.r + d);
 }
 let handle, rot = null;
 function placeHandle() {
  if (!handle) return;
  if (!sel) { handle.style.display = 'none'; return; }
  const r = sel.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const rad = Math.max(r.width, r.height) / 2 + 30, a = (get(sel).r - 90) * Math.PI / 180;
  handle.style.display = 'block';
  handle.style.left = (cx + Math.cos(a) * rad - 14) + 'px'; handle.style.top = (cy + Math.sin(a) * rad - 14) + 'px';
 }
 function buildHandle() {
  handle = document.createElement('div'); handle.id = 'lk-rot'; handle.title = 'Povuci za rotaciju';
  handle.style.cssText = 'position:fixed;z-index:99998;width:28px;height:28px;border-radius:50%;background:#ff5a1f;border:2px solid #fff;box-shadow:0 2px 8px #0006;display:none;cursor:grab;touch-action:none;color:#fff;font:16px/24px system-ui;text-align:center;user-select:none';
  handle.textContent = '⟳';
  document.body.appendChild(handle);
  handle.addEventListener('pointerdown', e => {
   if (!sel) return; e.preventDefault(); e.stopPropagation();
   const r = sel.getBoundingClientRect(), s = get(sel);
   rot = { cx: r.left + r.width / 2, cy: r.top + r.height / 2, a0: Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)), r0: s.r, x: s.x, y: s.y, moved: false, id: e.pointerId };
   handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', e => {
   if (!rot) return; e.preventDefault();
   let d = (Math.atan2(e.clientY - rot.cy, e.clientX - rot.cx) - rot.a0) * 180 / Math.PI;
   if (e.shiftKey) d = Math.round(d / 5) * 5;
   if (!rot.moved) { history.push({ el: sel, x: rot.x, y: rot.y, r: rot.r0 }); rot.moved = true; }
   put(sel, rot.x, rot.y, rot.r0 + d);
  });
  const end = () => { rot = null; };
  handle.addEventListener('pointerup', end); handle.addEventListener('pointercancel', end);
 }
 function autoScroll(x) {
  const w = innerWidth, m = 70;
  if (x > w - m) pan.scrollLeft += 18; else if (x < m) pan.scrollLeft -= 18;
 }

 function onDown(e) {
  if (e.target.closest && (e.target.closest('#lk-uredi') || e.target.id === 'lk-rot')) return;
  if (e.button !== undefined && e.button > 0) return;
  const el = hit(e.clientX, e.clientY);
  if (!el) return;
  e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
  select(el);
  const s = get(el);
  drag = { el, sx: e.clientX, sy: e.clientY, ox: s.x, oy: s.y, or: s.r, sl: pan.scrollLeft, id: e.pointerId, moved: false };
  try { el.setPointerCapture && el.setPointerCapture(e.pointerId); } catch (_) {}
 }
 function onMove(e) {
  if (!drag || (drag.id !== undefined && e.pointerId !== drag.id)) return;
  e.preventDefault();
  const sc = curScale();
  const dx = (e.clientX - drag.sx + (pan.scrollLeft - drag.sl)) / sc, dy = (e.clientY - drag.sy) / sc;
  if (!drag.moved && Math.hypot(dx, dy) * sc < 3) return;
  if (!drag.moved) { history.push({ el: drag.el, x: drag.ox, y: drag.oy, r: drag.or }); drag.moved = true; }
  apply(drag.el, drag.ox + dx, drag.oy + dy, drag.or); placeHandle();
  drag.cur = { x: drag.ox + dx, y: drag.oy + dy };
  autoScroll(e.clientX);
 }
 function onUp(e) {
  if (!drag) return;
  if (drag.moved && drag.cur) put(drag.el, drag.cur.x, drag.cur.y, drag.or);
  drag = null;
 }
 function blockClick(e) {
  if (e.target.closest && e.target.closest('#lk-uredi')) return;
  if (hit(e.clientX, e.clientY)) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
 }
 function onKey(e) {
  if (sel && /^[qQeE]$/.test(e.key)) { rotBy((/[qQ]/.test(e.key) ? -1 : 1) * (e.shiftKey ? 5 : 1)); e.preventDefault(); return; }
  if (!sel || !/^Arrow/.test(e.key)) return;
  const st = e.shiftKey ? 10 : 1, s = get(sel), k = e.key;
  history.push({ el: sel, x: s.x, y: s.y, r: s.r });
  const d = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[k];
  put(sel, s.x + d[0] / curScale(), s.y + d[1] / curScale(), s.r);
  e.preventDefault(); e.stopPropagation();
 }

 function start() {
  root = document.getElementById('lk-balanced-table'); if (!root) return;
  scene = root.querySelector('.lk-scene'); pan = root.querySelector('.lk-pan');
  if (!scene || !pan) return;
  window.LK_EDIT_MODE = true;
  buildPanel(); buildHandle(); applyAll(); pan.addEventListener('scroll', placeHandle, { passive: true });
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
