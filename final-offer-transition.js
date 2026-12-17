(() => {
  const filmPage = 'ikea-stol/index.html#/work/final-offer';
  // Corners of the live screen in the final 960 × 600 frame from Blender.
  const screenCorners = [[.3374536,.0523569],[.7225149,.1437622],[.6873062,.4961779],[.3293567,.3827063]];

  function fittedRect(width, height, aspect) {
    const w = Math.min(width, height * aspect);
    const h = w / aspect;
    return { x: (width - w) / 2, y: (height - h) / 2, w, h };
  }

  // Maps the film's rectangular pixel coordinates to the four corners in the render.
  function screenTransform([a,b,c,d], width, height) {
    const dx = a[0] - b[0] + c[0] - d[0];
    const dy = a[1] - b[1] + c[1] - d[1];
    const cx = b[0] - c[0], cy = b[1] - c[1];
    const ex = d[0] - c[0], ey = d[1] - c[1];
    const det = cx * ey - ex * cy;
    const g = (dx * ey - ex * dy) / det;
    const h = (cx * dy - dx * cy) / det;
    return 'matrix3d(' + [
      (b[0] - a[0] + g * b[0]) / width, (b[1] - a[1] + g * b[1]) / width, 0, g / width,
      (d[0] - a[0] + h * d[0]) / height, (d[1] - a[1] + h * d[1]) / height, 0, h / height,
      0, 0, 1, 0,
      a[0], a[1], 0, 1
    ].join(',') + ')';
  }

  function showFinalOffer() {
    if (typeof HTMLDialogElement === 'undefined') {
      location.assign(filmPage);
      return;
    }
    if (document.querySelector('.lk-final-offer[open]')) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'lk-final-offer';
    dialog.dataset.phase = 'orbit';
    dialog.setAttribute('aria-label', 'Final Offer');
    dialog.innerHTML = `
      <video class="lk-orbit" muted playsinline aria-hidden="true" poster="photos/final-offer-orbit-start.jpg"></video>
      <img class="lk-orbit-poster" src="photos/final-offer-orbit-end.jpg" alt="" hidden>
      <video class="lk-film-full" muted playsinline preload="auto" aria-label="Final Offer" hidden></video>
      <p class="lk-film-error" hidden>Film se nije učitao. Dostupan je na stranici projekta.</p>
      <nav aria-label="Final Offer">
        <button type="button" autofocus>Natrag na stol</button>
        <a href="${filmPage}" hidden>Cijeli projekt</a>
      </nav>`;

    const orbit = dialog.querySelector('.lk-orbit');
    const poster = dialog.querySelector('.lk-orbit-poster');
    const film = dialog.querySelector('.lk-film-full');
    const caseLink = dialog.querySelector('a');
    const close = dialog.querySelector('button');
    const focusBack = document.activeElement;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const controller = new AbortController();
    const { signal } = controller;

    function layoutFilm() {
      const {x,y,w,h} = fittedRect(dialog.clientWidth, dialog.clientHeight, 16 / 9);
      Object.assign(film.style, {left:`${x}px`,top:`${y}px`,width:`${w}px`,height:`${h}px`});
      return {x,y,w,h};
    }

    function revealFilm() {
      if (signal.aborted || dialog.dataset.phase === 'film') return;
      dialog.dataset.phase = 'film';
      film.style.transform = '';
      film.controls = true;
      caseLink.hidden = false;
      poster.hidden = true;
      orbit.hidden = true;
    }

    function playFilm(continueFromOrbit) {
      if (signal.aborted || dialog.dataset.phase !== 'orbit') return;
      dialog.dataset.phase = 'handoff';
      const finish = () => {
        if (signal.aborted) return;
        const {x,y,w,h} = layoutFilm();
        film.hidden = false;
        if (continueFromOrbit && film.animate) {
          const orbitFrame = fittedRect(dialog.clientWidth, dialog.clientHeight, 960 / 600);
          const corners = screenCorners.map(([u,v]) => [orbitFrame.x + u * orbitFrame.w - x, orbitFrame.y + v * orbitFrame.h - y]);
          const animation = film.animate([
            {transform:screenTransform(corners,w,h)},
            {transform:'none'}
          ], {duration:660,easing:'cubic-bezier(.45,.06,.24,1)'});
          requestAnimationFrame(() => { poster.style.opacity = '0'; });
          animation.finished.then(revealFilm, revealFilm);
        } else {
          revealFilm();
        }
        film.play().catch(() => { if (!signal.aborted) film.controls = true; });
      };

      if (continueFromOrbit) {
        poster.hidden = false;
        orbit.hidden = true;
      }
      const seek = () => {
        if (!continueFromOrbit || !Number.isFinite(film.duration) || film.duration <= 3.5) {
          if (film.readyState >= 2) finish();
          else film.addEventListener('loadeddata', finish, {once:true,signal});
          return;
        }
        film.addEventListener('seeked', finish, {once:true,signal});
        film.currentTime = 3.5;
      };
      if (film.readyState > 0) seek();
      else film.addEventListener('loadedmetadata', seek, {once:true,signal});
    }

    close.addEventListener('click', () => dialog.close(), {signal});
    dialog.addEventListener('close', () => {
      controller.abort();
      orbit.pause();
      film.pause();
      dialog.remove();
      focusBack?.focus({preventScroll:true});
    }, {once:true});
    film.addEventListener('error', () => {
      if (signal.aborted) return;
      dialog.dataset.phase = 'error';
      film.hidden = true;
      caseLink.hidden = false;
      dialog.querySelector('.lk-film-error').hidden = false;
    }, {signal});
    window.addEventListener('resize', () => {
      if (!film.hidden) layoutFilm();
    }, {signal});

    document.body.append(dialog);
    dialog.showModal();
    film.src = 'ikea-stol/assets/final-offer-film.mp4';
    if (reducedMotion) {
      orbit.hidden = true;
      playFilm(false);
      return;
    }
    orbit.src = 'photos/final-offer-orbit.mp4';
    orbit.addEventListener('ended', () => playFilm(true), {once:true,signal});
    orbit.addEventListener('error', () => playFilm(false), {once:true,signal});
    orbit.play().catch(() => playFilm(false));
  }

  window.lkShowFinalOffer = showFinalOffer;

  if (['final-offer','final-offer-paus','final-offer-jedan-list','final-offer-glanc','final-offer-arhiv','final-offer-4','final-offer-6','final-offer-odabrani'].includes(new URLSearchParams(location.search).get('preview'))) {
    window.addEventListener('load', () => {
      document.querySelector(document.documentElement.dataset.finalOfferPaper==='stack'?'.lk-final-stack':'.lk-print-12')?.scrollIntoView({
        block:'nearest', inline:'center', behavior:'instant'
      });
    }, {once:true});
  }
})();
