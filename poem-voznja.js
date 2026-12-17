(() => {
 if (!document.documentElement.hasAttribute('data-poem-miniature')) return;

 const pan = document.querySelector('.lk-pan');
 const scene = pan.querySelector('.lk-scene');
 const car = scene.querySelector('.lk-print-7');
 car.setAttribute('aria-label', 'A Poem Unfair — povuci za vožnju ili koristi strelice');


 let drag = null;
 let ignoreClickUntil = 0;
 let angle = null;

 function heading(){
  if(angle!==null)return angle;
  const value=getComputedStyle(car).getPropertyValue('--poem-angle');
  if(value.trim().endsWith('rad'))return parseFloat(value)||0;
  return (parseFloat(getComputedStyle(car).getPropertyValue('--print-angle'))||0)*Math.PI/180;
 }
 // Kut 0 znači da autić gleda prema dolje (+y), kao i do sada.
 const forward = a => ({x: -Math.sin(a), y: Math.cos(a)});

 function limit(x, y, box) {
  const a=heading(),c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));
  const marginX=(car.offsetWidth*c+car.offsetHeight*s)/2;
  const marginY=(car.offsetWidth*s+car.offsetHeight*c)/2;
  return {
   x: Math.max(marginX, Math.min(box.width - marginX, x)),
   y: Math.max(marginY, Math.min(box.height - marginY, y))
  };
 }

 function setAngle(a){
  angle = a;
  car.style.setProperty('--poem-angle', angle + 'rad');
 }

 function place(x, y){
  const box = scene.getBoundingClientRect();
  ({x, y} = limit(x, y, box));
  car.style.setProperty('--poem-x', x / box.width * 100 + '%');
  car.style.setProperty('--poem-y', y / box.height * 100 + '%');
 }

 // Pomak po smjeru autića; okretanje je proporcionalno prijeđenom putu.
 function advance(distance, steer){
  const length = Math.max(car.offsetWidth, car.offsetHeight) || 40;
  const maxTurn = Math.abs(distance) / (length * .9);
  const turn = Math.max(-maxTurn, Math.min(maxTurn, steer));
  setAngle(heading() + (distance < 0 ? -turn : turn));
  const f = forward(angle);
  place(car.offsetLeft + f.x * distance, car.offsetTop + f.y * distance);
 }

 // Vožnja: miš drži autić za NOS. Nos ide za mišem, zadnji kotači se kotrljaju samo
 // u smjeru u kojem autić gleda (nema bočnog klizanja), pa autić skreće u pravim lukovima,
 // kao kad vučeš pravi auto za prednji kraj. Može i unatrag ako miš povučeš natrag.
 let rx = 0, ry = 0, hx = 0, hy = 1;        // zadnja osovina i smjer (jedinični vektor)
 let fx = 0, fy = 0;                        // zaglađeni nos
 let rolling = 0, last = 0;

 function wheelbase(){ return (car.offsetHeight || 40) * .8; }       // zadnja osovina → nos
 function centerOf(){ const L = wheelbase(); return { x: rx + hx * L * .375, y: ry + hy * L * .375 }; }

 function syncAngle(){ setAngle(Math.atan2(-hx, hy)); }

 function startDrive(event){
  const box = scene.getBoundingClientRect();
  const a = heading(), f = forward(a), L = wheelbase();
  hx = f.x; hy = f.y;
  const cx = car.offsetLeft, cy = car.offsetTop;
  rx = cx - hx * L * .375; ry = cy - hy * L * .375;
  fx = rx + hx * L; fy = ry + hy * L;
  drag.offX = fx - (event.clientX - box.left);   // nos se dovuče do miša
  drag.offY = fy - (event.clientY - box.top);
 }

 function step(now){
  rolling = 0;
  const dt = Math.min(40, last ? now - last : 16);
  last = now;
  if (!drag?.moving) { last = 0; car.classList.remove('is-driving'); return; }

  const box = scene.getBoundingClientRect();
  const viewport = pan.getBoundingClientRect();
  const buffer = 42;
  const dir = drag.x < viewport.left + buffer ? -1 : drag.x > viewport.right - buffer ? 1 : 0;
  pan.scrollLeft += dir * dt * .36;

  const k = Math.exp(-dt / 140);
  drag.offX *= k; drag.offY *= k;
  const tx = drag.x - box.left + drag.offX, ty = drag.y - box.top + drag.offY;
  // lagano zaglađivanje nosa da vožnja bude mekana
  const follow = 1 - Math.exp(-dt / 38);
  const L = wheelbase();
  let mx = (tx - fx) * follow, my = (ty - fy) * follow;
  const total = Math.hypot(mx, my);
  const n = Math.max(1, Math.ceil(total / 3));
  mx /= n; my /= n;
  for (let i = 0; i < n; i++) {
   // pomak nosa; zadnja osovina se miče samo duž smjera autića
   const along = mx * hx + my * hy;
   rx += hx * along; ry += hy * along;
   fx += mx; fy += my;
   const dx = fx - rx, dy = fy - ry, d = Math.hypot(dx, dy) || 1;
   hx = dx / d; hy = dy / d;
   // nos je kruta veza: ne smije se odmaknuti od osovine više od razmaka osovina
   fx = rx + hx * L; fy = ry + hy * L;
  }
  // rub stola: ne izlazi, a pomak se prenosi na osovinu
  syncAngle();
  const c = centerOf();
  const lim = limit(c.x, c.y, box);
  if (Math.abs(lim.x - c.x) > .01 || Math.abs(lim.y - c.y) > .01) {
   rx += lim.x - c.x; ry += lim.y - c.y;
   fx += lim.x - c.x; fy += lim.y - c.y;
  }
  place(lim.x, lim.y);
  rolling = requestAnimationFrame(step);
 }

 function roll(){ if (!rolling) { last = 0; rolling = requestAnimationFrame(step); } }

 car.addEventListener('pointerdown', event => {
  if (event.button !== 0 || drag) return;
  ignoreClickUntil = 0;
  drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY, x: event.clientX, y: event.clientY, moving: false, offX: 0, offY: 0 };
 });

 window.addEventListener('pointermove', event => {
  if (event.pointerId !== drag?.id) return;
  drag.x = event.clientX;
  drag.y = event.clientY;
  if (!drag.moving) {
   if (Math.hypot(drag.x - drag.startX, drag.y - drag.startY) < 5) return;
   drag.moving = true;
   startDrive(event);
   try { car.setPointerCapture(event.pointerId); } catch (e) {}
   car.classList.add('is-driving');
   roll();
  }
 });

 function release(event) {
  if (event.pointerId !== drag?.id) return;
  if (drag.moving) ignoreClickUntil = performance.now() + 400;
  drag = null;
 }

 window.addEventListener('pointerup', release);
 window.addEventListener('pointercancel', release);
 car.addEventListener('lostpointercapture', release);
 car.addEventListener('click', event => {
  if (event.detail === 0 || performance.now() >= ignoreClickUntil) return;
  event.preventDefault();
  event.stopImmediatePropagation();
 }, true);

 // Strelice: gore gas, dolje rikverc, lijevo/desno volan (skreće dok se kreće).
 car.addEventListener('keydown', event => {
  // [put u px, volan]: volan je lijevo/desno iz pogleda vozača.
  const keys = { ArrowUp: [10, 0], ArrowDown: [-7, 0], ArrowLeft: [6, -Math.PI], ArrowRight: [6, Math.PI] };
  const step = keys[event.key];
  if (!step) return;
  event.preventDefault();
  advance(step[0], step[1]);
  const position = car.getBoundingClientRect();
  const viewport = pan.getBoundingClientRect();
  if (position.left < viewport.left) pan.scrollLeft -= 10;
  else if (position.right > viewport.right) pan.scrollLeft += 10;
 });
})();
