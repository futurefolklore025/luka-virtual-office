/* Ulaz u Borisov pogled. Prototip: radi samo uz ?pov=1. */
(function(){
 var q=location.search;try{q+=' '+performance.getEntriesByType('navigation')[0].name;}catch(e){}
 if(!/[?&]pov\b/.test(q))return;
 function init(){
  var moth=document.querySelector('.lk-moth');if(!moth)return;
  var st=document.createElement('style');st.textContent="#lk-see{position:fixed;left:0;top:0;z-index:11;border:0;border-radius:18px;padding:9px 14px;white-space:nowrap;cursor:pointer;color:#151515;font:400 14px/1.3 'Instrument Sans',Arial,sans-serif;background:rgba(240,242,242,.72);-webkit-backdrop-filter:blur(9px) saturate(.48);backdrop-filter:blur(9px) saturate(.48);opacity:0;transition:opacity .4s;pointer-events:none}#lk-see.on{opacity:1;pointer-events:auto}";document.head.appendChild(st);
  var b=document.createElement('button');b.id='lk-see';b.type='button';b.textContent='See what I see';document.body.appendChild(b);
  var src=new URL('pov/pov.js?v=1',document.baseURI).href,mod=null,load=function(){return mod||(mod=import(src));},going=false;
  function go(){if(going)return;going=true;b.textContent='One moment';load().then(function(m){return m.open();}).catch(function(e){console.error(e);}).then(function(){b.textContent='See what I see';going=false;});}
  b.addEventListener('click',go);b.addEventListener('pointerenter',load);
  var hold=0;moth.addEventListener('pointerdown',function(){hold=setTimeout(go,550);});['pointerup','pointercancel','pointerleave'].forEach(function(n){moth.addEventListener(n,function(){clearTimeout(hold);});});
  (function f(){requestAnimationFrame(f);var r=moth.getBoundingClientRect(),w=b.offsetWidth,cx=r.left+r.width/2,seen=cx>20&&cx<innerWidth-20&&!document.getElementById('lk-pov')&&!document.getElementById('lk-ikea-layer');
   b.classList.toggle('on',seen);b.style.transform='translate('+Math.max(12,Math.min(innerWidth-w-12,cx-w/2)).toFixed(1)+'px,'+(r.bottom+8).toFixed(1)+'px)';})();
 }
 if(document.readyState==='complete')init();else addEventListener('load',init);
})();
