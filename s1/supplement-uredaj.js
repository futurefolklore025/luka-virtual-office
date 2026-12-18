(() => {
 const device = document.querySelector('.lk-supplement-device');
 if (!device) return;

 const screen = device.querySelector('.lk-supplement-screen');
 const palette = screen.querySelector('.lk-supplement-palette');
 const video = screen.querySelector('video');
 const color = screen.querySelector('.lk-supplement-color');
 const colors = ['#D6FF3C', '#FCC3E1', '#EE2868', '#640046', '#B7DCFF', '#2A68FF'];
 let colorIndex = 0;

 device.querySelector('.lk-supplement-color-key').addEventListener('click', () => {
  video.pause();
  video.hidden = true;
  palette.hidden = true;
  color.style.backgroundColor = colors[colorIndex];
  color.hidden = false;
  colorIndex = (colorIndex + 1) % colors.length;
 });
 device.querySelector('.lk-supplement-mark-key').addEventListener('click', () => {
  color.hidden = true;
  palette.hidden = true;
  video.hidden = false;
  video.currentTime = 0;
  video.play().catch(() => {
   if (video.hidden) return;
   video.hidden = true;
   palette.hidden = false;
  });
 });
 screen.addEventListener('click', () => video.pause());
})();
