(() => {
 if (!document.documentElement.hasAttribute('data-poem-miniature')) return;

 const pan = document.querySelector('.lk-pan');
 const scene = pan.querySelector('.lk-scene');
 const car = scene.querySelector('.lk-print-7');
 car.setAttribute('aria-label', 'A Poem Unfair — povuci ili koristi strelice za vožnju, klikni za otvaranje');
 { const st = document.createElement('style'); st.textContent = '#lk-balanced-table .lk-print-7:focus,#lk-balanced-table .lk-print-7:focus-visible{outline:none}'; document.head.appendChild(st); }

 let drag = null;
 let frame = 0;
 let ignoreClickUntil = 0;
 let angle = null;

 function heading(){
  if(angle!==null)return angle;
  const value=getComputedStyle(car).getPropertyValue('--poem-angle');
  if(value.trim().endsWith('rad'))return parseFloat(value)||0;
  return (parseFloat(getComputedStyle(car).getPropertyValue('--print-angle'))||0)*Math.PI/180;
 }

 function limit(x, y, box) {
  const a=heading(),c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));
  const marginX=(car.offsetWidth*c+car.offsetHeight*s)/2;
  const marginY=(car.offsetWidth*s+car.offsetHeight*c)/2;
  return {
   x: Math.max(marginX, Math.min(box.width - marginX, x)),
   y: Math.max(marginY, Math.min(box.height - marginY, y))
  };
 }

 function moveTo(x, y, turnLimit = Math.PI) {
  const box = scene.getBoundingClientRect();
  const dx = x - car.offsetLeft;
  const dy = y - car.offsetTop;
  if (Math.hypot(dx, dy) >= .9) {
   angle ??= heading();
   const wanted = Math.atan2(dy, dx) - Math.PI / 2;
   const difference = Math.atan2(Math.sin(wanted - angle), Math.cos(wanted - angle));
   angle += Math.max(-turnLimit, Math.min(turnLimit, difference));
   car.style.setProperty('--poem-angle', angle + 'rad');
  }
  ({x, y} = limit(x, y, box));
  car.style.setProperty('--poem-x', x / box.width * 100 + '%');
  car.style.setProperty('--poem-y', y / box.height * 100 + '%');
 }

 function drive(now) {
  frame = 0;
  if (!drag?.moving) return;
  const elapsed = Math.min(32, drag.lastFrame ? now - drag.lastFrame : 0);
  drag.lastFrame = now;
  const viewport = pan.getBoundingClientRect();
  const buffer = 42;
  const direction = drag.x < viewport.left + buffer ? -1 :
   drag.x > viewport.right - buffer ? 1 : 0;
  pan.scrollLeft += direction * elapsed * .36;
  const box = scene.getBoundingClientRect();
  const target = limit(drag.x - box.left + drag.offsetX, drag.y - box.top + drag.offsetY, box);
  // Smooth the first movement and turn instead of snapping to the latest pointer event.
  const follow = 1 - Math.exp(-elapsed / 92);
  drag.positionX += (target.x - drag.positionX) * follow;
  drag.positionY += (target.y - drag.positionY) * follow;
  moveTo(drag.positionX, drag.positionY, elapsed * .0028);
  frame = requestAnimationFrame(drive);
 }

 car.addEventListener('pointerdown', event => {
  if (event.button !== 0 || drag) return;
  ignoreClickUntil = 0;
  const bounds = car.getBoundingClientRect();
  drag = {
   id: event.pointerId,
   startX: event.clientX, startY: event.clientY,
   x: event.clientX, y: event.clientY,
   positionX: car.offsetLeft, positionY: car.offsetTop, lastFrame: 0,
   offsetX: bounds.left + bounds.width / 2 - event.clientX,
   offsetY: bounds.top + bounds.height / 2 - event.clientY,
   moving: false
  };
 });

 window.addEventListener('pointermove', event => {
  if (event.pointerId !== drag?.id) return;
  drag.x = event.clientX;
  drag.y = event.clientY;
  if (!drag.moving) {
   if (Math.hypot(drag.x - drag.startX, drag.y - drag.startY) < 5) return;
   drag.moving = true;
   car.setPointerCapture(event.pointerId);
   car.classList.add('is-driving');
   frame = requestAnimationFrame(drive);
  }
 });

 function release(event) {
  if (event.pointerId !== drag?.id) return;
  if (drag.moving) ignoreClickUntil = performance.now() + 400;
  drag = null;
  cancelAnimationFrame(frame);
  frame = 0;
  car.classList.remove('is-driving');
 }

 window.addEventListener('pointerup', release);
 window.addEventListener('pointercancel', release);
 car.addEventListener('lostpointercapture', release);
 car.addEventListener('click', event => {
  if (event.detail === 0 || performance.now() >= ignoreClickUntil) return;
  event.preventDefault();
  event.stopImmediatePropagation();
 }, true);

 const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
 car.addEventListener('keydown', event => {
  const step = arrows[event.key];
  if (!step) return;
  event.preventDefault();
  moveTo(car.offsetLeft + step[0] * 10, car.offsetTop + step[1] * 10);
  const position = car.getBoundingClientRect();
  const viewport = pan.getBoundingClientRect();
  if (position.left < viewport.left || position.right > viewport.right) pan.scrollLeft += step[0] * 10;
 });
})();
