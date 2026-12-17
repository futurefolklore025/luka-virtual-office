(() => {
  const preview = new URLSearchParams(location.search).get('preview');
  const contentTest = preview === 'monitor-klisab-ira';
  const seatedView = preview === 'monitor-sa-stolice';
  if (!seatedView && !contentTest && preview !== 'monitor') return;

  const scene = document.querySelector('.lk-scene');
  const pan = document.querySelector('.lk-pan');
  const works = contentTest ? [
    { title: 'KLISAB · film', src: 'photos/klisab-film.mp4', video: true, autoplay: true },
    { title: 'Ira Rumora · postprodukcijska studija', src: 'photos/iraExperiment-original.jpg' }
  ] : [
    { title: 'Final Offer', src: 'photos/final-offer-2.webp' },
    { title: 'Klisab', src: 'photos/klisab-final-20.webp' },
    { title: 'A Poem Unfair', src: 'photos/ira-original.jpg' },
    { title: 'Supplement', src: 'photos/supplement-stop-motion.mp4', video: true, poster: 'photos/supplement-stop-motion-poster.webp' }
  ];
  let selected = 0;
  const monitor = document.createElement('section');
  monitor.className = 'lk-table-monitor';
  monitor.setAttribute('aria-label', 'Apple Studio Display M7649 na stolu');
  monitor.innerHTML = `
    <img class="lk-monitor-render" src="photos/studio-m7649-top-shadow.webp" alt="">
    <img class="lk-monitor-render top-housing" src="photos/studio-m7649-top.webp" alt="">
    <button class="lk-monitor-screen" type="button" aria-label="Otvori Apple Studio Display"></button>`;
  scene.append(monitor);

  const screen = monitor.querySelector('.lk-monitor-screen');
  if (seatedView) {
    const cases = {
      klisab: { title: 'KLISAB — PATCHPATCH2', src: 'klisab-monitor.html' },
      ira: { title: 'Ira Rumora — Survival Tactics', src: 'ira-stol/index.html?display=studio' }
    };
    let activeCase = 'ira';
    const viewer = document.createElement('dialog');
    viewer.className = 'lk-monitor-room';
    viewer.setAttribute('aria-label', 'Pogled sa stolice na Studio Display');
    viewer.innerHTML = `
      <div class="lk-monitor-room-controls">
        <form method="dialog"><button>Natrag na stol</button></form>
        <div role="group" aria-label="Rad na monitoru">
          <button type="button" data-case="klisab">Klisab</button>
          <button type="button" data-case="ira">Ira</button>
        </div>
      </div>
      <div class="lk-monitor-room-stage">
        <img src="photos/studio-m7649-portfolio-final.png" alt="Apple Studio Display izbliza, pogled preko stakla" loading="lazy">
        <video class="lk-monitor-room-motion" muted playsinline preload="none" poster="photos/studio-m7649-portfolio-top.jpg" aria-hidden="true" hidden></video>
        <div class="lk-monitor-room-screen-layer">
          <button type="button" class="lk-monitor-open-case" aria-label="Otvori film i fotografije kampanje Klisab" hidden>
            <img src="photos/klisab-final-20.webp" alt="">
          </button>
          <iframe title="Rad na monitoru" hidden></iframe>
        </div>
      </div>`;
    document.body.append(viewer);

    const stage = viewer.querySelector('.lk-monitor-room-stage');
    const motion = stage.querySelector('video');
    const projectScreen = stage.querySelector('iframe');
    const openCase = stage.querySelector('.lk-monitor-open-case');
    const choices = viewer.querySelectorAll('button[data-case]');
    const showCase = (key, showKlisabCase = false) => {
      const { title, src } = cases[key];
      activeCase = key;
      const showCover = key === 'klisab' && !showKlisabCase;
      openCase.hidden = !showCover;
      projectScreen.hidden = showCover;
      projectScreen.title = title;
      if (showCover) projectScreen.removeAttribute('src');
      else if (projectScreen.getAttribute('src') !== src) projectScreen.src = src;
      for (const choice of choices) choice.setAttribute('aria-pressed', String(choice.dataset.case === key));
    };
    const fitRoom = () => {
      if (!viewer.open) return;
      stage.style.setProperty('--room-scale', Math.min(viewer.clientWidth / 720, viewer.clientHeight / 744));
    };
    new ResizeObserver(fitRoom).observe(viewer);
    for (const choice of choices) choice.addEventListener('click', () => showCase(choice.dataset.case));
    openCase.addEventListener('click', () => showCase('klisab', true));
    const showRoom = () => {
      if (!viewer.open || motion.hidden) return;
      viewer.classList.remove('is-moving');
      motion.hidden = true;
      showCase(activeCase);
    };
    motion.addEventListener('ended', showRoom);
    motion.addEventListener('error', showRoom);
    screen.addEventListener('click', () => {
      if (viewer.open) return;
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reducedMotion) viewer.classList.add('is-moving');
      viewer.showModal();
      fitRoom();
      showCase(activeCase);
      if (reducedMotion) {
        return;
      }

      motion.muted = true;
      motion.hidden = false;
      if (!motion.hasAttribute('src')) motion.src = 'photos/studio-m7649-portfolio-jedan-pokret.mp4';
      else if (motion.readyState) motion.currentTime = 0;
      motion.play().catch(showRoom);
    });
    viewer.addEventListener('close', () => {
      motion.pause();
      motion.hidden = true;
      viewer.classList.remove('is-moving');
      projectScreen.removeAttribute('src');
    });
    return;
  }

  const viewer = document.createElement('dialog');
  viewer.className = 'lk-monitor-viewer';
  viewer.setAttribute('aria-labelledby', 'lk-monitor-title');
  viewer.innerHTML = `
    <header>
      <span id="lk-monitor-title"></span>
      <div class="lk-monitor-viewer-controls">
        <button type="button" aria-label="Prethodni rad">‹</button>
        <button type="button" aria-label="Sljedeći rad">›</button>
        <form method="dialog"><button>Zatvori</button></form>
      </div>
    </header>
    <div class="lk-monitor-front">
      <img class="lk-monitor-render" src="photos/studio-m7649-front-shadow.webp" alt="">
      <div class="lk-monitor-media"></div>
      <img class="lk-monitor-render front-housing" src="photos/studio-m7649-front.webp" alt="">
    </div>`;
  document.body.append(viewer);

  const viewerMedia = viewer.querySelector('.lk-monitor-media');
  const [previous, next] = viewer.querySelectorAll('button[type="button"]');

  function showWork() {
    const work = works[selected];
    viewerMedia.querySelector('video')?.pause();
    const media = document.createElement(work.video ? 'video' : 'img');
    media.src = work.src;
    if (work.video) {
      media.playsInline = true;
      media.controls = true;
      if (work.poster) media.poster = work.poster;
      if (work.autoplay) {
        media.muted = true;
        media.autoplay = true;
      }
    } else {
      media.alt = work.title;
    }
    viewer.querySelector('#lk-monitor-title').textContent = work.title;
    viewerMedia.replaceChildren(media);
  }

  previous.addEventListener('click', () => {
    selected = (selected + works.length - 1) % works.length;
    showWork();
  });
  next.addEventListener('click', () => {
    selected = (selected + 1) % works.length;
    showWork();
  });
  screen.addEventListener('click', () => {
    showWork();
    viewer.showModal();
  });
  viewer.addEventListener('close', () => {
    viewerMedia.querySelector('video')?.pause();
    viewerMedia.replaceChildren();
  });

  if (preview === 'monitor' || contentTest) {
    const object = monitor.getBoundingClientRect();
    const viewport = pan.getBoundingClientRect();
    pan.scrollLeft += object.left + object.width / 2 - viewport.left - viewport.width / 2;
  }
})();
