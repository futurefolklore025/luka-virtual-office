// Studio: Boris leti od stanice do stanice (film), a na stanici posjetitelj gleda i dira (panorama 360°). Autić: drži za vožnju.
(()=>{'use strict';
const $=i=>document.getElementById(i),R=Math.PI/180,PO=[[[-1.023, -0.062, 0.82], -150.93, -4.48], [[-1.951, -0.33, 1.12], -75.51, -30.42], [[-2.599, -0.62, 1.32], 77.87, -10.7], [[-4.116, -1.048, 1.381], 95.73, -11.65], [[-4.586, 3.011, 1.248], 102.9, -9.16], [[-1.746, 3.45, 1.2], 86.89, -4.68], [[0.005, 4.751, 1.001], 75.51, -6.17], [[3.297, 1.412, 1.279], 67.92, -5.26], [[2.077, -0.96, 0.471], -16.91, -27.65], [[0.781, 0.05, 1.139], 173.9, -18.87], [[-0.966, -0.046, 0.812], 156.89, 4.61]];
const ST=[['The table',[-1.22,.23,1.0]],['Light table',[-1.95,-.87,.72]],['Screens',[-2.6,.6,1.12]],['Window',[-4.22,.15,1.1]],['Test stand',[-5.12,4.3,1.12]],['Shelves',[-1.75,4.35,1.2]],['Final Offer',[.14,5.7,.92]],['Moodboard',[4.0,2.85,1.15]],['Reading corner',[2.2,-.8,.45]],['Above the table',[.35,0,1.0]]];
const W={klisab:'Klisab',ikea:'IKEA','a-poem-unfair':'A Poem Unfair','world-world-app':'World','vogue-adria':'Vogue Adria','dubrovnik-summer-festival':'Dubrovnik Summer Festival','supplement-works':'Supplement Works',mammii:'Mammii',skyn:'SKYN','ira-rumora':'Ira Rumora','final-offer':'Final Offer','flabbergast-culture':'Flabbergast','pet-pak':'Pet Pak'};
const STOL=[['klisab',-1.1,-.07],['ikea',-.84,-.06],['a-poem-unfair',-.83,.28],['world-world-app',-.65,-.22,.79],['vogue-adria',-.24,-.15],['dubrovnik-summer-festival',.08,-.2],['supplement-works',.2,.14,.78],['mammii',.4,-.15,.76],['skyn',.54,.21],['ira-rumora',.67,-.16],['final-offer',.9,-.03],['flabbergast-culture',1.09,.14],['pet-pak',1.07,-.19]].map(a=>[a[0],[a[1],a[2],a[3]||.745]]);
const RAD={0:STOL.filter(a=>a[1][0]<0&&a[0]!=='klisab').concat([['klisab',[-1.12,-.12,.745]]]),9:STOL,4:[['klisab',[-5.31,4.24,1.27]]],6:[['final-offer',[.15,5.69,.9]]],7:[['klisab',[3.62,2.78,1.51]],['skyn',[3.89,2.74,1.4]],['final-offer',[3.88,2.75,1.14]],['dubrovnik-summer-festival',[3.61,2.78,.87]],['ira-rumora',[4.69,2.95,1.53]],['a-poem-unfair',[4.45,2.83,1.44]]]};
const SV={0:['Lamp',[-1.22,.23,1.0]],5:['Shelf lights',[-1.15,4.4,1.52]],8:['Reading lamp',[2.42,-.62,.62]]},SI={0:'p0_tama',5:'p5_tama',8:'p8_tama'};
const NS=10,mal=(a,b,c)=>Math.max(b,Math.min(c,a)),uz=a=>((a+180)%360+360)%360-180,gl=x=>x*x*(3-2*x);
let st=0,yaw=PO[0][1],nag=PO[0][2],vy=0,vn=0,nac='start',ugas=0,ugT=0,mj=devicePixelRatio>1.6?1.6:devicePixelRatio,dir=0;
// ---------- WebGL panorama
const c=$('c'),g=c.getContext('webgl',{antialias:false,alpha:false})||null;if(!g){$('karta').innerHTML='<h1>The studio</h1><p>This browser can’t show it.</p>';return}
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},P=g.createProgram();
g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 q;void main(){q=a;gl_Position=vec4(a,0.,1.);}'));
g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 q;uniform vec2 f;uniform vec4 k;uniform sampler2D A,B;uniform float m;
void main(){vec3 d=normalize(vec3(1.,-q.x*f.x,q.y*f.y));d=vec3(d.x*k.x-d.z*k.y,d.y,d.x*k.y+d.z*k.x);d=vec3(d.x*k.z-d.y*k.w,d.x*k.w+d.y*k.z,d.z);
float u=.5-atan(d.y,d.x)*.15915494,v=.5-asin(clamp(d.z,-1.,1.))*.31830989;gl_FragColor=vec4(mix(texture2D(A,vec2(u,v)).rgb,texture2D(B,vec2(u,v)).rgb,m),1.);}`));
g.bindAttribLocation(P,0,'a');g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(P,n),uf=U('f'),uk=U('k'),um=U('m');g.uniform1i(U('A'),0);g.uniform1i(U('B'),1);const MAX=Math.min(g.getParameter(g.MAX_TEXTURE_SIZE),matchMedia('(max-width:700px)').matches?4096:8192);
const tex={},cek={};
const slika=n=>cek[n]||(cek[n]=new Promise((ok,ne)=>{const i=new Image;i.onload=()=>{let s=i;if(i.width>MAX){s=document.createElement('canvas');s.width=MAX;s.height=MAX/2;s.getContext('2d').drawImage(i,0,0,MAX,MAX/2)}
 const t=g.createTexture();g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,s);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);tex[n]=t;ok()};i.onerror=()=>{delete cek[n];ne(n)};i.src='m/'+n+'.webp?v=3'}));
const oslobodi=()=>{const z=new Set([st,(st+1)%NS,(st+NS-1)%NS].flatMap(i=>['p'+i,SI[i]]));for(const n in tex)if(!z.has(n)){g.deleteTexture(tex[n]);delete tex[n];delete cek[n]}};
// vidno polje kao u filmu: 22 mm, 16:9, "cover"
const fov=()=>{const a=innerWidth/innerHeight,h=18/22,v=h*9/16;return a>16/9?[h,h/a]:[v*a,v]};
const vel=()=>{c.width=Math.round(innerWidth*mj);c.height=Math.round(innerHeight*mj);g.viewport(0,0,c.width,c.height)};addEventListener('resize',vel);vel();
// ---------- filmovi
const blob={},film=n=>blob[n]||(blob[n]=fetch('m/'+n+'.mp4?v=3').then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(e=>{delete blob[n];throw e})),V=[$('v0'),$('v1')];let vi=0;
const cekaj=(v,d)=>new Promise(ok=>{if(d())return ok();const f=()=>{if(d()){for(const e of['loadeddata','canplay','seeked','timeupdate'])v.removeEventListener(e,f);ok()}};for(const e of['loadeddata','canplay','seeked','timeupdate'])v.addEventListener(e,f)});
async function spremi(n,t=0){const v=V[vi^=1];v.src=await film(n);v.load();await cekaj(v,()=>v.readyState>=2);if(t){v.currentTime=t;await cekaj(v,()=>!v.seeking)}return v}
const prvi=v=>new Promise(ok=>v.requestVideoFrameCallback?v.requestVideoFrameCallback(ok):v.addEventListener('timeupdate',ok,{once:true}));
// ---------- točke
let T=[];const kut=(p,q)=>{const x=q[0]-p[0],y=q[1]-p[1],z=q[2]-p[2];return[Math.atan2(y,x)/R,Math.atan2(z,Math.hypot(x,y))/R,Math.hypot(x,y,z)]};
function tocke(){const el=$('tocke');el.textContent='';T=[];const p=PO[st][0],dod=(k,ime,q,f,pr)=>{const b=document.createElement('button');b.className='t '+k;b.append(document.createElement('i'));const s=document.createElement('span');s.textContent=ime;b.append(s);b.setAttribute('aria-label',ime);b.onclick=e=>{if(!pomak&&nac==='stoji')f(b)};el.append(b);const[a,n,d]=kut(p,q);T.push({b,a,n,d,k,pr})};
 ST.forEach((s,i)=>{if(i===st)return;const sus=i===(st+1)%NS||i===(st+NS-1)%NS;dod('put',s[0],s[1],()=>leti(i),sus?2:0)});
 for(const[w,q]of RAD[st]||[])dod('rad',W[w],q,()=>otvori(w),1);
 if(SV[st])dod('svj',SV[st][0],SV[st][1],b=>{ugT=ugT?0:1;b.classList.toggle('off',!!ugT);hint('')},3);
 if(st===8)dod('auto','Sit behind the car',[2.55,-1.3,.1],()=>vozi(88.5),3)}
function crtajTocke(){const[fx,fy]=fov(),w=innerWidth/2,h=innerHeight/2,cy=Math.cos(yaw*R),sy=Math.sin(yaw*R),cn=Math.cos(nag*R),sn=Math.sin(nag*R),naj={};
 for(const o of T){const ca=Math.cos(o.n*R),x0=ca*Math.cos(o.a*R),y0=ca*Math.sin(o.a*R),z0=Math.sin(o.n*R),x1=x0*cy+y0*sy,y=-x0*sy+y0*cy,x=x1*cn+z0*sn,z=-x1*sn+z0*cn;o.v=x>.15;if(o.v){o.x=w-y/x/fx*w;o.y=h-z/x/fy*h;o.v=o.x>-30&&o.x<2*w+30&&o.y>40&&o.y<2*h-20}
  o.b.style.display=o.v?'':'none';if(!o.v)continue;o.b.style.transform=`translate(${o.x}px,${o.y}px) scale(${o.k==='put'?mal(1.5-o.d*.12,.55,1.1):1})`;o.r=Math.hypot(o.x-w,o.y-h);const gr=o.k==='rad'?'rad':'put';if(!naj[gr]||o.r<naj[gr].r)naj[gr]=o}
 // jedno ime po vrsti blizu sredine, susjedne stanice i svjetla uvijek ako ima mjesta
 const im=[];for(const o of T.filter(o=>o.v&&(o.pr>1||o===naj.put||(o===naj.rad&&o.r<Math.min(w,h)*.8))).sort((a,b)=>(b===naj.rad)-(a===naj.rad)||b.pr-a.pr||a.r-b.r)){if(im.every(q=>Math.abs(q.x-o.x)>120||Math.abs(q.y-o.y)>34))im.push(o)}
 for(const o of T)o.b.classList.toggle('ime',im.includes(o))}
// ---------- upute i gumbi
let hT;const hint=(t,ms)=>{clearTimeout(hT);const u=$('uputa');if(t)u.textContent=t;u.style.opacity=t?1:0;if(ms)hT=setTimeout(()=>u.style.opacity=0,ms)};
const gumbi=(...b)=>{$('dolje').classList.toggle('voz',nac==='vozi');$('dolje').replaceChildren(...b)},gumb=(t,f,id)=>{const b=document.createElement('button');b.textContent=t;b.className=id?'':'p';if(id)b.id=id;if(f)b.onclick=f;return b};
function stani(i){st=i;nac='stoji';ugas=ugT=0;$('gdje').textContent=ST[i][0];tocke();oslobodi();gumbi(gumb('‹ '+ST[(i+NS-1)%NS][0],()=>leti((i+NS-1)%NS)),gumb(ST[(i+1)%NS][0]+' ›',()=>leti((i+1)%NS)));for(const k of[(i+1)%NS,(i+NS-1)%NS])slika('p'+k).catch(()=>{});if(SI[i])slika(SI[i]).catch(()=>{});film('b'+i).catch(()=>{});film('r'+(i+NS-1)%NS).catch(()=>{});
 document.body.dataset.st=i;document.body.dataset.nac=nac}
// ---------- let
const okreni=(a,n,ms)=>new Promise(ok=>{const a0=yaw,n0=nag,da=uz(a-yaw),dn=n-nag,t0=performance.now();ms=ms||mal(Math.abs(da)*16,450,1900);const f=t=>{const k=gl(mal((t-t0)/ms,0,1));yaw=a0+da*k;nag=n0+dn*k;k<1?requestAnimationFrame(f):ok()};requestAnimationFrame(f)});
let av=null,stop=false,natrag=false;
async function leti(cilj){if(nac!=='stoji')return;const nap=(cilj-st+NS)%NS,una=(st-cilj+NS)%NS,s=nap<=una?1:-1;let koraka=Math.min(nap,una);const brz=koraka>1?2:1;nac='leti';document.body.dataset.nac=nac;ugT=0;natrag=false;$('tocke').textContent='';T=[];vy=vn=0;
 gumbi(gumb('Turn back',()=>{natrag=true}));hint('Hold to hover',2600);
 while(koraka>0){const seg=s>0?st:(st+NS-1)%NS,od=s>0?PO[seg]:PO[seg+1],kr=s>0?(st+1)%NS:(st+NS-1)%NS,kp=s>0?PO[seg+1]:PO[seg];$('gdje').textContent='To '+ST[cilj][0].toLowerCase();
  const pv=spremi((s>0?'b':'r')+seg);const pt=slika('p'+kr);await okreni(od[1],od[2]);let v;try{v=await pv;await pt}catch(e){hint('Connection dropped. Try again.',4000);stani(st);return}
  v.playbackRate=brz;try{await v.play()}catch(e){hint('Tap again to fly',3000);stani(st);return}await prvi(v);V.forEach(x=>x.classList.toggle('on',x===v));av=v;let br=brz,vr=false;
  await new Promise(ok=>{const f=async()=>{if(natrag&&!vr){vr=true;natrag=false;const t=v.duration-v.currentTime;v.pause();let w;try{w=await spremi((s>0?'r':'b')+seg,mal(t,0,v.duration-.05))}catch(e){return ok('kvar')}await w.play();await prvi(w);V.forEach(x=>x.classList.toggle('on',x===w));av=v=w;gumbi()}
   const zelim=stop?0:(v.duration-v.currentTime<.5&&koraka===1?.6*brz:brz);br+=(zelim-br)*.09;if(br<.1){if(!v.paused)v.pause()}else{if(v.paused&&!v.ended)v.play();v.playbackRate=mal(br,.1,4)}
   v.ended||v.currentTime>=v.duration-.02?ok():requestAnimationFrame(f)};f()});
  if(vr){yaw=od[1];nag=od[2];await kraj();stani(st);return}
  st=kr;yaw=kp[1];nag=kp[2];koraka--;ugas=0;if(koraka===0)await kraj();else{oslobodi();slika('p'+kr)}
 }stani(st);if(!vidio){vidio=1;hint('Look around. Touch a light, or pick the next one.',5200)}}
let vidio=0;const kraj=async()=>{await slika('p'+st).catch(()=>{});crtaj();const m=st===0;V.forEach(v=>{v.style.transition=m?'opacity .7s':'';v.classList.remove('on')});av=null;if(m)await new Promise(o=>setTimeout(o,720));V.forEach(v=>v.style.transition='')};
// ---------- vožnja
const MJ=[[0,2,'Under the table'],[13,24,'Along the orange cable'],[25,31,'The test stand'],[31,44,'Under the shelves'],[46,52,'Under Final Offer','final-offer'],[52,58,'Behind the drawers'],[58,66,'Klisab, larger than life','klisab'],[67,77,'Behind the moodboard'],[86,95,'The carpet'],[104,112,'Under the chair']];
let voz=null;async function vozi(t=0){nac='vozi';document.body.dataset.nac=nac;$('tocke').textContent='';T=[];gumbi();hint('Loading the car…');$('gdje').textContent='';let A,B;try{[A,B]=await Promise.all([film('a'),film('ar')])}catch(e){hint('Connection dropped. Try again.',4000);return stani(st)}
 if(nac!=='vozi')return;V[0].src=A;V[1].src=B;V.forEach(v=>v.load());await Promise.all(V.map(v=>cekaj(v,()=>v.readyState>=2)));const D=V[0].duration;V[0].currentTime=t;await cekaj(V[0],()=>!V[0].seeking);V[0].classList.add('on');V[1].classList.remove('on');
 const gas=gumb('Drive',null,'gas'),naz=gumb('Back',null,'nazad'),drzi=(b,s)=>{const d=e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);dir=s;b.classList.add('on');hint('')},u=()=>{if(dir===s)dir=0;b.classList.remove('on')};b.onpointerdown=d;b.onpointerup=b.onpointercancel=b.onlostpointercapture=u;b.oncontextmenu=e=>e.preventDefault()};drzi(gas,1);drzi(naz,-1);
 gas.style.order=9;gumbi(naz,gas);hint('Hold Drive. Let go to stop.',6000);voz={D,br:0,s:1,zad:'',prij:false}}
async function vozKorak(){const o=voz;if(!o||o.prij)return;const v=o.s>0?V[0]:V[1],mir=dir!==o.s;o.br+=((mir?0:1.35)-o.br)*(mir?.12:.045);
 if(mir&&dir&&o.br<.12){o.prij=true;v.pause();const n=o.s>0?V[1]:V[0],t=mal(o.D-v.currentTime,0,o.D-.05);n.currentTime=t;await cekaj(n,()=>!n.seeking);if(voz!==o)return;n.classList.add('on');v.classList.remove('on');o.s=-o.s;o.br=.1;o.prij=false;return}
 if(o.br<.1){if(!v.paused)v.pause()}else{if(v.ended||v.currentTime>=o.D-.06)v.currentTime=0;if(v.paused)v.play().catch(()=>{});v.playbackRate=mal(o.br,.1,2)}
 const t=o.s>0?v.currentTime:o.D-v.currentTime,m=MJ.find(m=>t>=m[0]&&t<m[1]),z=m?m[2]:'';document.body.dataset.t=t.toFixed(2);if(z!==o.zad){o.zad=z;$('gdje').textContent=z;document.querySelectorAll('#dolje .p').forEach(b=>b.remove());if(m?.[3])$('dolje').append(gumb('Open',()=>otvori(m[3])));if(z==='The carpet')$('dolje').append(gumb('Join Boris',()=>izAuta(8)))}}
async function izAuta(i){voz=null;dir=0;V.forEach(v=>v.pause());st=i;yaw=PO[i][1];nag=PO[i][2];await slika('p'+i).catch(()=>{});crtaj();V.forEach(v=>v.classList.remove('on'));stani(i)}
// ---------- rad
function otvori(w){dir=0;$('rad').hidden=false;$('rad').firstChild.src='../ikea-stol/index.html?mockup=fold#/work/'+w}
const zatvori=()=>{$('rad').hidden=true;$('rad').firstChild.src='about:blank'};$('rad').lastChild.onclick=zatvori;
// ---------- prst i miš
let dr=null,pomak=false;const pg=$('pogled');pg.addEventListener('pointerdown',e=>{pomak=false;if(nac==='leti'){stop=true;return}if(nac!=='stoji')return;dr={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now()};vy=vn=0});
addEventListener('pointermove',e=>{if(!dr)return;const[fx,fy]=fov(),dx=e.clientX-dr.x,dy=e.clientY-dr.y,k=2*Math.atan(fy)/R/innerHeight;if(Math.hypot(e.clientX-dr.x0,e.clientY-dr.y0)>7)pomak=true;if(!pomak)return;const n=performance.now(),dt=Math.max(8,n-dr.t);yaw+=dx*k;nag=mal(nag+dy*k,-80,80);vy=vy*.6+.4*dx*k/dt*16;vn=vn*.6+.4*dy*k/dt*16;dr.x=e.clientX;dr.y=e.clientY;dr.t=n});
const pusti=()=>{stop=false;if(dr&&performance.now()-dr.t>90)vy=vn=0;dr=null;setTimeout(()=>{if(!dr)pomak=false},60)};addEventListener('pointerup',pusti);addEventListener('pointercancel',pusti);addEventListener('blur',()=>{pusti();dir=0});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('rad').hidden)zatvori();return}if(nac==='vozi'){if(['ArrowUp','w',' '].includes(e.key)){dir=1;hint('');e.preventDefault()}if(['ArrowDown','s'].includes(e.key)){dir=-1;e.preventDefault()}}else if(nac==='stoji'){if(e.key==='ArrowLeft')vy=1.6;if(e.key==='ArrowRight')vy=-1.6}else if(nac==='leti'&&e.key===' ')stop=true});addEventListener('keyup',()=>{dir=0;stop=false});
$('van').onclick=()=>{location.href='../'};
// ---------- petlja
function crtaj(){const t=tex['p'+st];if(!t)return;const s=tex[SI[st]];g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,s||t);const[fx,fy]=fov();g.uniform2f(uf,fx,fy);g.uniform4f(uk,Math.cos(nag*R),Math.sin(nag*R),Math.cos(yaw*R),Math.sin(yaw*R));g.uniform1f(um,s?ugas:0);g.drawArrays(g.TRIANGLES,0,3)}
const mir=matchMedia('(prefers-reduced-motion:reduce)').matches;function petlja(){if(document.hidden)return requestAnimationFrame(petlja);if(nac==='start'&&!mir)yaw+=.025;if(nac==='stoji'&&!dr){yaw+=vy;nag=mal(nag+vn,-80,80);vy*=.94;vn*=.94}ugas+=(ugT-ugas)*.1;if(nac==='vozi')vozKorak();else if(!av){crtaj();if(nac==='stoji')crtajTocke()}requestAnimationFrame(petlja)}
window.__let={get st(){return st},get nac(){return nac},get y(){return[yaw,nag]},pog:(a,n)=>{yaw=a;nag=n;vy=vn=0},V};
slika('p0').then(()=>{document.body.dataset.spremno=1;requestAnimationFrame(petlja)});
$('s1').onclick=async()=>{$('start').hidden=true;await okreni(PO[0][1]+0,PO[0][2],900);stani(0);hint('Look around. Touch a light, or pick the next one.',6000)};$('s2').onclick=()=>{$('start').hidden=true;vozi(0)};
})();
