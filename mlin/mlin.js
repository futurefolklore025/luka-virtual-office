/* Mlin s Borisom, proba. Ploča je render iz studija, mjere su u metrima oko središta ploče. */
(()=>{
const $=s=>document.querySelector(s),S=$('#scena'),REZ=matchMedia('(prefers-reduced-motion: reduce)').matches;
// slika pokriva 0,96 x 0,72 m; središte slike u odnosu na središte ploče
const W=.96,H=.72,OX=2.235-2.22,OY=-.775+.78,KUT=6.15*Math.PI/180,r=.0101,BW=.066;
const X=x=>(x-OX)/W+.5,Y=y=>.5-(y-OY)/H,rot=(x,y)=>[x*Math.cos(KUT)-y*Math.sin(KUT),x*Math.sin(KUT)+y*Math.cos(KUT)];
const P=[],K=[.1046,.0703,.0352];
for(const k of K)for(const[a,b]of[[-1,1],[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0]])P.push(rot(a*k,b*k));
const ML=[];for(let q=0;q<3;q++)for(const t of[[0,1,2],[2,3,4],[4,5,6],[6,7,0]])ML.push(t.map(i=>q*8+i));for(const i of[1,3,5,7])ML.push([i,8+i,16+i]);
const POC={b:[6,11,23],t:[13,18,2]};
let st,px=1,S0={x:0,y:0},odabran=null,zakljucano=false,n=0,igra=0,zadnja='';
const kam=[],polja=[];
P.forEach((p,i)=>{const e=document.createElement('button');e.className='polje';e.innerHTML='<i></i>';e.tabIndex=-1;e.setAttribute('aria-label','Point '+(i+1));e.onclick=()=>odabran&&gost(odabran,i);S.append(e);polja.push(e)});
for(const b of['b','t'])for(let i=0;i<3;i++){const e=document.createElement(b=='b'?'button':'div');e.className='kamen'+(b=='b'?' moj':'');if(b=='b')e.setAttribute('aria-label','Light stone '+(i+1));e.innerHTML=`<i></i><img src="m/${b=='b'?'svijetla':'tamna'}.webp" alt="">`;S.append(e);kam.push({e,b,i,x:0,y:0})}
// Boris: isti dijelovi kao na stolu, ticala su odvojena obrezivanjem
const B=document.createElement('div');B.id='boris';const A='../ikea-stol/assets/boris/',T1='polygon(37.6% 0,47% 0,47% 33.6%,41.6% 34.9%,39.6% 34%)',T2='polygon(0 26%,35% 30%,37.6% 33.5%,36.6% 35.6%,0 34%)',TJ='polygon(36.6% 35.6%,37.6% 33.5%,39.6% 34%,41.6% 34.9%,47% 33.6%,100% 20%,100% 100%,0 100%,0 35.6%)';
B.innerHTML=`<img class="sj" src="${A}mothBody.webp" alt="">`+[0,1,2,3].map(i=>`<img src="${A}mothLeg${i}.webp" alt="">`).join('')+`<img src="${A}mothBody.webp" alt="" style="clip-path:${T1};transform-origin:41% 34.5%"><img src="${A}mothBody.webp" alt="" style="clip-path:${T2};transform-origin:37% 34.5%"><img src="${A}mothBody.webp" alt="" style="clip-path:${TJ}">`;
S.append(B);const D=document.createElement('button');D.id='dodir';D.setAttribute('aria-label','Boris');S.append(D);
const im=[...B.children],noge=im.slice(1,5),tic=im.slice(5,7);['47.6% 35.2%','38.2% 43.7%','38.8% 48.1%','68.5% 46%'].forEach((o,i)=>noge[i].style.transformOrigin=o);
const FACE=122*Math.PI/180,bo={x:.03,y:-.155,a:2.2,hod:0,v:0,slusa:0};
const rijec=(t,ms=0)=>{const e=$('#rijec');clearTimeout(rijec.q);e.classList.add('tiho');setTimeout(()=>{e.textContent=t;e.classList.remove('tiho')},e.textContent?220:0);if(ms)rijec.q=setTimeout(()=>e.classList.add('tiho'),ms)};
const biraj=L=>{const M=L.filter(x=>x!==zadnja);return zadnja=M[Math.random()*M.length|0]};
function mjere(){
 const w=innerWidth,h=innerHeight,uspravno=w<h*.8;let s=uspravno?w/.305:Math.min(h/.46,w/.5);
 s=Math.max(s,w/W,h/H);px=s;S.style.width=W*s+'px';S.style.height=H*s+'px';
 const cy=uspravno?h*.43:h*.455;let l=w/2-X(0)*W*s,t=cy-Y(0)*H*s;S0={x:Math.min(0,Math.max(w-W*s,l)),y:Math.min(0,Math.max(h-H*s,t))};S.style.transform=`translate(${S0.x}px,${S0.y}px)`;
 P.forEach((p,i)=>{const d=Math.min(.0335*s,60);Object.assign(polja[i].style,{left:X(p[0])*W*s+'px',top:Y(p[1])*H*s+'px',width:d+'px',height:d+'px'})});
 kam.forEach(k=>{k.e.style.width=k.e.style.height=2*r*s+'px';stavi(k)});B.style.width=BW*s+'px';B.style.height=BW*s*642/600+'px';crtaj(0)}
const stavi=k=>k.e.style.transform=`translate(${(X(k.x)*W-r)*px}px,${(Y(k.y)*H-r)*px}px)`;
function crtaj(){const w=BW*px,h=w*642/600;B.style.transform=`translate(${X(bo.x)*W*px-w/2}px,${Y(bo.y)*H*px-h/2}px) rotate(${-bo.a+FACE}rad)`;im[0].style.transform=`rotate(${bo.a-FACE}rad) translate(${-.05*w}px,${.055*w}px) rotate(${-bo.a+FACE}rad)`;
 D.style.transform=`translate(${X(bo.x)*W*px-22}px,${Y(bo.y)*H*px-22}px)`;
 const f=bo.hod/.0105*Math.PI;noge.forEach((e,i)=>e.style.transform=`rotate(${bo.v*Math.sin(f+(i%2?Math.PI:0))*13}deg)`);
 const t=performance.now()/1000,q=REZ?0:1,s=bo.slusa;tic[0].style.transform=`rotate(${q*(Math.sin(t*.9)*3+Math.sin(t*2.3+1)*1.6+s*Math.sin(t*11)*5)}deg)`;tic[1].style.transform=`rotate(${q*(Math.sin(t*.74+2)*3.4+Math.sin(t*1.9)*1.6-s*Math.sin(t*9.5+1)*5)}deg)`}
(function krug(){bo.slusa*=.975;if(!document.hidden)crtaj();requestAnimationFrame(krug)})();
// put između kamenja: mreža 6 mm
const G=6e-3,N=33,ind=(x,y)=>[Math.round(x/G)+N,Math.round(y/G)+N],M2=2*N+1;
function put(a,c,cl,osim){const pr=kam.filter(k=>k!==osim),sl=(x,y)=>pr.every(k=>{const d=Math.hypot(k.x-x,k.y-y);return d>cl||d>=Math.hypot(k.x-a[0],k.y-a[1])-.001&&Math.hypot(x-a[0],y-a[1])<cl||d>=Math.hypot(k.x-c[0],k.y-c[1])-.001&&Math.hypot(x-c[0],y-c[1])<cl});
 const rav=(p,q)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]),m=Math.ceil(d/.004);for(let i=0;i<=m;i++)if(!sl(p[0]+(q[0]-p[0])*i/m,p[1]+(q[1]-p[1])*i/m))return false;return true};
 if(rav(a,c))return[c];const[ai,aj]=ind(...a),[ci,cj]=ind(...c),g=new Map([[ai*M2+aj,0]]),od=new Map(),O=[[0,ai,aj]];
 while(O.length){O.sort((p,q)=>p[0]-q[0]);const[,i,j]=O.shift();if(i==ci&&j==cj){const R=[c];let k=i*M2+j;while(od.has(k)){k=od.get(k);R.unshift([((k/M2|0)-N)*G,(k%M2-N)*G])}R[0]=a;const Z=[];let p=0;while(p<R.length-1){let q=R.length-1;while(q>p+1&&!rav(R[p],R[q]))q--;Z.push(R[q]);p=q}return Z}
  for(let x=-1;x<2;x++)for(let y=-1;y<2;y++){const u=i+x,v=j+y;if(!x&&!y||u<0||v<0||u>=M2||v>=M2||!sl((u-N)*G,(v-N)*G))continue;const k=u*M2+v,d=g.get(i*M2+j)+Math.hypot(x,y);if(d<(g.get(k)??1e9)){g.set(k,d);od.set(k,i*M2+j);O.push([d+Math.hypot(u-ci,v-cj),u,v])}}}
 return[c]}
