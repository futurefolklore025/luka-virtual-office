(() => {
  const home = document.querySelector('.lk-home');
  const motion = home.querySelector('.lk-orb-motion');
  const still = home.querySelector('.lk-orb-still');
  const [shadow, orb] = motion.querySelectorAll('video');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let supportsAlpha = false;
  let shouldPlay = false;
  let playback = 0;
  let frame = 0;

  // Codec support alone does not tell us whether the decoder preserves alpha.
  function detectAlpha() {
    return new Promise(resolve => {
      const probe = document.createElement('video');
      const timeout = setTimeout(() => finish(false), 3500);
      function finish(result) {
        clearTimeout(timeout);
        resolve(result);
      }
      probe.muted = true;
      probe.preload = 'auto';
      probe.addEventListener('error', () => finish(false), {once: true});
      probe.addEventListener('loadeddata', () => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 16;
        try {
          const ctx = canvas.getContext('2d');
          ctx.drawImage(probe, 0, 0);
          const pixels = ctx.getImageData(0, 7, 16, 1).data;
          finish(pixels[3] < 16 && pixels[11 * 4 + 3] > 239);
        } catch {
          finish(false);
        }
      }, {once: true});
      probe.src = 'data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAJ9EU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHWTbuMU6uEElTDZ1OsggEnTbuMU6uEHFO7a1OsggJn7AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmsCrXsYMPQkBNgIxMYXZmNjEuNy4xMDBXQYxMYXZmNjEuNy4xMDBEiYhARAAAAAAAABZUrmvMrgEAAAAAAABD14EBc8WIGctXf842BF2cgQAitZyDdW5kiIEAhoVWX1ZQOYOBASPjg4QCYloA4JSwgRC6gRCagQJTwIEBVbCEVbmBARJUw2dAf3Nzn2PAgGfImUWjh0VOQ09ERVJEh4xMYXZmNjEuNy4xMDBzc9pjwItjxYgZy1d/zjYEXWfIpUWjh0VOQ09ERVJEh5hMYXZjNjEuMTkuMTAwIGxpYnZweC12cDlnyKFFo4hEVVJBVElPTkSHkzAwOjAwOjAwLjA0MDAwMDAwMAAfQ7Z1QLXngQCgQK+h1IEAAACCSYNCAADwAPYQOCQcGEoAACAgAGLv///ka9S83V/zR1hYAiK/UxhDto/bn3Mo0GC0t1tH34Jj/n9JiwYX///NOSvgBvL9TMYO8JeQ5+gZAHWh1qbU7oEBpc+CSYNCAADwAPYIOCQcGEoAACAgAGLv///p5RTP4f/vYIu5/hW/7fHq1/tLt/iSLz791/fs9HMCOC+OvIlvASv///xNVduqfhVsOzBFpjoAHFO7a5G7j7OBALeK94EB8YIBrPCBAw==';
    });
  }

  function alignShadow() {
    if (shadow.readyState >= 2 && !shadow.seeking &&
        Math.abs(orb.currentTime - shadow.currentTime) > 1 / 24) {
      shadow.currentTime = orb.currentTime;
    }
    frame = requestAnimationFrame(alignShadow);
  }

  function stop() {
    playback++;
    shouldPlay = false;
    cancelAnimationFrame(frame);
    orb.pause();
    shadow.pause();
    motion.hidden = true;
    still.hidden = false;
  }

  async function sync() {
    const visible = supportsAlpha && !reduced.matches && !home.hidden && !document.hidden;
    if (!visible) {
      if (shouldPlay) stop();
      return;
    }
    if (shouldPlay) return;

    shouldPlay = true;
    const run = ++playback;
    if (!orb.src) {
      shadow.src = 'photos/orb-cover-v060-shadow-alpha-web.webm';
      orb.src = 'photos/orb-cover-v060-orb-alpha-web.webm';
    }
    try {
      await Promise.all([orb.play(), shadow.play()]);
      if (run !== playback) return;
      shadow.currentTime = orb.currentTime;
      motion.hidden = false;
      still.hidden = true;
      alignShadow();
    } catch {
      if (run === playback) stop();
    }
  }

  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new MutationObserver(sync).observe(home, {attributes: true, attributeFilter: ['hidden']});
  home.addEventListener('pointerdown', sync);
  // Safari i drugi preglednici bez WebM alfe: ista kugla kao animirani WebP (s alfom), da se kotrlja sama.
  function animatedFallback() {
    if (reduced.matches || motion.querySelector('.lk-orb-anim')) return;
    const img = new Image();
    img.className = 'lk-orb-anim';
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    img.src = 'photos/orb-anim-v060.webp?v=24';
    motion.append(img);
    for (const v of motion.querySelectorAll('video')) v.hidden = true;
    motion.hidden = false;
    still.hidden = true;
  }
  detectAlpha().then(supported => {
    supportsAlpha = supported && !/[?&]orbanim=1/.test(location.search);
    if (supportsAlpha) sync(); else animatedFallback();
  });
})();
