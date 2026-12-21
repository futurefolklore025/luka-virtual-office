import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const BASE=new URL('.',import.meta.url);
let glbPromise=null;
const loadGlb=()=>glbPromise||(glbPromise=new GLTFLoader().loadAsync(new URL('kamen.glb',BASE).href));

function open(link){
  if(document.getElementById('lk-stone-viewer'))return;
  const touch=matchMedia('(pointer:coarse)').matches;
  let tiltOn=false,tiltEvents=false;
  // iOS asks for motion permission; this runs inside the tap on the stone.
  const DOE=window.DeviceOrientationEvent;
  let permission=Promise.resolve(touch&&!!DOE);
  if(touch&&DOE&&typeof DOE.requestPermission==='function'){
    permission=DOE.requestPermission().then(r=>r==='granted').catch(()=>false);
  }

  const wrap=document.createElement('div');wrap.id='lk-stone-viewer';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label','Kamen — 3D prikaz');
  wrap.innerHTML='<div class="sv-shadow"></div><canvas></canvas><button type="button" class="sv-close">Close</button><div class="sv-hint"></div>';
  document.body.append(wrap);
  document.documentElement.style.overflow='hidden';
  const canvas=wrap.querySelector('canvas'),hint=wrap.querySelector('.sv-hint'),closeBtn=wrap.querySelector('.sv-close');
  hint.textContent=touch?'Drag or tilt your phone':'Drag to turn';

  let renderer;
  try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});}
  catch(e){wrap.remove();document.documentElement.style.overflow='';location.href=link.href;return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const scene=new THREE.Scene();
  const pm=new THREE.PMREMGenerator(renderer);
  scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;
  scene.environmentIntensity=0.85;
  const key=new THREE.DirectionalLight(0xfff4ea,1.7);key.position.set(-0.6,1.2,1.4);scene.add(key);
  const fill=new THREE.DirectionalLight(0xdfe6ff,0.35);fill.position.set(1.2,-0.3,0.8);scene.add(fill);
  const cam=new THREE.PerspectiveCamera(28,1,0.01,10);
  const holder=new THREE.Group();scene.add(holder);

  let R=0.06,W=1,H=1;
  const fit=()=>{
    W=innerWidth;H=innerHeight;renderer.setSize(W,H,false);
    cam.aspect=W/H;
    // the stone's long side takes about half the height (visually ~40% of the screen); on a narrow phone most of the width
    const px=W<H?W*0.8:H*0.52;
    const frac=px/H;
    const d=R/(frac*Math.tan(THREE.MathUtils.degToRad(cam.fov/2)));wrap.style.setProperty('--sr',(px/2).toFixed(0)+'px');
    cam.position.set(0,0,d);cam.near=d*0.1;cam.far=d*4;cam.updateProjectionMatrix();
  };

  // rotation state
  const drag=new THREE.Quaternion(),tilt=new THREE.Quaternion(),tiltTarget=new THREE.Quaternion();
  const vel={x:0,y:0};let down=false,lx=0,ly=0,lastMove=0,interacted=false;
  const ax=new THREE.Vector3(1,0,0),ay=new THREE.Vector3(0,1,0),q=new THREE.Quaternion();
  const rot=(dx,dy)=>{q.setFromAxisAngle(ay,dx);drag.premultiply(q);q.setFromAxisAngle(ax,dy);drag.premultiply(q);};
  const pd=e=>{down=true;lx=e.clientX;ly=e.clientY;vel.x=vel.y=0;interacted=true;hint.style.opacity='0';canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId);};
  const pmv=e=>{if(!down)return;const dx=(e.clientX-lx)*0.009,dy=(e.clientY-ly)*0.009;lx=e.clientX;ly=e.clientY;rot(dx,dy);vel.x=dx;vel.y=dy;lastMove=performance.now();};
  const pu=()=>{down=false;if(performance.now()-lastMove>90){vel.x=vel.y=0;}};
  canvas.addEventListener('pointerdown',pd);addEventListener('pointermove',pmv);addEventListener('pointerup',pu);addEventListener('pointercancel',pu);

  let b0=null,g0=null;
  const onTilt=e=>{
    if(e.beta==null||e.gamma==null)return;
    if(b0===null){b0=e.beta;g0=e.gamma;tiltEvents=true;}
    tiltOn=true;
    const clamp=(v,m)=>Math.max(-m,Math.min(m,v));
    const dg=clamp(e.gamma-g0,70)*Math.PI/180,db=clamp(e.beta-b0,60)*Math.PI/180;
    tiltTarget.setFromEuler(new THREE.Euler(-db*0.9,dg*0.9,0,'YXZ'));
  };
  permission.then(ok=>{if(ok)addEventListener('deviceorientation',onTilt);});

  let raf=0,alive=true,t0=performance.now();
  const loop=now=>{
    if(!alive)return;raf=requestAnimationFrame(loop);
    if(!down){
      if(Math.abs(vel.x)+Math.abs(vel.y)>1e-4){rot(vel.x,vel.y);vel.x*=0.94;vel.y*=0.94;}
      else if(!interacted&&!tiltOn){rot(0.0035,0.0006);}
    }
    tilt.slerp(tiltTarget,0.12);
    holder.quaternion.copy(tilt).multiply(drag);
    renderer.render(scene,cam);
  };

  const close=()=>{
    if(!alive)return;alive=false;cancelAnimationFrame(raf);
    removeEventListener('pointermove',pmv);removeEventListener('pointerup',pu);removeEventListener('pointercancel',pu);
    removeEventListener('deviceorientation',onTilt);removeEventListener('resize',fit);removeEventListener('keydown',key_);
    renderer.dispose();pm.dispose();
    wrap.classList.remove('on');setTimeout(()=>wrap.remove(),260);
    document.documentElement.style.overflow='';
    try{link.focus({preventScroll:true});}catch(_){}
  };
  const key_=e=>{if(e.key==='Escape')close();};
  closeBtn.addEventListener('click',close);addEventListener('keydown',key_);addEventListener('resize',fit);
  requestAnimationFrame(()=>wrap.classList.add('on'));

  loadGlb().then(g=>{
    if(!alive)return;
    const m=g.scene.clone(true);
    const box=new THREE.Box3().setFromObject(m),c=box.getCenter(new THREE.Vector3()),s=box.getSize(new THREE.Vector3());
    m.position.sub(c);R=Math.max(s.x,s.y,s.z)/2*1.04;
    // start tilted so the stone is seen from above, like on the table
    holder.add(m);drag.setFromEuler(new THREE.Euler(1.05,0.25,-0.5));
    fit();loop(performance.now());wrap.classList.add('ready');
  }).catch(()=>{if(alive){close();location.href=link.href;}});
}