const wr=a=>Math.atan2(Math.sin(a),Math.cos(a));
const radi=f=>new Promise(ok=>{const moja=igra;let z=performance.now();const k=t=>{if(moja!==igra)return;const d=Math.min(.05,(t-z)/1000);z=t;f(d)?ok():requestAnimationFrame(k)};requestAnimationFrame(k)});
const cekaj=ms=>new Promise(ok=>{const m=igra;setTimeout(()=>m===igra&&ok(),ms)});
const okreni=a=>radi(d=>{const e=wr(a-bo.a),m=3.4*d;bo.v+=(.7-bo.v)*.2;bo.hod+=m*.006;bo.a=wr(bo.a+Math.max(-m,Math.min(m,e)));if(Math.abs(e)<=m){bo.v=0;return true}});
async function hodaj(c,cl=.03){for(const q of put([bo.x,bo.y],c,cl))await radi(d=>{const dx=q[0]-bo.x,dy=q[1]-bo.y,u=Math.hypot(dx,dy);if(u<.0012){bo.x=q[0];bo.y=q[1];return true}const a=Math.atan2(dy,dx),e=wr(a-bo.a),m=4.2*d;bo.a=wr(bo.a+Math.max(-m,Math.min(m,e)));const s=Math.min(u,.085*d*Math.max(0,1-Math.abs(e)/.7)*(REZ?4:1));bo.x+=dx/u*s;bo.y+=dy/u*s;bo.hod+=s;bo.v+=(1-bo.v)*.15});bo.v=0}
const OFF=.0355;
async function gurni(k,c){for(const q of put([k.x,k.y],c,.0245,k)){const a=Math.atan2(q[1]-k.y,q[0]-k.x),ux=Math.cos(a),uy=Math.sin(a),s=[k.x-ux*OFF,k.y-uy*OFF];if(Math.hypot(s[0]-bo.x,s[1]-bo.y)>.002)await hodaj(s);await okreni(a);const L=Math.hypot(q[0]-k.x,q[1]-k.y),x0=k.x,y0=k.y;let t=0;
  await radi(d=>{t=Math.min(L,t+.06*d*(REZ?4:1)*(1+.25*Math.sin(t/.006)));k.x=x0+ux*t;k.y=y0+uy*t;bo.x=k.x-ux*OFF;bo.y=k.y-uy*OFF;bo.hod+=.06*d;bo.v=1;stavi(k);return t>=L})}bo.v=0;k.x=c[0];k.y=c[1];stavi(k)}
