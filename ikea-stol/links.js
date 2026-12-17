function linkPortfolioPages() {
  for (const link of document.querySelectorAll('a[href^="#/"]')) {
    const route = link.getAttribute('href');
    if (route === '#/' || route === '#/work') link.href = '../index.html';
  }
}
linkPortfolioPages();
window.addEventListener('hashchange', linkPortfolioPages);

document.addEventListener('click', event => {
  const button = event.target.closest('.tonstad-frames button');
  if (!button) return;
  const film = button.closest('.tonstad-device').querySelector('video');
  film.currentTime = Number(button.dataset.seek);
  film.play().catch(() => {});
});
