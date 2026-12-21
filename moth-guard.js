/* Autić ne može preko moljca: ako bi ga prešao, vraća se na zadnje slobodno mjesto, a moljac se ljuti. */
(function(){
 function init(){
  var car=document.querySelector('.lk-print-7'),moth=document.querySelector('.lk-moth');
  if(!car||!moth)return;
  var safe=null,busy=false,cool=0;
  var st=document.createElement('style');
  st.textContent='@keyframes lk-moth-rage{0%,100%{transform:translate(0,0) rotate(0)}12%{transform:translate(-4px,1px) rotate(-7deg)}25%{transform:translate(4px,-1px) rotate(7deg)}38%{transform:translate(-4px,0) rotate(-6deg)}50%{transform:translate(4px,1px) rotate(6deg)}62%{transform:translate(-3px,0) rotate(-5deg)}75%{transform:translate(3px,-1px) rotate(5deg)}88%{transform:translate(-2px,0) rotate(-3deg)}}#lk-balanced-table .lk-moth.lk-angry .lk-rig{animation:lk-moth-rage .7s ease-in-out;filter:saturate(1.7) drop-shadow(0 0 5px rgba(220,30,30,.65))}';
  document.head.appendChild(st);
  var lines=['Hey! I am standing here.','Do NOT.','Wrong lane, rectangle.','I will tell the lamp.','Beep beep yourself.','Mind the wings!','Not over me. Never over me.'],li=0;
  function overlaps(){
   var c=car.getBoundingClientRect(),m=moth.getBoundingClientRect();
   var cx=c.width*.2,cy=c.height*.2,mx=m.width*.14,my=m.height*.14;
   return !(c.right-cx<m.left+mx||c.left+cx>m.right-mx||c.bottom-cy<m.top+my||c.top+cy>m.bottom-my);
  }
  function angry(){
   var now=performance.now();if(now<cool)return;cool=now+1400;
   moth.classList.remove('lk-angry');void moth.offsetWidth;moth.classList.add('lk-angry');
   setTimeout(function(){moth.classList.remove('lk-angry')},750);
   if(window.lkBoris)window.lkBoris(moth,lines[li++%lines.length]);
  }
  function read(){return {x:car.style.getPropertyValue('--poem-x'),y:car.style.getPropertyValue('--poem-y'),a:car.style.getPropertyValue('--poem-angle')}}
  function write(s){busy=true;car.style.setProperty('--poem-x',s.x);car.style.setProperty('--poem-y',s.y);car.style.setProperty('--poem-angle',s.a);busy=false}
  var mo=new MutationObserver(function(){
   if(busy)return;
   if(overlaps()){if(safe){write(safe);}angry();}
   else safe=read();
  });
  mo.observe(car,{attributes:true,attributeFilter:['style']});
  safe=overlaps()?null:read();
 }
 if(document.readyState==='complete')setTimeout(init,600);else addEventListener('load',function(){setTimeout(init,600)});
})();
