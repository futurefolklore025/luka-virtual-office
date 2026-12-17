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

 // Vožnja mišem kao pravi auto (model bicikla): miš je cilj, autić ubrzava, ima
 // zalet, kotači se okreću postupno, skreće samo dok se kreće i to u luku oko
 // stražnje osovine. Kad pustiš, još malo otkotrlja i stane.
 const PHYS = {
  maxSpeed: .24,      // px/ms naprijed
  maxReverse: .09,    // px/ms unatrag
  accel: .00055,      // px/ms²
  brake: .0011,       // px/ms² kad treba usporiti
  coast: .00045,      // px/ms² trenje nakon što pustiš
  maxSteer: .62,      // rad, najveći zakret kotača
  steerRate: .0042    // rad/ms, koliko brzo se volan okreće
 };
 let v = 0, steer = 0, rolling = 0, last = 0;

 function axle(){ return (car.offsetHeight || 40) * .62; }   // razmak osovina

 function step(now){
  rolling = 0;
  const dt = Math.min(40, last ? now - last : 16);
  last = now;
  const box = scene.getBoundingClientRect();
  const a = heading();
  const f = forward(a);
  const L = axle();
  // stražnja osovina je pola razmaka iza središta
  const rx = car.offsetLeft - f.x * L / 2, ry = car.offsetTop - f.y * L / 2;

  let targetV = 0, targetSteer = 0;
  if (drag?.moving) {
   const viewport = pan.getBoundingClientRect();
   const buffer = 42;
   const dir = drag.x < viewport.left + buffer ? -1 : drag.x > viewport.right - buffer ? 1 : 0;
   pan.scrollLeft += dir * dt * .36;
   const tx = drag.x - box.left, ty = drag.y - box.top;
   const dx = tx - rx, dy = ty - ry, dist = Math.hypot(dx, dy);
   // kut cilja u odnosu na smjer autića (0 = ravno naprijed)
   const alpha = Math.atan2(f.x * dy - f.y * dx, f.x * dx + f.y * dy);
   const behind = Math.abs(alpha) > 2.2;
   if (dist > L * .8) {
    if (behind) {
     // cilj iza: rikverc, zadnjim krajem prema cilju
     const back = Math.atan2(Math.sin(alpha + Math.PI), Math.cos(alpha + Math.PI));
     targetV = -Math.min(PHYS.maxReverse, dist * .0012);
     targetSteer = -Math.atan2(2 * L * Math.sin(back), Math.max(dist, L));
    } else {
     // pure pursuit: luk koji vodi stražnju osovinu kroz cilj
     targetSteer = Math.atan2(2 * L * Math.sin(alpha), Math.max(dist, L));
     targetV = Math.min(PHYS.maxSpeed, dist * .0016) * (1 - Math.min(.55, Math.abs(alpha) / 3));
    }
   }
  }
  targetSteer = Math.max(-PHYS.maxSteer, Math.min(PHYS.maxSteer, targetSteer));
  const ds = PHYS.steerRate * dt;
  steer += Math.max(-ds, Math.min(ds, targetSteer - steer));

  const rate = !drag?.moving ? PHYS.coast : (Math.sign(targetV) !== Math.sign(v) || Math.abs(targetV) < Math.abs(v) ? PHYS.brake : PHYS.accel);
  const dv = rate * dt;
  v += Math.max(-dv, Math.min(dv, targetV - v));
  if (!drag?.moving && Math.abs(v) < .004) v = 0;

  if (v !== 0) {
   const nextA = a + (v * dt / L) * Math.tan(steer);
   const nf = forward(nextA);
   const nrx = rx + f.x * v * dt, nry = ry + f.y * v * dt;
   setAngle(nextA);
   const cx = nrx + nf.x * L / 2, cy = nry + nf.y * L / 2;
   const lim = limit(cx, cy, box);
   if (Math.abs(lim.x - cx) > .5 || Math.abs(lim.y - cy) > .5) v = 0;   // udar u rub stola
   place(lim.x, lim.y);
  }
  if (drag?.moving || v !== 0) rolling = requestAnimationFrame(step);
  else { last = 0; car.classList.remove('is-driving'); }
 }

 function roll(){ if (!rolling) { last = 0; rolling = requestAnimationFrame(step); } }

 car.addEventListener('pointerdown', event => {
  if (event.button !== 0 || drag) return;
  ignoreClickUntil = 0;
  drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY, x: event.clientX, y: event.clientY, moving: false };
 });

 window.addEventListener('pointermove', event => {
  if (event.pointerId !== drag?.id) return;
  drag.x = event.clientX;
  drag.y = event.clientY;
  if (!drag.moving) {
   if (Math.hypot(drag.x - drag.startX, drag.y - drag.startY) < 5) return;
   drag.moving = true;
   try { car.setPointerCapture(event.pointerId); } catch {}
   car.classList.add('is-driving');
   roll();
  }
 });

 function release(event) {
  if (event.pointerId !== drag?.id) return;
  if (drag.moving) ignoreClickUntil = performance.now() + 400;
  drag = null;
  roll();   // otkotrlja se do kraja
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
