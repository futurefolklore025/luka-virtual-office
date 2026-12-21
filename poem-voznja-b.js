(() => {
 if (!document.documentElement.hasAttribute('data-poem-miniature')) return;

 const pan = document.querySelector('.lk-pan');
 const scene = pan.querySelector('.lk-scene');
 const car = scene.querySelector('.lk-print-7');
 car.setAttribute('aria-label', 'A Poem Unfair — povuci za vožnju ili koristi strelice');


 ['h l','h r','beam','t l','t r','rbeam'].forEach(c=>{const e=document.createElement('span');e.className='lk-cl '+c;e.setAttribute('aria-hidden','true');car.append(e);});
 let lightsOff=0;
 const lightsOn=()=>{clearTimeout(lightsOff);car.classList.add('lk-lights');};
 const lightsLater=()=>{clearTimeout(lightsOff);lightsOff=setTimeout(()=>{car.classList.remove('lk-lights','lk-rev');},1400);};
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

 // Autić ne smije u predmete koje je Luka označio (carBlockers u table-obstacles.js).
 function blockedAt(x, y, a){
  if (typeof carBlockers !== 'function') return false;
  const shapes = carBlockers(scene);
  if (!shapes.length) return false;
  const W = car.offsetWidth, H = car.offsetHeight;
  const fx = -Math.sin(a), fy = Math.cos(a), sx = Math.cos(a), sy = Math.sin(a);
  for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) {
   const u = i / 3 * H * .46, v = j / 2 * W * .21;
   const px = x + fx * u + sx * v, py = y + fy * u + sy * v;
   for (const shape of shapes) if (footprintDistance(shape, px, py) < 0) return true;
  }
  return false;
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
  const oldAngle = heading();
  setAngle(oldAngle + (distance < 0 ? -turn : turn));
  const f = forward(angle);
  const nx = car.offsetLeft + f.x * distance, ny = car.offsetTop + f.y * distance;
  if (blockedAt(nx, ny, angle)) { setAngle(oldAngle); return; }
  place(nx, ny);
 }

 // Vožnja kao pravi auto: prednji kotači se okreću (najviše oko 40°) prema mjestu na koje
 // vučeš autić za nos, a autić se kreće samo u smjeru kotača. Zato ne klizi bočno:
 // da bi skrenuo, mora voziti u luku, a da bi se okrenuo, mora imati prostora.
 // Ako miš povučeš iza autića, vozi unatrag.
 const CAR = {
  maxSteer: .70,        // rad, najveći zakret prednjih kotača (~40°)
  steerRate: .0055,     // rad/ms, brzina okretanja volana
  maxSpeed: .32,        // px/ms naprijed
  maxReverse: .16,      // px/ms unatrag
  accel: .0011,         // px/ms²
  gain: .014,           // brzina po pikselu udaljenosti nosa od miša
  friction: .0009       // kočenje kad pustiš
 };
 let rx = 0, ry = 0, hx = 0, hy = 1;   // zadnja osovina i smjer
 let steerAngle = 0, speed = 0;
 let rolling = 0, last = 0;

 const bodyH = () => car.offsetHeight || 40;
 const wheelbase = () => bodyH() * .6;
 const centerOf = () => ({ x: rx + hx * bodyH() * .3, y: ry + hy * bodyH() * .3 });
 const syncAngle = () => setAngle(Math.atan2(-hx, hy));
 const rotate = (x, y, a) => ({ x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) });
 const angleBetween = (ax, ay, bx, by) => Math.atan2(ax * by - ay * bx, ax * bx + ay * by);

 function startDrive(event){
  const box = scene.getBoundingClientRect();
  const f = forward(heading()), H = bodyH();
  hx = f.x; hy = f.y;
  rx = car.offsetLeft - hx * H * .3; ry = car.offsetTop - hy * H * .3;
  // ako se auto još kotrlja nakon puštanja, ponovno hvatanje zadržava brzinu i volan (inercija)
  if (!rolling || Math.abs(speed) < .01) { steerAngle = 0; speed = 0; }
  const frontX = rx + hx * wheelbase(), frontY = ry + hy * wheelbase();
  drag.offX = frontX - (event.clientX - box.left);   // prednja osovina se dovuče do miša
  drag.offY = frontY - (event.clientY - box.top);
 }

 function step(now){
  rolling = 0;
  car.classList.toggle('lk-rev', speed < -.004);
  const dt = Math.min(40, last ? now - last : 16);
  last = now;
  const box = scene.getBoundingClientRect();
  const L = wheelbase();
  const frontX = rx + hx * L, frontY = ry + hy * L;

  let targetSpeed = 0, targetSteer = steerAngle;
  if (drag?.moving) {
   const viewport = pan.getBoundingClientRect();
   const buffer = 42;
   const dir = drag.x < viewport.left + buffer ? -1 : drag.x > viewport.right - buffer ? 1 : 0;
   pan.scrollLeft += dir * dt * .36;
   const k = Math.exp(-dt / 350);
   drag.offX *= k; drag.offY *= k;
   const dx = drag.x - box.left + drag.offX - frontX, dy = drag.y - box.top + drag.offY - frontY;
   const dist = Math.hypot(dx, dy);
   if (dist > 2) {
    // cilj ispred ili iza (s obzirom na smjer autića)
    const sign = (hx * dx + hy * dy) >= 0 ? 1 : -1;
    const err = angleBetween(hx, hy, dx * sign, dy * sign);
    targetSteer = Math.max(-CAR.maxSteer, Math.min(CAR.maxSteer, err));
    const w = rotate(hx, hy, steerAngle);             // smjer kotača
    const align = Math.max(0, (w.x * dx * sign + w.y * dy * sign) / dist);
    const cap = sign > 0 ? CAR.maxSpeed : CAR.maxReverse;
    targetSpeed = sign * Math.min(cap, dist * CAR.gain) * (.25 + .75 * align);
   }
  }
  const ds = CAR.steerRate * dt;
  steerAngle += Math.max(-ds, Math.min(ds, targetSteer - steerAngle));
  const rate = drag?.moving ? CAR.accel : CAR.friction;
  const dv = rate * dt;
  speed += Math.max(-dv, Math.min(dv, targetSpeed - speed));
  if (!drag?.moving && Math.abs(speed) < .004) speed = 0;

  if (speed !== 0) {
   // model bicikla: zadnja osovina ide duž trupa, trup se okreće oko nje
   const dist = speed * dt;
   const before = { rx, ry, hx, hy };
   const turn = dist * Math.sin(steerAngle) / L;
   rx += hx * dist * Math.cos(steerAngle); ry += hy * dist * Math.cos(steerAngle);
   const h = rotate(hx, hy, turn); hx = h.x; hy = h.y;
   syncAngle();
   const c = centerOf();
   const lim = limit(c.x, c.y, box);
   if (Math.abs(lim.x - c.x) > .5 || Math.abs(lim.y - c.y) > .5) speed = 0;   // udar u rub stola
   rx += lim.x - c.x; ry += lim.y - c.y;
   if (blockedAt(lim.x, lim.y, angle)) {   // udar u predmet: ostaje gdje je
    ({ rx, ry, hx, hy } = before);
    syncAngle();
    speed = 0;
   } else place(lim.x, lim.y);
  }
  if (drag?.moving || speed !== 0) rolling = requestAnimationFrame(step);
  else { last = 0; car.classList.remove('is-driving','lk-rev'); lightsLater(); }
 }

 function roll(){ if (!rolling) { last = 0; rolling = requestAnimationFrame(step); } }

 car.addEventListener('pointerdown', event => {
  if (event.button !== 0 || drag) return;
  ignoreClickUntil = 0;
  lightsOn();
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
  lightsLater();
  if (drag.moving) ignoreClickUntil = performance.now() + 400;
  drag = null;
  roll();   // otkotrlja se do zaustavljanja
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
  lightsOn();car.classList.toggle('lk-rev',step[0]<0);lightsLater();
  advance(step[0], step[1]);
  const position = car.getBoundingClientRect();
  const viewport = pan.getBoundingClientRect();
  if (position.left < viewport.left) pan.scrollLeft -= 10;
  else if (position.right > viewport.right) pan.scrollLeft += 10;
 });
})();
