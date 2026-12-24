/* Uvod, prijedlozi A/B/C. Radi samo uz ?intro=a, ?intro=b ili ?intro=c. */
(function(){
 var q=location.search;try{q+=' '+performance.getEntriesByType('navigation')[0].name;}catch(e){}
 var m=q.match(/[?&]intro=([abc])\b/);if(!m)return;var V=m[1];
 window.__lkIntroOpen=true;
 var st=document.createElement('style');st.textContent=`
 #lki{position:fixed;inset:0;z-index:60;pointer-events:none;opacity:0;transition:opacity .45s ease;font:400 15px/1.3 'Instrument Sans',Arial,sans-serif;color:#151515;letter-spacing:-.015em}
 #lki.on{opacity:1}#lki *{box-sizing:border-box}
 #lki button{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:left}
 #lki.on button{pointer-events:auto}
 #lki svg.ln{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
 #lki svg.ln line{stroke:#151515;stroke-width:1}#lki svg.ln circle{fill:#fff;stroke:#151515;stroke-width:1}
 #lki .tag,#lki .bub,#lki .card{position:absolute;background:rgba(248,249,249,.95);box-shadow:0 1px 0 rgba(21,21,21,.12),0 10px 28px rgba(0,0,0,.16);border-radius:4px}
 #lki .tag{padding:9px 12px 10px}#lki b{font-weight:500;display:block;font-size:17px;letter-spacing:-.025em}#lki .g{color:#5c5c5c;display:block}
 #lki .ic{width:22px;height:22px;display:block;margin:0 0 4px -2px;stroke:#151515;fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}@media(max-width:700px){#lki .dk{display:none}}
 #lki .bar{position:absolute;left:16px;right:16px;bottom:calc(14px + env(safe-area-inset-bottom));display:flex;justify-content:space-between}
 #lki .bar button{padding:10px 0}#lki u{text-underline-offset:4px;text-decoration-thickness:1px}
 #lki .bub{width:min(300px,calc(100vw - 32px));padding:14px 16px 6px}
 #lki .bub:before{content:'';position:absolute;top:-6px;left:var(--p,40px);width:12px;height:12px;margin-left:-6px;transform:rotate(45deg);background:rgb(248,249,249)}
 #lki .bub p{margin:0;font-size:20px;line-height:1.18;letter-spacing:-.03em;min-height:48px}
 #lki .bub div{display:flex;justify-content:space-between;align-items:center;margin-top:6px}#lki .bub div button{padding:10px 0}
 #lki .card{left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));width:min(460px,calc(100vw - 24px))}
 #lki .card .top{display:block;padding:16px 48px 15px 118px;min-height:96px}
 #lki .card img{position:absolute;left:14px;top:-26px;width:92px;transform:rotate(14deg);filter:drop-shadow(0 6px 6px rgba(0,0,0,.28))}
 #lki .card .top b{font-size:24px;line-height:1.1;letter-spacing:-.04em;margin-bottom:4px}
 #lki .card .row{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid rgba(21,21,21,.13)}
 #lki .card .row>*{padding:12px 6px 13px 14px}#lki .card .row>*+*{border-left:1px solid rgba(21,21,21,.13)}
 #lki .card .row svg{width:24px;height:24px;display:block;margin-bottom:8px;stroke:#151515;fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
 #lki .card .row .g{font-size:14px}#lki .card .cx{position:absolute;right:4px;top:4px;width:44px;height:44px;text-align:center;font-size:24px;line-height:44px}
 .lki-c #lk-balanced-table .lk-moth{opacity:0!important}#lk-balanced-table .lk-moth{transition:opacity .6s}
 @media(prefers-reduced-motion:reduce){#lki,#lki *{transition:none}}`;
 document.head.appendChild(st);
 var o=document.createElement('div');o.id='lki';o.setAttribute('role','dialog');o.setAttribute('aria-label','How this table works');
 var $=function(s){return document.querySelector('#lk-balanced-table '+s)},raf=0,open=true;
 function R(s){var e=$(s);if(!e)return null;var r=e.getBoundingClientRect();return r.width&&r.right>30&&r.left<innerWidth-30?r:null}
 function close(){if(!open)return;open=false;window.__lkIntroOpen=false;cancelAnimationFrame(raf);o.classList.remove('on');document.documentElement.classList.remove('lki-c');document.removeEventListener('pointerdown',away,true);removeEventListener('keydown',key);setTimeout(function(){o.remove()},500)}
 function key(e){if(e.key==='Escape')close()}
 function away(e){if(!o.contains(e.target)&&e.target.closest('#lk-balanced-table'))close()}
 function atlas(){close();if(window.lkShow)window.lkShow('atlas',true)}
 function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
 var draw=function(){};
 if(V==='a'){
  o.innerHTML='<svg class="ln"></svg><div class="tag" data-k="m" style="width:172px"><b>Boris</b><span class="g">A moth. He lives on this table and shows you around.</span></div><div class="tag" data-k="p"><svg class="ic" viewBox="0 0 30 30"><path d="M12 14V7a2 2 0 014 0v7M16 12a2 2 0 014 0v3M20 14a2 2 0 014 0v4c0 5-3 8-8 8h-1c-3 0-5-2-7-5l-2-4a2 2 0 013-2l2 2"/></svg><b>Touch</b><span class="g">Opens the work</span></div><div class="tag" data-k="d"><svg class="ic" viewBox="0 0 30 30"><path d="M4 15h22M8 11l-4 4 4 4M22 11l4 4-4 4"/></svg><b>Drag</b><span class="g dk">There is more</span></div><div class="tag" data-k="s"><b>Stone</b><span class="g">Turns in 3D</span></div><div class="bar"><button class="at"><u>Atlas, the full guide</u></button><button class="ok"><u>Close</u></button></div>';
  draw=function(){
   var W=innerWidth,H=innerHeight,sm=W<=700,L='',mo=R('.lk-moth'),ph=R('.lk-print-0'),sto=R('.lk-clay-stone');
   function put(k,x,y,ax,ay,side){var t=o.querySelector('[data-k='+k+']'),w=t.offsetWidth,h=t.offsetHeight;x=clamp(x,12,W-w-12);y=clamp(y,70,H-h-64);t.style.left=x+'px';t.style.top=y+'px';t.style.visibility='visible';
    if(ax!=null){var bx=clamp(ax,x+10,x+w-10),by=side==='l'?y+22:y;if(side==='l')bx=x;L+='<line x1="'+ax+'" y1="'+ay+'" x2="'+bx+'" y2="'+by+'"/><circle cx="'+ax+'" cy="'+ay+'" r="3.5"/>'}}
   o.querySelectorAll('.tag').forEach(function(t){t.style.visibility='hidden'});
   if(mo)put('m',sm?14:mo.left-150,mo.bottom+(sm?34:70),mo.left+mo.width*.34,mo.top+mo.height*.62);
   if(ph)put('p',sm?W-140:ph.right-70,ph.bottom+(sm?22:44),sm?ph.right-60:ph.right-50,ph.bottom-(sm?46:60));
   put('d',sm?W-80:W-150,sm?150:H*.5-180);
   if(sto&&!sm)put('s',sto.left+150,sto.bottom+70,sto.left+sto.width*.98,sto.top+sto.height*.8);
   o.querySelector('.ln').innerHTML=L;
  };
 }
 if(V==='b'){
  var S=['I’m Boris, a moth. I live on this table.','It is Luka’s portfolio, seen from above.','Touch anything. It opens the work behind it.','Drag sideways. The table goes on.'],n=0;
  o.innerHTML='<div class="bub"><p aria-live="polite"></p><div><span class="g"></span><button class="nx"><u>Next</u></button></div></div>';
  var pan=$('.lk-pan'),nudge=function(){var a=pan.scrollLeft,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1500);if(k<0)k=0;if(open||k===1)pan.scrollLeft=a+Math.sin(k*Math.PI)*70;if(k<1&&open)requestAnimationFrame(f)})(t0)};
  var step=function(){o.querySelector('p').textContent=S[n];o.querySelector('.g').textContent=(n+1)+' / '+S.length;o.querySelector('.nx').innerHTML='<u>'+(n===3?'Start':'Next')+'</u>';if(n===3&&!matchMedia('(prefers-reduced-motion:reduce)').matches)nudge()};
  step();o.querySelector('.nx').onclick=function(){if(++n>3){close();return}step()};
  draw=function(){var r=R('.lk-moth');if(!r)return;var b=o.querySelector('.bub'),w=b.offsetWidth,cx=r.left+r.width/2,x=clamp(cx-w*.45,16,innerWidth-w-16),y=clamp(r.bottom+12,70,innerHeight-b.offsetHeight-16);b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--p',clamp(cx-x,16,w-16)+'px');};
 }
 if(V==='c'){
  document.documentElement.classList.add('lki-c');
  o.innerHTML='<div class="card"><img src="photos/boris-s.webp" alt=""><div class="top"><b>Boris</b><span class="g">A moth. He lives on Luka’s table and knows every object on it.</span></div><button class="cx ok" aria-label="Close">×</button><div class="row"><div><svg viewBox="0 0 30 30"><path d="M4 15h22M8 11l-4 4 4 4M22 11l4 4-4 4"/></svg><b>Drag</b><span class="g">to see the rest</span></div><div><svg viewBox="0 0 30 30"><path d="M12 14V7a2 2 0 014 0v7M16 12a2 2 0 014 0v3M20 14a2 2 0 014 0v4c0 5-3 8-8 8h-1c-3 0-5-2-7-5l-2-4a2 2 0 013-2l2 2"/></svg><b>Touch</b><span class="g">to open a work</span></div><button class="at"><svg viewBox="0 0 30 30"><path d="M5 7l7-2 6 3 7-2v17l-7 2-6-3-7 2zM12 5v17M18 8v17"/></svg><b><u>Atlas</u></b><span class="g">the full guide</span></button></div></div>';
 }
 document.body.appendChild(o);
 var k=o.querySelector('.ok'),a=o.querySelector('.at');if(k)k.onclick=close;if(a)a.onclick=atlas;
 addEventListener('keydown',key);
 function start(){setTimeout(function(){if(!open)return;document.addEventListener('pointerdown',away,true);(function loop(){if(!open)return;draw();raf=requestAnimationFrame(loop)})();o.classList.add('on')},900)}
 if(document.readyState==='complete')start();else addEventListener('load',start);
})();
