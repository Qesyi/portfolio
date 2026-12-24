import {THREE,still,mat,mesh,rbox,cyl,canvasTex,makeCar,stage} from './scene.js';
const stops=[...document.querySelectorAll('ol.time li')].reverse(); /* oldest first */
const data=stops.map(l=>({when:l.querySelector('time').textContent,title:l.querySelector('h3').textContent,place:l.querySelector('.place').textContent,text:l.querySelector('.story').textContent}));
const drive=document.querySelector('#drive'),pin=drive.firstElementChild,box=document.querySelector('#stop'),dots=[...document.querySelectorAll('.dots button')],c=document.querySelector('#road');
const gap=8,last=data.length-1;let goal=0,pos=0,cur=-1;
const clamp=v=>Math.max(0,Math.min(1,v)),range=()=>drive.offsetHeight-pin.offsetHeight,top=()=>drive.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(pin).top);
function show(i){if(i===cur)return;cur=i;const d=data[i];box.querySelector('small').textContent=d.when;box.querySelector('h3').textContent=d.title;box.querySelector('.place').textContent=d.place;box.querySelector('.story').textContent=d.text;dots.forEach((b,j)=>b.setAttribute('aria-current',j===i?'step':'false'));
 if(!still&&box.animate)box.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],300)}
/* the page scroll is the accelerator; the car rests briefly at each stop */
function read(){const f=clamp((scrollY-top())/range())*last,i=Math.floor(f),m=clamp((f-i-.2)/.6),e=Math.min(last,i+m*m*(3-2*m));goal=(still?Math.round(e):e)*gap;show(Math.round(e))}
addEventListener('scroll',read,{passive:true});addEventListener('resize',read);
const go=i=>scrollTo({top:top()+Math.max(0,Math.min(last,i))/last*range(),behavior:still?'auto':'smooth'});
dots.forEach((b,i)=>b.onclick=()=>go(i));
c.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(cur+(e.key==='ArrowRight'?1:-1))}};
read();
const grp=(s,x,y,z,k=1)=>{const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(k);s.add(g);return g};
const metal=mat(0xcfd2d8,{metalness:1,roughness:.25}),dark=mat(0x15161a,{roughness:.5});
const obj={
 arduino(g){rbox(1.7,.1,1.2,mat(0x00878f,{roughness:.35,clearcoat:1}),0,.05,0,g,.04);rbox(.4,.22,.35,metal,-.68,.2,-.28,g,.03);rbox(.3,.2,.25,dark,-.68,.18,.32,g,.03);rbox(.75,.1,.24,dark,.2,.15,.1,g,.02);for(let i=0;i<13;i++){rbox(.05,.09,.05,metal,-.3+i*.085,.14,-.5,g,.01);rbox(.07,.12,.09,dark,-.3+i*.085,.13,.5,g,.01)}mesh(new THREE.SphereGeometry(.05),mat(0x66ff66,{emissive:0x33ff33,emissiveIntensity:2}),.55,.13,-.18,g)},
 books(g){[[0x2f6fdb,.0],[0xe0a100,.14],[0xc9364b,-.1]].forEach(([c,r],i)=>{const b=grp(g,0,.14+i*.27,0);b.rotation.y=r;rbox(1.4,.07,1,mat(c),0,.11,0,b,.02);rbox(1.4,.07,1,mat(c),0,-.11,0,b,.02);rbox(1.3,.16,.92,mat(0xf6f1e4),.02,0,0,b,.01);rbox(.08,.29,1,mat(c),-.68,0,0,b,.03)})},
 dome(g){cyl(.45,.5,.8,mat(0xf1ede4),0,.4,0,g);const p=[[0,0],[.42,0],[.62,.28],[.58,.6],[.3,.9],[.08,1.1],[0,1.3]].map(a=>new THREE.Vector2(...a));mesh(new THREE.LatheGeometry(p,48),mat(0xd9a520,{metalness:.9,roughness:.25}),0,.8,0,g);cyl(.02,.02,.35,metal,0,2.2,0,g,8)},
 cap(g){cyl(.45,.5,.4,dark,0,.35,0,g);const t=rbox(1.5,.09,1.5,dark,0,.62,0,g,.02);t.rotation.y=.7;cyl(.07,.07,.05,mat(0xf2b600),0,.69,0,g);cyl(.015,.015,.5,mat(0xf2b600),.45,.45,.45,g,8);cyl(.06,.1,.2,mat(0xf2b600),.45,.15,.45,g,16)},
 robot(g){rbox(.8,.7,.55,metal,0,.55,0,g,.15);rbox(.65,.48,.5,mat(0xffffff,{clearcoat:1}),0,1.22,0,g,.16);for(const x of[-.14,.14])mesh(new THREE.SphereGeometry(.07),mat(0x29d3ff,{emissive:0x29d3ff,emissiveIntensity:2}),x,1.24,.27,g);for(const x of[-.22,.22])rbox(.2,.22,.32,dark,x,.11,0,g,.05);cyl(.015,.015,.2,dark,0,1.55,0,g,8);mesh(new THREE.SphereGeometry(.06),mat(0xff3b30),0,1.68,0,g)}};
