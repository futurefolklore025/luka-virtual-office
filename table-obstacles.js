// Razmak točke (u koordinatama stola) od stvarnog, zakrenutog oblika autića.
function carGap(scene, x, y) {
  const car = scene.querySelector('.lk-print-7');
  if (!car || car.hidden || !document.documentElement.hasAttribute('data-poem-miniature')) return Infinity;
  const css = getComputedStyle(car), v = css.getPropertyValue('--poem-angle').trim();
  const a = v.endsWith('rad') ? parseFloat(v) || 0 : (parseFloat(css.getPropertyValue('--print-angle')) || 0) * Math.PI / 180;
  const q = car.getBoundingClientRect(), o = scene.getBoundingClientRect();
  const dx = x - (q.left + q.width / 2 - o.left), dy = y - (q.top + q.height / 2 - o.top);
  const u = Math.abs(-Math.sin(a) * dx + Math.cos(a) * dy) - car.offsetHeight * .46;
  const w = Math.abs(Math.cos(a) * dx + Math.sin(a) * dy) - car.offsetWidth * .23;
  return Math.hypot(Math.max(u, 0), Math.max(w, 0)) + Math.min(Math.max(u, w), 0);
}

function tableFootprints(scene, skip = '') {
  const origin = scene.getBoundingClientRect();
  const shapes = [
    { selector: '.lk-spring', circle: [.589, .5, .283] },
    { selector: '.lk-maquette', circle: [.5, .5, .49] },
    { selector: '.lk-cord-switch', bounds: [0, 0, 1, 1] },
    { selector: '.lk-v007-tray', bounds: [.15, .15, .68, .81] },
    { selector: '.lk-contact', bounds: [.32, .08, .92, .60] },
    { selector: '.lk-pikula', bounds: [.07, .12, .93, .88] },
    { selector: '.lk-supplement-device', bounds: [.27, .12, .9, .8] },
    { selector: '.lk-v007-box', bounds: [.065, .26, .462, .835] },
    { selector: '.lk-mammii-blender-box', bounds: [.065, .26, .462, .835] },
    { selector: '.lk-clay-stone', bounds: [.08, .08, .92, .92] },
    // Predmeti s visinom preko kojih lupa ne smije prijeći.
    { selector: '.lk-moth', bounds: [.1, .1, .9, .9] },
    { selector: 'html[data-poem-miniature] .lk-print-7', bounds: [.12, .12, .88, .88] },
    { selector: '.lk-bonbons', bounds: [.06, .08, .94, .92] },
    { selector: '.lk-table-monitor .lk-monitor-screen', bounds: [0, 0, 1, 1] }
  ];
  return shapes.flatMap(({selector, circle, bounds}) => {
    if (skip && selector === skip) return [];
    const element = scene.querySelector(selector);
    if (!element || element.hidden) return [];
    const q = element.getBoundingClientRect();
    if (!q.width || !q.height) return [];
    const left = q.left - origin.left;
    const top = q.top - origin.top;
    if (circle) {
      const [x, y, radius] = circle;
      const cx = left + x * q.width, cy = top + y * q.height, r = radius * q.width;
      return [{left:cx-r,right:cx+r,top:cy-r,bottom:cy+r,cx,cy,r}];
    }
    const [x1, y1, x2, y2] = bounds;
    return [{
      left:left+x1*q.width, right:left+x2*q.width,
      top:top+y1*q.height, bottom:top+y2*q.height
    }];
  });
}

function footprintDistance(shape, x, y) {
  if (shape.r) return Math.hypot(x - shape.cx, y - shape.cy) - shape.r;
  const dx = Math.max(shape.left-x, x-shape.right);
  const dy = Math.max(shape.top-y, y-shape.bottom);
  return Math.hypot(Math.max(dx,0),Math.max(dy,0)) + Math.min(Math.max(dx,dy),0);
}


// Prepreke za autić (vozi preko svega osim ovoga). Odabrao Luka po brojevima:
// lampa Spring (kugla + prekidač), moljac, otisak kamena, kugla, maketa,
// samo kutija/tacna kod Mammii, Supplement uređaj, telefon.
function carBlockers(scene) {
  const origin = scene.getBoundingClientRect();
  const shapes = [
    { selector: '.lk-spring', circle: [.589, .5, .283] },
    { selector: '.lk-cord-switch', bounds: [0, 0, 1, 1] },
    { selector: '.lk-moth', bounds: [-.08, -.08, 1.08, 1.08] },
    { selector: '.lk-clay-stone', bounds: [.08, .08, .92, .92] },
    { selector: '.lk-pikula', bounds: [.07, .12, .93, .88] },
    { selector: '.lk-maquette', circle: [.5, .5, .49] },
    { selector: '.lk-v007-tray', bounds: [0, 0, 1, 1] },
    { selector: '.lk-v007-box', bounds: [.065, .26, .462, .835] },
    { selector: '.lk-supplement-device', bounds: [.08, .08, .92, .92] },
    { selector: '.lk-contact', bounds: [.32, .08, .92, .60] }
  ];
  return shapes.flatMap(({selector, circle, bounds}) => {
    return [...scene.querySelectorAll(selector)].flatMap(element => {
      if (element.hidden) return [];
      const q = element.getBoundingClientRect();
      if (!q.width || !q.height) return [];
      const left = q.left - origin.left, top = q.top - origin.top;
      if (circle) {
        const [x, y, radius] = circle;
        const cx = left + x * q.width, cy = top + y * q.height, r = radius * q.width;
        return [{left:cx-r,right:cx+r,top:cy-r,bottom:cy+r,cx,cy,r}];
      }
      const [x1, y1, x2, y2] = bounds;
      return [{left:left+x1*q.width, right:left+x2*q.width, top:top+y1*q.height, bottom:top+y2*q.height}];
    });
  });
}
