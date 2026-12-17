// Keep the native player, but renew its rendering surface after a suspension.
// Some WebKit sessions keep advancing a detached decoder without painting video.
window.mountPoemFilm = function mountPoemFilm(root, reducedMotion) {
 const figure = root.querySelector('[data-project="a-poem-unfair"] #case-film .case-film');
 let video = figure?.querySelector('video[data-resilient-film]');
 if (!video) return () => {};

 const events = new AbortController();
 let nodeEvents, inView = false, disposed = false, generation = 0;
 let width = innerWidth, resizeTimer, automaticPause = false;
 let position = 0, muted = video.muted, volume = video.volume, userPaused = false;
 let needsFreshPlayer = true;

 function remember() {
  if (Number.isFinite(video.currentTime)) position = video.currentTime;
  muted = video.muted;
  volume = video.volume;
 }
 function suspend() {
  remember();
  if (!video.paused) { automaticPause = true; video.pause(); }
  needsFreshPlayer = true;
 }
 function playWhenReady() {
  if (disposed || !inView || document.hidden || userPaused || reducedMotion.matches) return;
  video.play().catch(() => {}); // Native controls remain available if autoplay is denied.
 }
 function renew() {
  const previous = video;
  nodeEvents?.abort();
  video = previous.cloneNode(false);
  video.removeAttribute('src');
  video.autoplay = false;
  video.preload = 'auto';
  video.muted = muted;
  video.defaultMuted = muted;
  video.volume = volume;
  video.dataset.playerGeneration = String(++generation);
  nodeEvents = new AbortController();
  const signal = nodeEvents.signal;
  automaticPause = false;
  const current = video;
  video.addEventListener('loadedmetadata', () => {
   if (current !== video || disposed) return;
   if (position > 0) video.currentTime = Math.min(position, Math.max(0, video.duration - .05));
  }, {signal});
  video.addEventListener('loadeddata', () => { if (!video.seeking) playWhenReady(); }, {signal});
  video.addEventListener('seeked', playWhenReady, {signal});
  video.addEventListener('pause', () => {
   if (automaticPause) { automaticPause = false; return; }
   if (inView && !document.hidden && video.readyState >= 2) userPaused = true;
  }, {signal});
  video.addEventListener('play', () => { userPaused = false; automaticPause = false; }, {signal});
  previous.replaceWith(video);
  previous.removeAttribute('src');
  previous.load();
  needsFreshPlayer = false;
  video.src = video.dataset.video;
  video.load();
 }
 function resume() {
  if (disposed || !inView || document.hidden) return;
  if (needsFreshPlayer) renew();
  else playWhenReady();
 }
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (entry.isIntersecting === inView) continue;
   inView = entry.isIntersecting;
   if (inView) resume(); else suspend();
  }
 }, {rootMargin:'100px'});
 observer.observe(figure);
 document.addEventListener('visibilitychange', () => {
  if (document.hidden) suspend(); else resume();
 }, {signal:events.signal});
 window.addEventListener('pageshow', event => {
  if (event.persisted) { suspend(); resume(); }
 }, {signal:events.signal});
 window.addEventListener('resize', () => {
  if (innerWidth === width) return; // Mobile browser-bar height changes need no reset.
  width = innerWidth;
  suspend();
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(resume, 100);
 }, {signal:events.signal});
 reducedMotion.addEventListener('change', () => {
  video.autoplay = false;
  if (reducedMotion.matches) suspend(); else resume();
 }, {signal:events.signal});
 return () => {
  disposed = true;
  observer.disconnect();
  clearTimeout(resizeTimer);
  events.abort();
  nodeEvents?.abort();
  video.pause();
  video.removeAttribute('src');
  video.load();
 };
};
