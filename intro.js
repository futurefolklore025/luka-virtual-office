/* Uvodna kartica (prvi posjet), složena kao zaglavlje casea. Boris krene s nje na stol, a dodir bilo gdje je makne.
   ?intro=1 je uvijek prikaže, ?intro=0 nikad. */
(function(){
 var K='lk-intro-seen-v3',q=location.search,seen=false;try{q+=' '+performance.getEntriesByType('navigation')[0].name;}catch(e){}
 try{seen=localStorage.getItem(K)==='1';}catch(e){}
 if(/[?&]intro=0/.test(q)||(seen&&!/[?&]intro=[12abc]/.test(q))||location.hash.length>2)return;
 var root=document.getElementById('lk-balanced-table'),moth=root&&root.querySelector('.lk-moth'),html=document.documentElement;if(!moth)return;
 window.__lkIntroOpen=true;html.classList.add('lki-hold');
 var st=document.createElement('style');st.textContent=`
 #lki{position:fixed;inset:0;z-index:60;pointer-events:none;font:400 13px/1.4 'Instrument Sans',Arial,sans-serif;color:#151515}
 #lki *{box-sizing:border-box}
 #lki .card{position:absolute;left:12px;right:12px;bottom:calc(58px + env(safe-area-inset-bottom));padding:16px 18px 14px;opacity:0;transition:opacity .45s ease;cursor:pointer;
  border-radius:18px;background:linear-gradient(rgba(236,238,238,.5),rgba(243,244,244,.56));-webkit-backdrop-filter:blur(9px) saturate(.48);backdrop-filter:blur(9px) saturate(.48)}
 #lki.on .card{opacity:1;pointer-events:auto}
 #lki h2{margin:0;font-size:46px;font-weight:500;line-height:1.03;letter-spacing:-.05em}
 #lki .sub{margin:8px 0 16px;font-size:20px;line-height:1.25;letter-spacing:-.03em;max-width:270px}
 #lki dl{margin:0;padding:11px 0;border:solid rgba(21,21,21,.34);border-width:1px 0;display:grid;gap:7px}
 #lki dl div{display:grid;grid-template-columns:28px 56px 1fr;align-items:center}
 #lki dt{color:#4c4c4c}#lki dd{margin:0}
 #lki dl svg{width:18px;height:18px;display:block;margin-left:-1px;fill:none;stroke:#151515;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
 #lki.calm h2{font-size:34px;line-height:1.08}#lki.calm .sub{font-size:17px;margin:6px 0 14px}
 #lki .end{display:flex;justify-content:flex-end;padding-top:14px}
 #lki .end button{border:0;border-radius:999px;background:#111;color:#fff;font:500 14px/1.2 'Instrument Sans',Arial,sans-serif;padding:10px 16px;cursor:pointer}
 @media(min-width:701px){#lki .card{left:clamp(32px,8.6vw,170px);right:auto;width:min(620px,calc(100vw - 64px));padding:18px 22px 16px}
  #lki h2{font-size:64px}#lki.calm h2{font-size:44px}#lki.calm .card{width:min(660px,calc(100vw - 64px))}#lki.calm dl{grid-template-columns:1.25fr 1fr;justify-content:stretch;column-gap:20px}#lki.calm dl div{grid-template-columns:26px 48px 1fr}#lki .sub{max-width:none;margin:8px 0 20px}#lki dl{grid-template-columns:repeat(3,auto);justify-content:space-between}#lki dl div{grid-template-columns:26px auto auto;column-gap:0}#lki dt{margin-right:8px}}
 #lki .moth{position:absolute;filter:drop-shadow(.6px 1px .6px #0008) drop-shadow(2px 3px 1.6px #0004);opacity:0;transition:opacity .45s ease}#lki.on .moth{opacity:1}
 #lki .moth *{position:absolute;inset:0;width:100%;height:100%}#lki .moth img{object-fit:contain}#lki .moth .lk-body{z-index:2}
 .lki-hold #lk-balanced-table .lk-moth{visibility:hidden}
 @media(prefers-reduced-motion:reduce){#lki *{transition:none!important}}`;document.head.appendChild(st);
 var o=document.createElement('div');o.id='lki';o.setAttribute('role','dialog');o.setAttribute('aria-label','How this table works');
 var S=function(p){return '<svg viewBox="0 0 30 30" aria-hidden="true">'+p+'</svg>'};
 var calm=/[?&]intro=2/.test(q);if(calm)o.className='calm';
 o.innerHTML='<div class="card">'+(calm?'<h2>The table</h2><p class="sub">Luka’s portfolio, seen from above.</p>':'<h2>Boris</h2><p class="sub">A moth. He lives here and shows you around.</p>')+'<dl>'
  +'<div>'+S('<path d="M4 15h22M8 11l-4 4 4 4M22 11l4 4-4 4"/>')+'<dt>Drag</dt><dd>to see the rest of the table</dd></div>'
  +'<div>'+S('<path d="M12 14V7a2 2 0 014 0v7M16 12a2 2 0 014 0v3M20 14a2 2 0 014 0v4c0 5-3 8-8 8h-1c-3 0-5-2-7-5l-2-4a2 2 0 013-2l2 2"/>')+'<dt>Touch</dt><dd>to open a work</dd></div>'
  +'<div>'+S('<circle cx="13" cy="13" r="7.5"/><path d="M18.5 18.5L26 26"/>')+'<dt>Look</dt><dd>under the lens</dd></div>'
  +(calm?'<div>'+S('<path d="M15 8v15M15 11C11 6 5 7 4 9c0 6 4 9 11 9M15 11c4-5 10-4 11-2 0 6-4 9-11 9M13 5l2 3 2-3"/>')+'<dt>Boris</dt><dd>the moth, he lives here</dd></div>':'')
  +'</dl><div class="end"><button type="button">Close</button></div></div>';
 document.body.appendChild(o);
 var card=o.querySelector('.card'),twin=null,shown=false,gone=false,raf=0;
 function spot(){var r=card.getBoundingClientRect(),h=o.querySelector('h2').getBoundingClientRect(),w=moth.offsetWidth;
  return innerWidth>700?{x:r.right-w*1.15,y:h.top+h.height*.72}:{x:r.right-w*.95,y:h.top+h.height*.62};}
 // Dok je iznad kartice, vidi se njegov dvojnik na istoj točki ekrana. Čim siđe s nje, ostaje samo Boris na stolu.
 function mirror(){
  var a=moth.querySelector('.lk-rig'),w=moth.offsetWidth,h=moth.offsetHeight,m=moth.getBoundingClientRect();
  if(!twin){twin=document.createElement('div');twin.className='moth';twin.appendChild(a.cloneNode(true));o.appendChild(twin);twin.offsetWidth;}
  var c=twin.firstChild;c.style.cssText=a.style.cssText;
  a.querySelectorAll('img').forEach(function(s,i){var n=c.children[i];if(n.getAttribute('src')!==s.getAttribute('src'))n.src=s.src;n.style.cssText=s.style.cssText;n.style.transformOrigin=getComputedStyle(s).transformOrigin;});
  twin.style.width=w+'px';twin.style.height=h+'px';twin.style.left=(m.left+m.width/2-w/2)+'px';twin.style.top=(m.top+m.height/2-h/2)+'px';
  var r=card.getBoundingClientRect(),k=Math.max(w,h)*.62,cx=m.left+m.width/2,cy=m.top+m.height/2,on=!gone&&cx>r.left-k&&cx<r.right+k&&cy>r.top-k&&cy<r.bottom+k;
  twin.style.display=on?'':'none';html.classList.toggle('lki-hold',on);
 }
 function loop(){if(gone)return;mirror();raf=requestAnimationFrame(loop);}
 function close(){if(!shown||gone)return;gone=true;cancelAnimationFrame(raf);if(window.__lkCardGone)window.__lkCardGone();html.classList.remove('lki-hold');if(twin)twin.remove();o.classList.remove('on');
  try{localStorage.setItem(K,'1');}catch(e){}document.removeEventListener('pointerdown',away,true);removeEventListener('keydown',key);setTimeout(function(){o.remove();},500);}
 function key(e){if(e.key==='Escape')close();}
 function away(e){if(!o.contains(e.target))close();}
 card.addEventListener('click',close);
 function start(){setTimeout(function(){
  var p=spot();if(window.__lkMothPlace)window.__lkMothPlace(p.x,p.y);
  mirror();o.classList.add('on');shown=true;document.addEventListener('pointerdown',away,true);addEventListener('keydown',key);loop();
  // Kratko stoji uz svoje ime, a onda krene preko ruba kartice na stol.
  setTimeout(function(){window.__lkIntroOpen=false;if(!gone&&window.__lkMothLeave)window.__lkMothLeave(card.getBoundingClientRect());},900);
 },600);}
 if(document.readyState==='complete')start();else addEventListener('load',start);
})();
