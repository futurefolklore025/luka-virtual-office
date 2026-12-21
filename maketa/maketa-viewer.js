import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

let bypass=false,pdx=0,pdy=0;
const BASE=new URL('.',import.meta.url);
let glbPromise=null;
const loadGlb=()=>glbPromise||(glbPromise=new GLTFLoader().loadAsync(new URL('maketa.glb',BASE).href));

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

  const wrap=document.createElement('div');wrap.id='lk-stone-viewer';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label','FF LABS — 3D view');
  wrap.classList.add('mq');wrap.innerHTML='<div class="sv-shadow"></div><canvas></canvas><button type="button" class="sv-close">Close</button><div class="sv-hint"></div>';
  document.body.append(wrap);
  document.documentElement.style.overflow='hidden';
  const canvas=wrap.querySelector('canvas'),hint=wrap.querySelector('.sv-hint'),closeBtn=wrap.querySelector('.sv-close');
  hint.textContent=touch?'Drag or tilt your phone':'Drag to turn';

  let renderer;
  try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});}
  catch(e){wrap.remove();document.documentElement.style.overflow='';bypass=true;link.click();bypass=false;return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const scene=new THREE.Scene();
  const pm=new THREE.PMREMGenerator(renderer);
  scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;
  scene.environmentIntensity=0.85;
  const key=new THREE.DirectionalLight(0xfff4ea,1.7);key.position.set(-0.6,1.2,1.4);scene.add(key);
  const fill=new THREE.DirectionalLight(0xdfe6ff,0.35);fill.position.set(1.2,-0.3,0.8);scene.add(fill);
  const cam=new THREE.PerspectiveCamera(30,1,0.01,10);
  const holder=new THREE.Group();scene.add(holder);

  let R=0.06,W=1,H=1,camD=1,camY=0;
  const fit=()=>{
    W=innerWidth;H=innerHeight;renderer.setSize(W,H,false);
    cam.aspect=W/H;
    // the maquette takes ~70% of the screen width on desktop, most of the width on a phone
    const px=W<H?W*0.9:Math.min(W*0.62,H*1.05);
    const frac=px/W;
    camD=R/(frac*Math.tan(THREE.MathUtils.degToRad(cam.fov/2))*cam.aspect);
    camY=R*0.42;
    cam.near=camD*0.1;cam.far=camD*6;cam.updateProjectionMatrix();
  };

  // turntable state: yaw around the vertical axis, elevation of the camera; the maquette always stays on the "table"
  let yaw=0.6,elev=0.30,vYaw=0,vElev=0,down=false,lx=0,ly=0,lastMove=0,interacted=false;
  let tYaw=0,tElev=0,tiltYaw=0,tiltElev=0;
  const clampE=v=>Math.max(0.06,Math.min(0.95,v));
  const pd=e=>{down=true;lx=e.clientX;ly=e.clientY;vYaw=vElev=0;interacted=true;hint.style.opacity='0';canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId);};
  const pmv=e=>{if(!down)return;const dx=(e.clientX-lx)*0.0085,dy=(e.clientY-ly)*0.004;lx=e.clientX;ly=e.clientY;yaw+=dx;elev=clampE(elev+dy);vYaw=dx;vElev=dy;lastMove=performance.now();};
  const pu=()=>{down=false;if(performance.now()-lastMove>90){vYaw=vElev=0;}};
  canvas.addEventListener('pointerdown',pd);addEventListener('pointermove',pmv);addEventListener('pointerup',pu);addEventListener('pointercancel',pu);

  let b0=null,g0=null;
  const onTilt=e=>{
    if(e.beta==null||e.gamma==null)return;
    if(b0===null){b0=e.beta;g0=e.gamma;tiltEvents=true;}
    tiltOn=true;
    const clamp=(v,m)=>Math.max(-m,Math.min(m,v));
    tYaw=clamp(e.gamma-g0,70)*Math.PI/180*1.1;tElev=-clamp(e.beta-b0,40)*Math.PI/180*0.5;
  };
  permission.then(ok=>{if(ok)addEventListener('deviceorientation',onTilt);});

  let raf=0,alive=true,t0=performance.now();
  const hz=new THREE.Vector3();
  const loop=now=>{
    if(!alive)return;raf=requestAnimationFrame(loop);
    if(!down){
      if(Math.abs(vYaw)+Math.abs(vElev)>1e-4){yaw+=vYaw;elev=clampE(elev+vElev);vYaw*=0.94;vElev*=0.9;}
      else if(!interacted&&!tiltOn){yaw+=0.0032;}
    }
    tiltYaw+=(tYaw-tiltYaw)*0.12;tiltElev+=(tElev-tiltElev)*0.12;
    holder.rotation.y=yaw+tiltYaw;
    const e=clampE(elev+tiltElev),d=cam.position.length?camD:camD;
    cam.position.set(0,camY+Math.sin(e)*camD*0.9,Math.cos(e)*camD);cam.lookAt(0,camY,0);
    hz.set(0,0,-1000).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix);
    wrap.style.setProperty('--hz',Math.max(5,Math.min(95,(1-hz.y)*50)).toFixed(1)+'%');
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
    const box=new THREE.Box3().setFromObject(m),c=box.getCenter(new THREE.Vector3()),sz=box.getSize(new THREE.Vector3());
    m.position.set(-c.x,-box.min.y,-c.z);
    const base=new THREE.Group();base.add(m);
    R=Math.max(sz.x,sz.z)/2*1.02;
    // glossy table: a faint mirrored copy below the surface plus a soft contact shadow
    const refl=m.clone(true);refl.scale.y=-1;
    const rg=new THREE.Group();rg.add(refl);
    refl.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=0.14;o.material.depthWrite=false;o.material.side=THREE.DoubleSide;}});
    holder.add(base);holder.add(rg);
    const cv=document.createElement('canvas');cv.width=cv.height=256;const cx=cv.getContext('2d');
    const gr=cx.createRadialGradient(128,128,10,128,128,128);gr.addColorStop(0,'rgba(10,14,20,.55)');gr.addColorStop(.62,'rgba(10,14,20,.28)');gr.addColorStop(1,'rgba(10,14,20,0)');cx.fillStyle=gr;cx.fillRect(0,0,256,256);
    const sh=new THREE.Mesh(new THREE.PlaneGeometry(R*2.7,R*2.7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false}));
    sh.rotation.x=-Math.PI/2;sh.position.y=0.002*R;scene.add(sh);
    // the glass tabletop: panel seams, a few sheets of paper, fog into the room behind
    const tc=document.createElement('canvas');tc.width=tc.height=1024;const tx=tc.getContext('2d');
    tx.fillStyle='#b3bac2';tx.fillRect(0,0,1024,1024);
    const tg=tx.createLinearGradient(0,0,1024,1024);tg.addColorStop(0,'rgba(255,255,255,.18)');tg.addColorStop(1,'rgba(40,50,60,.10)');tx.fillStyle=tg;tx.fillRect(0,0,1024,1024);
    tx.fillStyle='rgba(70,80,92,.55)';tx.fillRect(0,508,1024,6);tx.fillRect(508,0,6,1024);
    tx.fillStyle='rgba(255,255,255,.55)';tx.fillRect(0,514,1024,3);tx.fillRect(514,0,3,1024);
    const tt=new THREE.CanvasTexture(tc);tt.wrapS=tt.wrapT=THREE.RepeatWrapping;tt.colorSpace=THREE.SRGBColorSpace;tt.anisotropy=8;tt.repeat.set(4,4);
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(R*36,R*36),new THREE.MeshStandardMaterial({map:tt,roughness:.22,metalness:0,transparent:true,opacity:.9,depthWrite:false}));
    floor.rotation.x=-Math.PI/2;floor.position.y=-0.004*R;scene.add(floor);
    const sheet=(w,h,x,z,ry,tint)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(R*w,R*h),new THREE.MeshStandardMaterial({color:tint,roughness:.85}));m.rotation.set(-Math.PI/2,0,ry);m.position.set(R*x,0.004*R,R*z);scene.add(m);
      const sd=new THREE.Mesh(new THREE.PlaneGeometry(R*w*1.12,R*h*1.12),new THREE.MeshBasicMaterial({map:sh.material.map,transparent:true,opacity:.7,depthWrite:false}));sd.rotation.set(-Math.PI/2,0,ry);sd.position.set(R*x+R*.03,0.002*R,R*z+R*.04);scene.add(sd);};
    sheet(.9,1.2,-1.55,0.5,0.3,0xf1f2f2);sheet(1.1,.8,1.6,0.8,-0.35,0xe6edf3);
    scene.fog=new THREE.Fog(0x8b929a,R*4.5,R*16);
    fit();loop(performance.now());wrap.classList.add('ready');
  }).catch(()=>{if(alive){close();bypass=true;link.click();bypass=false;}});
}


document.addEventListener('pointerdown',e=>{pdx=e.clientX;pdy=e.clientY;},true);
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('.lk-maquette');
  if(bypass||!a||Math.hypot(e.clientX-pdx,e.clientY-pdy)>6)return;
  e.preventDefault();e.stopImmediatePropagation();open(a);
},true);