// igra: po tri kamena, pa smiješ bilo kamo
const mlin=L=>ML.find(m=>m.every(i=>L.includes(i))),slob=s=>P.map((_,i)=>i).filter(i=>!s.b.includes(i)&&!s.t.includes(i));
const potezi=(s,b)=>{const R=[];s[b].forEach((_,i)=>slob(s).forEach(d=>R.push([i,d])));return R};
const nakon=(s,b,[i,d])=>({...s,[b]:s[b].map((x,j)=>j==i?d:x)});
const prijeti=(s,b)=>ML.filter(m=>m.filter(i=>s[b].includes(i)).length==2&&m.some(i=>!s.b.includes(i)&&!s.t.includes(i))).length;
function odluci(){const sve=potezi(st,'t'),pob=sve.filter(p=>mlin(nakon(st,'t',p).t));if(pob.length&&n>=7&&Math.random()<.45)return[pob[0],0];
 const sanjari=n>=4&&Math.random()<.22; // ponekad se zagleda i ne vidi prijetnju

 const pr=prijeti(st,'b');let naj=-1e9,R=[];for(const p of sve){const s=nakon(st,'t',p);if(mlin(s.t))continue;let v=(sanjari?0:-20)*prijeti(s,'b')+(n>=4?3:.8)*prijeti(s,'t')-.6*Math.hypot(P[p[1]][0]-P[st.t[p[0]]][0],P[p[1]][1]-P[st.t[p[0]]][1])/.1+Math.random();
  let d=0;for(const g of potezi(s,'b')){const z=prijeti(nakon(s,'b',g),'b');if(z>d)d=z}v-=d>1&&!sanjari?4*(d-1):0;if(v>naj){naj=v;R=p}}return[R,sanjari?0:pr]}