document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a.lk-clay-stone');
  if(!a)return;e.preventDefault();e.stopImmediatePropagation();open(a);
},true);

// The loose pebble beside the clay imprint is part of the scene picture, so it gets its own invisible hit area.
(function(){
  const a=document.querySelector('a.lk-clay-stone');if(!a||!a.parentNode)return;
  const h=document.createElement('a');h.className='lk-clay-stone lk-pebble-hit cursor-interaction';h.href=a.href;h.setAttribute('aria-label','Kamen — 3D prikaz');
  h.style.cssText='position:absolute;z-index:6;display:block;background:none;filter:none;transform:none;opacity:1;cursor:pointer;pointer-events:auto;aspect-ratio:auto';
  a.parentNode.insertBefore(h,a.nextSibling);
  const place=()=>{const par=a.parentNode,pr=par.getBoundingClientRect(),ar=a.getBoundingClientRect();if(!ar.width||!pr.width)return;
    const s=pr.width/(par.offsetWidth||pr.width),w=ar.width;
    const cx=ar.left+ar.width/2+w*.505,cy=ar.top+ar.height/2+w*.42,hw=w*.5,hh=w*.66;
    h.style.width=(hw/s)+'px';h.style.height=(hh/s)+'px';
    h.style.left=((cx-hw/2-pr.left)/s)+'px';h.style.top=((cy-hh/2-pr.top)/s)+'px';};
  place();addEventListener('resize',place);setTimeout(place,600);setTimeout(place,2000);
})();
