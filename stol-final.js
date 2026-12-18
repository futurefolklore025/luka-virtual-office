// Finalni raspored stola (pomaci od zadanog u jedinicama plana 4000 x 800, rotacije u stupnjevima).
// Napravljen uređivačem (?uredi=1) 18.12.2026. Mijenja se samo uređivačem + novim ispisom ovdje.
(function () {
 const FINAL = {"lk-print-0":{"x":-28.3,"y":19,"r":-7},"lk-print-1":{"x":-175.1,"y":67,"r":5},"lk-business-card":{"x":-79.5,"y":-132.9},"lk-clay-stone":{"x":-91.9,"y":-81.7},"lk-kamen":{"x":-133.2,"y":-121.2,"r":46.3},"lk-pikula":{"x":-163.1,"y":11.9},"lk-paperclip.lk-ff-clip.lk-clip-0":{"x":14.6,"y":-28.8},"lk-paperclip.lk-ff-clip.lk-clip-1":{"x":-60.3,"y":-141.2},"lk-print-10":{"x":121.5,"y":-53.4,"r":0},"lk-print-2":{"x":-46,"y":-31.7},"lk-print-11":{"x":15.5,"y":-54.9,"r":-7.2},"lk-print-4":{"x":38.3,"y":-83.2,"r":4.4},"lk-print-3.lk-supplement-device":{"x":-25.3,"y":47.9,"r":-11.2},"lk-photo":{"x":0,"y":0,"r":0},"lk-print-9":{"x":138.5,"y":73.3,"r":-12.9},"lk-print-8":{"x":88,"y":-53.8,"r":3.6},"lk-print-12":{"x":13.6,"y":-1.4},"lk-maquette":{"x":-11.8,"y":-65.6,"r":0},"lk-world-cube-preview":{"x":22.9,"y":-70.2,"r":-9.9}};
 window.LK_FINAL_PLAN = FINAL;
 function keyOf(el) {
  return [...el.classList].filter(c => /^lk-/.test(c) && !/cursor|is-|lk-object|lk-photo-print|lk-rendered/.test(c)).join('.') || el.tagName;
 }
 function applyFinal() {
  if (/[?&]uredi=1/.test(location.search)) return;
  const scene = document.querySelector('#lk-balanced-table .lk-scene'); if (!scene) return;
  const sc = scene.offsetWidth / 4000; if (!sc) return;
  for (const el of scene.children) {
   const f = FINAL[keyOf(el)]; if (!f) continue;
   el.style.translate = (f.x * sc) + 'px ' + (f.y * sc) + 'px';
   el.style.rotate = (f.r || 0) + 'deg';
  }
 }
 const o = window.LK_NUDGE;
 window.LK_NUDGE = function () { const r = o && o.apply(this, arguments); applyFinal(); return r; };
 window.addEventListener('load', () => { applyFinal(); setTimeout(applyFinal, 800); setTimeout(applyFinal, 2500); });
 window.addEventListener('resize', () => setTimeout(applyFinal, 300));
})();
