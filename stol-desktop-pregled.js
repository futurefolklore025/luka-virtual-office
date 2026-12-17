(() => {
 const options = new URLSearchParams(location.search);
 if (options.get('stol') !== 'aktualni' || !matchMedia('(min-width: 641px)').matches) return;

 const table = document.querySelector('#lk-balanced-table .lk-scene');
 const world = table?.querySelector('.lk-print-10');
 if (!world) return;

 const cube = new Image();
 cube.className = 'lk-world-cube-preview';
 cube.src = 'photos/world-mlijecni-kubus-proba.webp';
 cube.alt = '';
 cube.setAttribute('aria-hidden', 'true');
 // World v002 A crop on the 8000 px base. The scene itself starts at the table edge.
 Object.assign(cube.style, {
  position: 'absolute',
  left: '29.63625%',
  top: '3.834375%',
  width: '6.1%',
  height: '24.2%',
  // The glass cube is a raised tabletop object; keep it above paper/tray layers.
  zIndex: '7',
  filter: 'contrast(1.22) saturate(1.12) drop-shadow(0 2px 3px #26364136)',
  pointerEvents: 'none'
 });
 // Avoid briefly showing the old World print while the cube image loads.
 // World print (slika iz Flabbergast World casea) ostaje na stolu; kocka je mali predmet uz njega.
 cube.addEventListener('load', () => {
  world.before(cube);
  let plan = [];
  try { plan = JSON.parse(localStorage.getItem('lk-table-plan-v2') || '[]'); } catch {}
  const savedPlan = plan.length > 0;
  if (!savedPlan) plan = structuredClone(window.LK_DEFAULT_PLAN || []);
  const item = plan.find(entry => entry.id === 'cube');
  const sceneScale = table.getBoundingClientRect().width / 4000;
  if (item && sceneScale > 0) {
    const rotation = Number(item.rotation ?? item.r) || 0;
    const w = 550, h = 550, a = rotation * Math.PI / 180;
    const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
    const halfW = (w * c + h * s) / 2, halfH = (w * s + h * c) / 2;
    const edge = 18;
    item.x = Math.max(halfW + edge, Math.min(4000 - halfW - edge, Number(item.x) || 0));
    item.y = Math.max(halfH + edge, Math.min(800 - halfH - edge, Number(item.y) || 0));
    // Keep the visible glass body clear of the large circular maquette beside it.
    const maquette = table.querySelector('.lk-maquette');
    if (maquette) {
     for (let attempt = 0; attempt < 4; attempt++) {
      const mr = maquette.getBoundingClientRect();
      const cx = table.getBoundingClientRect().left + item.x * sceneScale;
      const cy = table.getBoundingClientRect().top + item.y * sceneScale;
      const cr = { left: cx - 0.20 * w * sceneScale, right: cx + 0.20 * w * sceneScale,
                   top: cy - 0.19 * h * sceneScale, bottom: cy + 0.19 * h * sceneScale };
      if (cr.right <= mr.left || cr.left >= mr.right || cr.bottom <= mr.top || cr.top >= mr.bottom) break;
      item.x = Math.max(halfW + edge, item.x - 180);
     }
    }
    cube.style.left = item.x * sceneScale + 'px';
    cube.style.top = item.y * sceneScale + 'px';
    cube.style.transform = `translate(-50%,-50%) rotate(${rotation}deg)`;
    item.rotation = rotation;
    if (savedPlan) localStorage.setItem('lk-table-plan-v2', JSON.stringify(plan));
  }
 }, { once: true });

 if (options.get('poem') === 'figurica') {
  const lexus = table.querySelector('.lk-es');
  if (lexus) lexus.style.display = 'none';
 }
})();
