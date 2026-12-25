/* Uvodna kartica (prvi posjet). Boris stoji na njoj i odande krene po stolu. ?intro=1 je uvijek prikaže, ?intro=0 nikad. */
(function(){
 var K='lk-intro-seen-v2',q=location.search,seen=false;try{q+=' '+performance.getEntriesByType('navigation')[0].name;}catch(e){}
 try{seen=localStorage.getItem(K)==='1';}catch(e){}
 var force=/[?&]intro=[1abc]/.test(q);
 if(/[?&]intro=0/.test(q)||(seen&&!force)||location.hash.length>2)return;
 var root=document.getElementById('lk-balanced-table'),moth=root&&root.querySelector('.lk-moth'),html=document.documentElement;if(!moth)return;
 window.__lkIntroOpen=true;html.classList.add('lki-hold');
 var st=document.createElement('style');st.textContent=`
 #lki{position:fixed;inset:0;z-index:60;pointer-events:none;opacity:0;transition:opacity .45s ease;font:400 15px/1.3 'Instrument Sans',Arial,sans-serif;color:#151515;letter-spacing:-.015em}
 #lki.on{opacity:1}#lki *{box-sizing:border-box}
 #lki button{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:left}
 #lki.on button{pointer-events:auto}
 #lki .card{left:50%;transform:translateX(-50%);bottom:calc(58px + env(safe-area-inset-bottom));width:min(540px,calc(100vw - 24px))}
 @media(min-width:900px){#lki .card{left:clamp(32px,8.6vw,170px);transform:none}}
 #lki .card .top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 20px 19px}#lki .card .top p{margin:0;font-size:15px;line-height:1.4;color:#5c5c5c}#lki .card .top b{font-size:24px;line-height:1.1;letter-spacing:-.035em;color:#151515;margin-bottom:7px}#lki .card .top .ok{margin:-8px -8px 0 0;padding:8px}
 #lki .card .row{display:grid;grid-template-columns:repeat(3,1fr);margin:0 20px;border-top:1px solid rgba(21,21,21,.14)}
 #lki .card .row>*{padding:16px 0 20px}
 #lki .card .row svg{width:26px;height:26px;display:block;margin:0 0 12px -3px;stroke:#151515;fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
 #lki .card .row .g{font-size:14px}
 @media(prefers-reduced-motion:reduce){#lki,#lki *{transition:none}}
 #lki .card{background:rgba(246,246,244,.92);-webkit-backdrop-filter:blur(18px) saturate(1.1);backdrop-filter:blur(18px) saturate(1.1);border-radius:2px;box-shadow:0 18px 50px -18px rgba(20,24,28,.45),0 0 0 1px rgba(21,21,21,.06);position:absolute}
 #lki b{font-weight:400;display:block;font-size:17px;line-height:1.3;letter-spacing:-.02em}#lki .g{color:#5c5c5c;display:block;line-height:1.4;margin-top:3px}
 #lki .card .top{min-height:124px}#lki .card .top p{max-width:min(190px,48%)}
 @media(min-width:701px){#lki .card .top{min-height:136px}#lki .card .top p{max-width:260px}}
 #lki .moth{position:absolute;transition:none;filter:drop-shadow(.6px 1px .6px #0008) drop-shadow(2px 3px 1.6px #0004)}
 #lki .moth *{position:absolute;inset:0;width:100%;height:100%}#lki .moth img{object-fit:contain}#lki .moth .lk-body{z-index:2}
 .lki-hold #lk-balanced-table .lk-moth{visibility:hidden}`;document.head.appendChild(st);
 var o=document.createElement('div');o.id='lki';o.setAttribute('role','dialog');o.setAttribute('aria-label','How this table works');
 o.innerHTML='<div class="card"><div class="top"><p><b>Boris, a moth</b><span>He lives here and shows you around.</span></p><button class="ok" type="button">Close</button></div><div class="row"><div><svg viewBox="0 0 30 30"><path d="M4 15h22M8 11l-4 4 4 4M22 11l4 4-4 4"/></svg><b>Drag</b><span class="g">to see the rest</span></div><div><svg viewBox="0 0 30 30"><path d="M12 14V7a2 2 0 014 0v7M16 12a2 2 0 014 0v3M20 14a2 2 0 014 0v4c0 5-3 8-8 8h-1c-3 0-5-2-7-5l-2-4a2 2 0 013-2l2 2"/></svg><b>Touch</b><span class="g">to open a work</span></div><div><svg viewBox="0 0 30 30"><circle cx="13" cy="13" r="7.5"/><path d="M18.5 18.5L26 26"/></svg><b>Look</b><span class="g">under the lens</span></div></div>';
 document.body.appendChild(o);
 var card=o.querySelector('.card'),twin=null,open=true,raf=0;
 // Boris je na kartici i na stolu na istoj točki ekrana, pa se pri zatvaranju ništa ne pomakne.
 function spot(){var r=card.getBoundingClientRect(),s=card.querySelector('.ok').getBoundingClientRect(),w=moth.offsetWidth;return {x:s.left-w*.62-(innerWidth>700?26:0),y:r.top+card.querySelector('.top').offsetHeight*.52};}
 function sync(){var p=spot();if(window.__lkMothPlace)window.__lkMothPlace(p.x,p.y);
  if(!twin){twin=document.createElement('div');twin.className='moth';twin.appendChild(moth.querySelector('.lk-rig').cloneNode(true));o.appendChild(twin);}
  var a=moth.querySelector('.lk-rig'),c=twin.firstChild,w=moth.offsetWidth,h=moth.offsetHeight;c.style.cssText=a.style.cssText;
  a.querySelectorAll('img').forEach(function(m,i){var n=c.children[i];if(n.getAttribute('src')!==m.getAttribute('src'))n.src=m.src;n.style.cssText=m.style.cssText;n.style.transformOrigin=getComputedStyle(m).transformOrigin;});
  twin.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(p.x-w/2)+'px;top:'+(p.y-h/2)+'px';}
 function loop(){if(!open)return;sync();raf=requestAnimationFrame(loop);}
 function close(){if(!open)return;sync();open=false;cancelAnimationFrame(raf);html.classList.remove('lki-hold');if(twin)twin.remove();window.__lkIntroOpen=false;o.classList.remove('on');
  try{localStorage.setItem(K,'1');}catch(e){}document.removeEventListener('pointerdown',away,true);removeEventListener('keydown',key);setTimeout(function(){o.remove();},500);}
 function key(e){if(e.key==='Escape')close();}
 function away(e){if(!o.contains(e.target)&&e.target.closest('#lk-balanced-table'))close();}
 o.querySelector('.ok').onclick=close;
 function start(){setTimeout(function(){document.addEventListener('pointerdown',away,true);addEventListener('keydown',key);loop();o.classList.add('on');},600);}
 if(document.readyState==='complete')start();else addEventListener('load',start);
})();
