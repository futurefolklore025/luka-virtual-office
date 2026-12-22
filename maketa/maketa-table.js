// Maketa na stolu: render iz Moment scene (kamera D07), okretanje povlacenjem.
let bypass=false,pdx=0,pdy=0;
const BASE=new URL('.',import.meta.url);
const MAX=16;
let framesP=null;
function frames(){
  if(framesP)return framesP;
  const all=[];for(let i=0;i<MAX;i++)all.push(new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=new URL('okret/f_'+String(i).padStart(2,'0')+'.webp',BASE).href;}));
  return framesP=Promise.all(all).then(a=>{const out=[];for(const x of a){if(!x)break;out.push(x);}return out;});
}
function open(link){
  if(document.getElementById('lk-stone-viewer'))return;
  const touch=matchMedia('(pointer:coarse)').matches;
  const wrap=document.createElement('div');wrap.id='lk-stone-viewer';wrap.className='mq mt';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label','FF LABS maketa');
  wrap.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><button type="button" class="sv-close">Close</button><div class="sv-hint">'+(touch?'Drag to turn':'Drag to turn')+'</div>';
  document.body.append(wrap);document.documentElement.style.overflow='hidden';
  const cv=wrap.querySelector('canvas'),ctx=cv.getContext('2d'),bgc=document.createElement('canvas'),bgx=bgc.getContext('2d'),lc=document.createElement('canvas'),lx2=lc.getContext('2d');
  let fr=[],pos=0,alive=true,drag=false,lx=0,vel=0,auto=true,raf=0,last=performance.now();
  const size=()=>{const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;draw();};
  const draw=()=>{
    if(!fr.length)return;const im=fr[((Math.round(pos)%fr.length)+fr.length)%fr.length];
    const W=cv.width,H=cv.height,s=Math.max(W/im.naturalWidth,H/im.naturalHeight);
    const w=im.naturalWidth*s,h=im.naturalHeight*s;
    if(w>W*1.03||h>H*1.03){const c=Math.min(W/im.naturalWidth,H/im.naturalHeight),cw=im.naturalWidth*c,ch=im.naturalHeight*c;bgc.width=28;bgc.height=Math.max(2,Math.round(28*H/W));bgx.imageSmoothingQuality='high';if(H>W){const k=bgc.width/W,oy=(H-ch)/2*k,bh=ch*k,iw=im.naturalWidth,ih=im.naturalHeight,st=Math.max(2,Math.round(ih*.03));bgx.drawImage(im,0,0,iw,st,0,0,bgc.width,oy+1);bgx.drawImage(im,0,ih-st,iw,st,0,oy+bh-1,bgc.width,bgc.height-oy-bh+1);bgx.drawImage(im,0,oy,bgc.width,bh);}else bgx.drawImage(im,(im.naturalWidth-W/s)/2,(im.naturalHeight-H/s)/2,W/s,H/s,0,0,bgc.width,bgc.height);ctx.imageSmoothingQuality='high';ctx.drawImage(bgc,0,0,W,H);lc.width=Math.round(cw);lc.height=Math.round(ch);lx2.globalCompositeOperation='source-over';lx2.drawImage(im,0,0,lc.width,lc.height);lx2.globalCompositeOperation='destination-in';const portrait=H>W,len=portrait?lc.height:lc.width,g=portrait?lx2.createLinearGradient(0,0,0,len):lx2.createLinearGradient(0,0,len,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.16,'#000');g.addColorStop(.84,'#000');g.addColorStop(1,'rgba(0,0,0,0)');lx2.fillStyle=g;lx2.fillRect(0,0,lc.width,lc.height);ctx.drawImage(lc,(W-cw)/2,(H-ch)/2,cw,ch);}else ctx.drawImage(im,(W-w)/2,(H-h)/2,w,h);
  };
  const tick=t=>{
    if(!alive)return;const dt=Math.min(.05,(t-last)/1000);last=t;
    if(!drag){if(auto)pos+=dt*.9;else{pos+=vel*dt*60;vel*=.93;if(Math.abs(vel)<.002)vel=0;}}
    draw();raf=requestAnimationFrame(tick);
  };
  const close=()=>{alive=false;cancelAnimationFrame(raf);removeEventListener('keydown',key);removeEventListener('resize',size);wrap.style.opacity='0';setTimeout(()=>{wrap.remove();document.documentElement.style.overflow='';},250);};
  const key=e=>{if(e.key==='Escape')close();};
  wrap.querySelector('.sv-close').addEventListener('click',close);addEventListener('keydown',key);addEventListener('resize',size);
  wrap.addEventListener('pointerdown',e=>{if(e.target.closest('.sv-close'))return;drag=true;auto=false;lx=e.clientX;vel=0;wrap.setPointerCapture(e.pointerId);});
  wrap.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx;lx=e.clientX;const k=fr.length/(innerWidth*.9);pos-=dx*k;vel=-dx*k/ (1000/60)*1;});
  wrap.addEventListener('pointerup',()=>{drag=false;});wrap.addEventListener('pointercancel',()=>{drag=false;});
  requestAnimationFrame(()=>wrap.style.opacity='1');
  frames().then(a=>{if(!alive)return;if(!a.length){close();bypass=true;link.click();bypass=false;return;}fr=a;size();raf=requestAnimationFrame(tick);});
}
document.addEventListener('pointerdown',e=>{pdx=e.clientX;pdy=e.clientY;},true);
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('.lk-maquette');
  if(bypass||!a||Math.hypot(e.clientX-pdx,e.clientY-pdy)>6)return;
  e.preventDefault();e.stopImmediatePropagation();open(a);
},true);
