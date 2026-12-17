// Original implementation. No third-party motion code or libraries.
window.mountRise=function(root){
const scenes=[
 {name:'IKEA · TONSTAD',type:'Film · Concept, script & shooting plan',video:'ikea-tonstad.mp4',poster:'rise-tonstad-opening',position:'50% 65%',start:12.4,duration:2200},
 {name:'Ira Rumora',type:'Photography · Future Folklore',layout:'pair',images:['ira-1','ira-6'],alt:['Fashion portrait with a yellow hat and repeated facial features','Yellow-hat portrait transformed through motion blur'],duration:1700},
 {name:'KLISAB',type:'Photography · Future Folklore',layout:'pair',images:['klisab-selection-08','klisab-selection-20'],alt:['Finished campaign photograph in front of a reworked car image','Finished portrait against a fragmented patterned backdrop'],duration:1800},
 {name:'Vogue Adria · Summer of Music',type:'Summer editorial · Future Folklore',layout:'pair',images:['vogue-summer-paper-hq','vogue-summer-red-hq'],alt:['Perfume framed by warm yellow and peach paper','Amber perfume photograph reconstructed from fragments on a red surface'],duration:1800},
 {name:'Flabbergast · Culture',type:'Film · Concept & direction: Future Folklore · Specialist production',video:'rise-culture-opening-1080.mp4',poster:'thumb-culture-people',posterSrc:'culture-final-v6-poster.jpg',start:0,duration:1900},
 {name:'World App',type:'Selected still · Concept & direction: Future Folklore · Specialist CGI',layout:'pair',images:['rise-world-glass-1','rise-world-glass-2'],alt:['World App original still: layered curved ribbed glass','World App original still: overlapping refractive glass screens'],duration:1700},
 {name:'DIP N DRIP',type:'Visual direction · Future Folklore · CGI: studio artist',video:'rise-dip-motion.mp4',poster:'rise-dip-motion-poster',start:0,duration:2200}
];
const stage=root.querySelector('.stage'),timeline=root.querySelector('.timeline'),toggle=root.querySelector('#toggle'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
let running=true,raf=0,resizeTimer=0;
const events=new AbortController(),signal=events.signal,media=new Map();
let index=0,elapsed=0,mediaWait=0,last=0,paused=reduced.matches,visible=false,busy=false,transitionId=0;
function sceneImages(s){return s.images.map((key,j)=>`<img src="assets/${key}.webp?v=45" alt="${s.alt[j]}" decoding="async" loading="lazy">`).join('');}
const slides=scenes.map((s,i)=>{const el=document.createElement('div');el.className='shot'+(s.layout?' process-'+s.layout:'');el.setAttribute('aria-hidden',i?'true':'false');el.innerHTML=s.video?`<img class="reel-poster" src="assets/${s.posterSrc||s.poster+'.webp'}" alt="" aria-hidden="true" style="object-position:${s.position||'center'}"><video muted playsinline webkit-playsinline preload="none" poster="assets/${s.posterSrc||s.poster+'.webp'}" style="object-position:${s.position||'center'}" aria-label="${s.name}" data-src="assets/${s.video}"></video>`:sceneImages(s);stage.append(el);const b=document.createElement('button');b.setAttribute('aria-label','Show '+s.name+' · '+s.type.split(' · ')[0]+' · scene '+(i+1));b.onclick=()=>go(i);timeline.append(b);return el;});
const bars=[...timeline.children];
// Dot trial: one active point moves between small, quiet scene markers.
const marker=document.createElement('span');marker.className='timeline-marker timeline-dot';marker.setAttribute('aria-hidden','true');timeline.append(marker);
function moveMarker(animate=false){const b=bars[index],x=b.offsetLeft+b.offsetWidth/2-3;marker.style.transition=animate&&!reduced.matches?'transform 360ms cubic-bezier(.4,0,.2,1)':'none';marker.style.transform=`translate3d(${x}px,0,0)`;}
const markerResize=new ResizeObserver(()=>moveMarker());markerResize.observe(timeline);
// Keep a real image behind the decoder. Native video posters can disappear on
// seek/resume even when the browser has not presented a frame yet.
function clearFrame(v){const state=media.get(v);if(state?.frame!=null)v.cancelVideoFrameCallback?.(state.frame);if(state)state.frame=null;}
function showFrame(v,i){
 const state=media.get(v);if(!state||state.frame!=null||v.seeking)return;
 const presented=()=>{state.frame=null;if(running&&i===index&&!v.seeking&&v.readyState>=2)slides[i].classList.add('video-ready');};
 if(v.requestVideoFrameCallback)state.frame=v.requestVideoFrameCallback(presented);
 else if(v.readyState>=2)presented();
}
function shouldPlay(i){return running&&i===index&&!paused&&visible&&!document.hidden;}
function resumeVideo(v,i){
 if(v.seeking||v.readyState<2)return;
 showFrame(v,i);
 if(shouldPlay(i)&&v.paused)v.play().catch(()=>{slides[i].classList.remove('video-ready');});
}
function prepareVideo(i){
 const v=slides[i].querySelector('video');if(!v||media.has(v))return v;
 v.muted=true;v.defaultMuted=true;v.playsInline=true;
 const state={frame:null,time:0,idle:0,recovered:false};media.set(v,state);
 v.addEventListener('loadedmetadata',()=>{
  const start=Math.min(scenes[i].start||0,Math.max(0,v.duration-.1));
  if(Math.abs(v.currentTime-start)>.03)v.currentTime=start;
 },{signal});
 for(const name of ['loadeddata','canplay','seeked','playing'])v.addEventListener(name,()=>{if(i===index)resumeVideo(v,i);},{signal});
 v.addEventListener('error',()=>slides[i].classList.remove('video-ready'),{signal});
 v.addEventListener('emptied',()=>slides[i].classList.remove('video-ready'),{signal});
 v.src=v.dataset.src;v.load();return v;
}
function videoAt(i,play){
 const v=prepareVideo(i);if(!v)return;
 if(play&&shouldPlay(i))resumeVideo(v,i);else v.pause();
}
function resetVideo(i,time){
 const old=slides[i].querySelector('video');if(!old)return;
 clearFrame(old);old.pause();media.delete(old);slides[i].classList.remove('video-ready');
 const fresh=old.cloneNode(false);fresh.removeAttribute('src');old.replaceWith(fresh);
 old.removeAttribute('src');old.load();
 prepareVideo(i);
 if(time!=null)fresh.addEventListener('loadedmetadata',()=>{fresh.currentTime=Math.min(time,Math.max(0,fresh.duration-.1));},{once:true,signal});
 videoAt(i,shouldPlay(i));
}
// WebKit can retain an empty video surface after viewport/orientation changes.
// Recreate that surface locally; do not reload the page or reset the reel.
function refreshSurface(){
 if(!running)return;
 const v=slides[index].querySelector('video');if(v){resetVideo(index,v.readyState>=1?v.currentTime:undefined);last=performance.now();}
}
const onResize=()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(refreshSurface,180);};
window.addEventListener('resize',onResize,{signal});
window.addEventListener('pageshow',e=>{if(e.persisted)refreshSurface();},{signal});
function warmNext(){const next=(index+1)%scenes.length;if(scenes[next].video)videoAt(next,false);}
function labels(animate=false){root.querySelector('#project-name').textContent=scenes[index].name;root.querySelector('#project-type').textContent=scenes[index].type;bars.forEach((b,i)=>{b.className=i===index?'current':i<index?'past':'';b.setAttribute('aria-pressed',String(i===index));});moveMarker(animate);}
async function go(next){if(busy||next===index)return;busy=true;const token=++transitionId,old=index;index=(next+scenes.length)%scenes.length;elapsed=0;mediaWait=0;labels(true);const incoming=slides[index],outgoing=slides[old];incoming.className=incoming.className.replace(/ active| departing| arriving/g,'')+' arriving';incoming.setAttribute('aria-hidden','false');outgoing.classList.remove('active');outgoing.classList.add('departing');outgoing.setAttribute('aria-hidden','true');const incomingVideo=prepareVideo(index);incoming.classList.remove('video-ready');if(incomingVideo){clearFrame(incomingVideo);const state=media.get(incomingVideo);state.idle=0;state.recovered=false;if(incomingVideo.readyState>=1)incomingVideo.currentTime=scenes[index].start||0;}videoAt(index,true);
 if(!reduced.matches){const opts={duration:600,easing:'cubic-bezier(.76,0,.24,1)',fill:'both'};await Promise.all([incoming.animate([{transform:'translate3d(0,101%,0)'},{transform:'translate3d(0,0,0)'}],opts).finished,outgoing.animate([{transform:'translate3d(0,0,0) scale(1)'},{transform:'translate3d(0,-3%,0) scale(.97)'}],opts).finished]).catch(()=>{});}
 if(token!==transitionId)return;slides.forEach((el,i)=>{el.getAnimations().forEach(a=>a.cancel());el.classList.remove('arriving','departing','active');if(i===index)el.classList.add('active');else el.classList.remove('video-ready');});videoAt(old,false);busy=false;warmNext();last=performance.now();}
function setPaused(value){paused=value;stage.classList.toggle('is-paused',paused);toggle.textContent=paused?'Play':'Pause';toggle.setAttribute('aria-label',paused?'Play animation':'Pause animation');videoAt(index,!paused);last=performance.now();}
root.querySelector('#next').onclick=()=>go((index+1)%scenes.length);root.querySelector('#previous').onclick=()=>go((index-1+scenes.length)%scenes.length);toggle.onclick=()=>setPaused(!paused);stage.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft',' '].includes(e.key))e.preventDefault();if(e.key==='ArrowRight')go((index+1)%scenes.length);if(e.key==='ArrowLeft')go((index-1+scenes.length)%scenes.length);if(e.key===' ')setPaused(!paused);});
const visibilityObserver=new IntersectionObserver(entries=>{const wasVisible=visible;visible=entries[0].isIntersecting;if(visible&&!wasVisible)refreshSurface();else if(!visible){slides[index].classList.remove('video-ready');videoAt(index,false);}last=performance.now();},{threshold:.35});visibilityObserver.observe(stage);const onVisibility=()=>{if(document.hidden){slides[index].classList.remove('video-ready');videoAt(index,false);}else refreshSurface();last=performance.now();};const onReduced=()=>setPaused(true);document.addEventListener('visibilitychange',onVisibility);reduced.addEventListener('change',onReduced);
function tick(now){if(!running)return;const dt=Math.min(now-(last||now),80);last=now;const v=slides[index].querySelector('video');if(visible&&!paused&&!document.hidden&&!busy){const state=v&&media.get(v);if(state){state.idle=Math.abs(v.currentTime-state.time)<.001?state.idle+dt:0;state.time=v.currentTime;if(state.idle>900&&!v.ended&&!state.recovered){state.recovered=true;slides[index].classList.remove('video-ready');clearFrame(v);if(v.readyState>=2){v.currentTime=Math.min(v.currentTime+.001,Math.max(0,v.duration-.01));resumeVideo(v,index);}else resetVideo(index);}}const ready=!v||(v.readyState>=3&&!v.seeking);if(!ready)mediaWait+=dt;const boundedWait=mediaWait>=1200||v?.error||v?.ended;if(ready||boundedWait){elapsed+=dt;bars[index].style.setProperty('--progress',Math.min(1,elapsed/scenes[index].duration));if(elapsed>=scenes[index].duration)go((index+1)%scenes.length);}}raf=requestAnimationFrame(tick);}slides[0].classList.add('active');labels();setPaused(paused);raf=requestAnimationFrame(tick);

return ()=>{running=false;paused=true;visible=false;++transitionId;cancelAnimationFrame(raf);clearTimeout(resizeTimer);events.abort();visibilityObserver.disconnect();markerResize.disconnect();document.removeEventListener("visibilitychange",onVisibility);reduced.removeEventListener("change",onReduced);slides.forEach(el=>{el.getAnimations().forEach(a=>a.cancel());const v=el.querySelector("video");if(v){clearFrame(v);v.pause();v.removeAttribute("src");v.load();}});};
};
const standaloneRise=document.querySelector(".reel");if(standaloneRise)window.mountRise(standaloneRise);
