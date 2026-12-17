(() => {
 if (!document.documentElement.hasAttribute('data-culture-holo')) return;

 const pan = document.querySelector('.lk-pan');
 const print = pan.querySelector('.lk-print-9');
 const reflection = print.querySelector('.lk-culture-glint');
 const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
 const phases = Array.from({length: 9}, (_, index) => {
  const image = new Image();
  image.alt = '';
  image.decoding = 'async';
  image.src = 'photos/culture-holo-v001/phase-' + String(index).padStart(2, '0') + '.webp';
  reflection.append(image);
  return image;
 });
 let frame = 0;
 let visible = [];
 let pointerX = null;

 function reflect() {
  const photo = print.getBoundingClientRect();
  const viewport = pan.getBoundingClientRect();
  if (!viewport.width || !photo.width) return;
  const center = photo.left + photo.width / 2;
  const fitsViewport = pan.scrollWidth <= pan.clientWidth + 2;
  const position = reducedMotion.matches ? .5 : fitsViewport && pointerX !== null ?
   .5 + (pointerX - center) / (photo.width * 1.65) :
   (center - viewport.left) / viewport.width;
  const progress = Math.max(0, Math.min(1, position)) * (phases.length - 1);
  const first = Math.floor(progress);
  const fraction = progress - first;

  for (const phase of visible) phase.style.opacity = '0';
  phases[first].style.opacity = String(1 - fraction);
  visible = [phases[first]];
  if (fraction) {
   phases[first + 1].style.opacity = String(fraction);
   visible.push(phases[first + 1]);
  }
 }

 function requestReflection() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
   frame = 0;
   reflect();
  });
 }

 pan.addEventListener('scroll', requestReflection, {passive: true});
 pan.addEventListener('pointermove', ({clientX, pointerType}) => {
  if (pointerType === 'touch') return;
  pointerX = clientX;
  requestReflection();
 }, {passive: true});
 pan.addEventListener('pointerleave', () => {
  pointerX = null;
  requestReflection();
 });
 reducedMotion.addEventListener('change', requestReflection);
 new ResizeObserver(requestReflection).observe(pan);
 requestReflection();
})();
