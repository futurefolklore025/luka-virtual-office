(()=>{
 const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function init(el){
  if(el.dataset.ready)return;el.dataset.ready='1';
  const frames=[...el.querySelectorAll('.exp-frame')];if(!frames.length)return;
  const wall=el.closest('.exp-wall'),cap=wall&&wall.querySelector('figcaption'),count=el.querySelector('.exp-count'),flash=el.querySelector('.exp-flash');
  let i=0,timer=null,visible=false;
  const show=(n,fx)=>{
   i=(n+frames.length)%frames.length;
   frames.forEach((f,k)=>f.classList.toggle('on',k===i));
   if(cap)cap.textContent=frames[i].dataset.caption||'';
   if(count)count.textContent=String(i+1).padStart(2,'0')+'/'+String(frames.length).padStart(2,'0');
   if(fx&&flash){flash.classList.remove('go');void flash.offsetWidth;flash.classList.add('go');}
  };
  const stop=()=>{if(timer){clearInterval(timer);timer=null;}};
  const play=()=>{stop();if(reduce||!visible)return;timer=setInterval(()=>{if(!document.body.contains(el)){stop();return;}show(i+1,true);},2600);};
  const next=()=>{show(i+1,true);play();};
  el.addEventListener('click',next);
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();next();}});
  show(0,false);
  if('IntersectionObserver' in window){new IntersectionObserver(es=>{visible=es[0].isIntersecting;visible?play():stop();},{threshold:.35}).observe(el);}
  else{visible=true;play();}
 }
 const scan=()=>document.querySelectorAll('.exp-camera:not([data-ready])').forEach(init);
 new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
 scan();
})();
