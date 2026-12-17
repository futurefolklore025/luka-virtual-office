// Approved ONE.618 portfolio case, 11 December 2026.
{
 const one618={
  slug:'one618',name:'ONE.618',subtitle:'Form, light and sound',
  kind:'Film · Art direction · Sound direction',category:'Film & direction',
  client:'ONE.618',services:'Art direction · Film · Sound direction',studio:'Future Folklore',
  cover:'one618-gallery',images:['one618-gallery','one618-tripod'],
  alt:['ONE.618 omnidirectional speaker in a naturally lit interior','ONE.618 tripod structure seen from below in blue light'],
  intro:'A sculptural image world for an omnidirectional speaker, explored through CGI, material and light.',
  role:'At Future Folklore, I\u00a0focused on the film within our shared art direction. I\u00a0briefed the audio artist on a darker soundscape reflecting the speaker’s omnidirectional character.',
  status:'',decisions:[],
  heroVideo:{srcPath:'trial-media/one618/film-short.mp4',posterPath:'trial-media/one618/poster.webp',width:960,height:1200,label:'Film · Short version · 00:24',soundToggle:true},
  sections:[{id:'imagery',layout:'pair',images:[
   {key:'one618-gallery',alt:'ONE.618 speaker with concrete body and metal tripod in a sunlit interior'},
   {key:'one618-tripod',alt:'Low-angle view of ONE.618’s sculptural metal tripod against cool blue light'}
  ]}],
  credits:['Art direction — Future Folklore.','CGI & animation — Future Folklore.','Music — Xtematic.']
 };
 projects.splice(projects.findIndex(p=>p.slug==='ira-rumora'),0,one618);
 document.addEventListener('click',event=>{
  const button=event.target.closest('.film-sound-toggle');if(!button)return;
  const video=button.closest('figure')?.querySelector('video');if(!video)return;
  video.muted=!video.muted;video.volume=1;
  button.textContent=video.muted?'Sound on':'Sound off';
  button.setAttribute('aria-pressed',String(!video.muted));
  button.setAttribute('aria-label',video.muted?'Turn on ONE.618 sound':'Mute ONE.618 sound');
  if(video.paused)video.play().catch(()=>{});
 });
 document.addEventListener('volumechange',event=>{
  const video=event.target;if(!(video instanceof HTMLVideoElement))return;
  const button=video.closest('figure')?.querySelector('.film-sound-toggle');if(!button)return;
  const audible=!video.muted&&video.volume>0;
  button.textContent=audible?'Sound off':'Sound on';button.setAttribute('aria-pressed',String(audible));
  button.setAttribute('aria-label',audible?'Mute ONE.618 sound':'Turn on ONE.618 sound');
 },true);
}