const car=makeCar(0x0046c8),things=[];let light;
const s=stage(c,[-4.5,6,10],(dt,t,cam)=>{const before=pos;pos+=(goal-pos)*(still?1:Math.min(1,dt*6));car.position.x=pos;car.wheels.forEach(w=>w.rotation.z-=(pos-before)/.34);
 light.position.set(pos+4,8,5);light.target.position.set(pos,0,0);
 things.forEach((g,i)=>{const near=still?1:clamp(1.5-Math.abs(pos-i*gap)/gap*1.2),k=g.userData.size*near;g.scale.setScalar(Math.max(.001,k));g.rotation.y=(1-near)*2.5});
 const k=Math.max(.85,.8/cam.aspect);cam.position.set(pos+.7-4.5*k,.9+6*k,-1.2+10*k);cam.lookAt(pos+.7,.9,-1.2)});
if(s){light=s.sun;const scene=s.scene,len=last*gap+60,mid=last*gap/2;
 const floor=mesh(new THREE.PlaneGeometry(len,30),new THREE.ShadowMaterial({opacity:.18}),mid,-.12,0,scene);floor.rotation.x=-Math.PI/2;floor.castShadow=false;
 rbox(len,.1,2,mat(0x55585f,{roughness:.85}),mid,-.07,0,scene,.04).castShadow=false;
 for(let x=-24;x<last*gap+28;x+=1.5)rbox(.75,.02,.09,0xf5f5f7,x,-.01,0,scene,.008);
 car.position.y=.34;scene.add(car);
 ['arduino','books','dome','cap','robot'].forEach((n,i)=>{const g=new THREE.Group();g.position.set(i*gap+1.5,n==='arduino'?.9:n==='cap'?.5:-.1,-3.4);g.userData.size=[1.9,1.7,1.4,1.7,1.75][i];obj[n](g);if(n==='arduino')g.rotation.x=.75;things.push(g);scene.add(g)})}
/* languages take turns; hovering or focusing pauses them */
const hi=[['Hello','en','English, full professional'],['Selamat datang','ms','Malay, native'],['Привет','ru','Russian, full professional']],langs=document.querySelector('#langs');let n=0,timer;
const say=()=>{n=(n+1)%3;const h=document.querySelector('#hello');h.textContent=hi[n][0];h.lang=hi[n][1];document.querySelector('#lang').textContent=hi[n][2];if(!still&&h.animate)h.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],400)};
const stop=()=>clearInterval(timer),start=()=>{stop();if(!still)timer=setInterval(say,3000)};
document.querySelector('#greet').onclick=()=>{say();start()};langs.onpointerenter=langs.onfocusin=stop;langs.onpointerleave=langs.onfocusout=start;start();