const naRedu=()=>$('#red').textContent=st.kraj?'':zakljucano?'Boris':'Your move';
function oslobodi(){kam.forEach(k=>k.e.classList.remove('dignut'));S.classList.remove('bira');polja.forEach(p=>{p.classList.remove('cilj','slobodno');p.tabIndex=-1});odabran=null}
function uzmi(k){oslobodi();odabran=k;k.e.classList.add('dignut');const f=slob(st);polja.forEach((p,i)=>{const s=f.includes(i);p.classList.toggle('slobodno',s);p.tabIndex=s?0:-1});S.classList.add('bira')}
const klizi=(k,c,T=260)=>{const x=k.x,y=k.y;let t=0;return radi(d=>{t=Math.min(1,t+d*1000/T);const e=t*t*(3-2*t);k.x=x+(c[0]-x)*e;k.y=y+(c[1]-y)*e;stavi(k);return t>=1})};
function kraj(b,m){st.kraj=b;zakljucano=true;kam.filter(k=>k.b==b&&m.includes(st[b][k.i])).forEach(k=>k.e.classList.add('pobjeda'));bo.slusa=1;rijec(b=='b'?MISLI.pobjeda_gost:MISLI.pobjeda_boris);naRedu()}
async function gost(k,d){oslobodi();zakljucano=true;st.b[k.i]=d;n++;naRedu();await klizi(k,P[d]);let m=mlin(st.b);if(m)return kraj('b',m);
 bo.slusa=1;await cekaj(500);const[[i,c],pr]=odluci();rijec(biraj(pr?MISLI.blok:MISLI.potezi));await cekaj(700);
 const t=kam.find(q=>q.b=='t'&&q.i==i);st.t[i]=c;await gurni(t,P[c]);m=mlin(st.t);if(m)return kraj('t',m);
 zakljucano=false;naRedu();odmakni()}
// poslije poteza stane malo dalje i okrene se prema igraču
async function odmakni(){let naj=null,v=1e9;for(let a=0;a<6.28;a+=.35)for(const u of[.03,.045,.06]){const x=bo.x+Math.cos(a)*u,y=bo.y+Math.sin(a)*u;if(Math.abs(x)>.12||Math.abs(y)>.12)continue;const d=Math.min(...kam.map(k=>Math.hypot(k.x-x,k.y-y)));if(d<.042)continue;const p=Math.min(...slob(st).map(i=>Math.hypot(P[i][0]-x,P[i][1]-y)));const z=u-p*2+Math.hypot(x,y)*.6;if(z<v){v=z;naj=[x,y]}}
 if(naj)await hodaj(naj);await okreni(-Math.PI/2+(Math.random()-.5)*.7)}
// povuci ili dodirni kamen pa polje
let vu=null;const svijet=e=>[((e.clientX-S0.x)/(W*px)-.5)*W+OX,(.5-(e.clientY-S0.y)/(H*px))*H+OY];
const bliz=(x,y,g=.026)=>{let n=-1,v=g;for(const i of slob(st)){const d=Math.hypot(P[i][0]-x,P[i][1]-y);if(d<v){v=d;n=i}}return n};
kam.filter(k=>k.b=='b').forEach(k=>{k.e.addEventListener('pointerdown',e=>{if(zakljucano)return;e.preventDefault();try{k.e.setPointerCapture(e.pointerId)}catch{}const bio=odabran===k;uzmi(k);vu={k,x:e.clientX,y:e.clientY,m:false,bio}});
 k.e.addEventListener('pointermove',e=>{if(!vu||vu.k!==k)return;if(!vu.m&&Math.hypot(e.clientX-vu.x,e.clientY-vu.y)<7)return;vu.m=true;const[x,y]=svijet(e);k.x=x;k.y=y;stavi(k);const c=bliz(x,y);polja.forEach((p,i)=>p.classList.toggle('cilj',i===c))});
 const pusti=e=>{if(!vu||vu.k!==k)return;const v=vu;vu=null;if(!v.m){if(v.bio)oslobodi();return}const c=e.type=='pointercancel'?-1:bliz(k.x,k.y);if(c>=0)gost(k,c);else{oslobodi();klizi(k,P[st.b[k.i]])}};
 k.e.addEventListener('pointerup',pusti);k.e.addEventListener('pointercancel',pusti);
 k.e.addEventListener('click',e=>{if(e.detail===0&&!zakljucano)odabran===k?oslobodi():uzmi(k)})});
D.onclick=()=>{bo.slusa=1;if(!st.kraj)rijec(biraj(MISLI.stisni))};
function nova(){igra++;vu=null;n=0;st={b:[...POC.b],t:[...POC.t],kraj:null};zakljucano=false;oslobodi();kam.forEach(k=>{k.e.classList.remove('pobjeda');[k.x,k.y]=P[st[k.b][k.i]];stavi(k)});Object.assign(bo,{x:.052,y:-.052,a:-2.1,v:0});naRedu();rijec(MISLI.pocetak)}
$('#nova').onclick=nova;addEventListener('resize',mjere);nova();mjere();
window.__mlin={get st(){return st},get zak(){return zakljucano},bo,kam,P,gost:(i,d)=>gost(kam[i],d),slob:()=>slob(st),ML};
})();
