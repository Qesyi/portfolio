import {THREE,still,mat,mesh,rbox,cyl,canvasTex,makeCar,stage,RoundedBoxGeometry} from './scene.js';
/* hero: laptop desk, turns with the mouse (left and right only) */
const c=document.querySelector('#desk'),g=new THREE.Group(),noMouse=matchMedia('(hover: none)').matches;let aim=0,nudge=0,spin=-.25,open=true,lid,night;
const s=stage(c,[0,3.2,9],(dt,t,cam)=>{cam.position.set(0,3.2,9).multiplyScalar(Math.max(1,1.3/cam.aspect));cam.lookAt(0,0,0);
 const sway=noMouse&&!still?Math.sin(t*.7)*.55:aim;spin+=(sway+nudge-spin)*Math.min(1,dt*5);g.rotation.y=spin;lid.rotation.x+=((open?-.22:1.53)-lid.rotation.x)*Math.min(1,dt*6);night?.()});
if(s){
 const alu=mat(0xbfc3ca,{metalness:.9,roughness:.32}),key=mat(0x17181c,{roughness:.55}),ceramic=mat(0xe8603c,{roughness:.15,clearcoat:1});
 const tex=canvasTex(1024,640,x=>{const bg=x.createLinearGradient(0,0,1024,640);bg.addColorStop(0,'#12141f');bg.addColorStop(1,'#1d1530');x.fillStyle=bg;x.fillRect(0,0,1024,640);['#ff5f57','#febc2e','#28c840'].forEach((col,i)=>{x.fillStyle=col;x.beginPath();x.arc(40+i*34,40,11,0,7);x.fill()});x.font='46px monospace';
  [['#ff7ab2','const '],['#6bdfff','engineer = {'],['#f5f5f7','  name: "Ameer",'],['#f5f5f7','  builds: "end to end",'],['#f5f5f7','  teaches: "code + robots"'],['#6bdfff','};']].forEach(([col,txt],i)=>{x.fillStyle=col;x.fillText(txt,66,140+i*78)})});
 rbox(4,.17,2.7,alu,0,-.9,0,g,.08);
 rbox(3.6,.02,1.3,mat(0x2b2d33,{metalness:.6,roughness:.5}),0,-.815,-.45,g,.01);
 [14,14,13,12].forEach((n,r)=>{const w=3.46/n;for(let i=0;i<n;i++)rbox(w-.045,.04,.23,key,-1.73+w*(i+.5),-.8,-.92+r*.27,g,.02)});
 [[-1.4,.55],[-.79,.55],[.0,.95],[.79,.55],[1.4,.55]].forEach(([x,w])=>rbox(w,.04,.23,key,x,-.8,.16,g,.02));
 rbox(1.5,.012,.8,mat(0xaeb2ba,{metalness:.8,roughness:.22}),0,-.812,.82,g,.005);
 const hinge=cyl(.06,.06,3.2,key,0,-.83,-1.34,g,24);hinge.rotation.z=Math.PI/2;
 lid=new THREE.Group();lid.position.set(0,-.79,-1.35);g.add(lid);rbox(4,2.6,.09,alu,0,1.3,0,lid,.045);
 mesh(new THREE.PlaneGeometry(3.88,2.48),new THREE.MeshBasicMaterial({color:0x050506}),0,1.3,.047,lid);
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(3.7,2.31),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));scr.position.set(0,1.31,.049);lid.add(scr);
 /* mug */
 const profile=[[0,0],[.29,0],[.33,.04],[.37,.74],[.355,.78],[.33,.75],[.3,.12],[0,.11]].map(p=>new THREE.Vector2(...p));
 const mug=new THREE.Group();mug.position.set(2.8,-.99,.4);g.add(mug);mesh(new THREE.LatheGeometry(profile,48),ceramic,0,0,0,mug);
 mesh(new THREE.TorusGeometry(.21,.055,16,40,Math.PI),ceramic,.35,.4,0,mug).rotation.z=-Math.PI/2;
 cyl(.32,.32,.02,mat(0x3b1f10,{roughness:.1}),0,.64,0,mug);
 const car=makeCar(0x0046c8);car.scale.setScalar(.55);car.position.set(-2.9,-.8,.5);car.rotation.y=-.35;g.add(car);
 const floor=mesh(new THREE.PlaneGeometry(20,20),new THREE.ShadowMaterial({opacity:.22}),0,-1,0,s.scene);floor.rotation.x=-Math.PI/2;floor.castShadow=false;
 s.scene.add(g);
 /* dark mode only: spotlight under the desk plus screen glow; the glow fades as the lid closes */
 const radial=stops=>canvasTex(512,512,x=>{const q=x.createRadialGradient(256,256,0,256,256,256);stops.forEach(p=>q.addColorStop(...p));x.fillStyle=q;x.fillRect(0,0,512,512)});
 const soft=(map,w,h,order,parent)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=order;parent.add(m);return m};
 const pool=soft(radial([[0,'rgba(190,210,255,.55)'],[.4,'rgba(120,145,210,.22)'],[1,'rgba(0,0,0,0)']]),8.5,6,-2,s.scene);pool.rotation.x=-Math.PI/2;pool.position.y=-1.02;
 const halo=soft(radial([[0,'rgba(150,110,255,.6)'],[.5,'rgba(80,150,255,.2)'],[1,'rgba(0,0,0,0)']]),9,6,-1,g);halo.position.set(0,.5,-3);
 const rims=[[-6,0x7fb2ff],[6,0xffffff]].map(([x,col])=>{const l=new THREE.DirectionalLight(col,2.2);l.position.set(x,2.5,-5);s.scene.add(l);return l});
 const glows=[[-1.3,0xff4fa0,6.3],[0,0x8f6bff,4.5],[1.3,0x35d6ff,6.3]].map(([x,col,p])=>{const l=new THREE.PointLight(col,p,8,1.6);l.position.set(x,.8,-.35);l.userData.p=p;g.add(l);return l});
 const day=s.sun.intensity;
 night=()=>{const dark=document.documentElement.dataset.theme==='dark',o=Math.min(1,Math.max(0,(1.53-lid.rotation.x)/1.75));
  pool.visible=halo.visible=dark;rims.forEach(l=>l.visible=dark);glows.forEach(l=>{l.visible=dark;l.intensity=l.userData.p*o});
  halo.material.opacity=.55*o;s.sun.intensity=dark?1.6:day;floor.material.opacity=dark?.65:.22};
 if(!noMouse&&!still)addEventListener('pointermove',e=>{if(e.pointerType==='mouse')aim=(e.clientX/innerWidth-.5)*1.3},{passive:true});
 c.onkeydown=e=>{if(e.key==='ArrowLeft'){nudge-=.25;e.preventDefault()}if(e.key==='ArrowRight'){nudge+=.25;e.preventDefault()}};
 document.querySelector('#lid').onclick=e=>{open=!open;e.target.textContent=open?'Close the laptop':'Open the laptop'};}
/* skills blocks */
const sk=document.querySelector('#blocks'),names=['HTML','CSS','JavaScript','TypeScript','Python','Java','React','Tailwind','Vite','Three.js','Flask','Node.js','Fastify','PostgreSQL','Redis','Supabase','Docker'],cubes=[];
const cols=['#e44d26','#2965f1','#b59b00','#3178c6','#306998','#e76f00','#087ea4','#0e7490','#646cff','#111827','#333333','#3c873a','#4b5563','#336791','#d82c20','#1f8f62','#1d63ed'];
let bx=5,by=2.6;
const k=stage(sk,[0,0,13],(dt,t,cam)=>{cam.position.z=cam.aspect>1.2?9.5:14;const D=cam.position.z;by=Math.tan(cam.fov*Math.PI/360)*D-.7;bx=by*cam.aspect+.7*cam.aspect-.7;
 for(const m of cubes){const v=m.userData.v;m.position.addScaledVector(v,dt);v.multiplyScalar(.99);if(!still&&v.length()<.25)v.multiplyScalar(1.02);
  for(const[a,l]of[['x',bx],['y',by]])if(Math.abs(m.position[a])>l){m.position[a]=Math.sign(m.position[a])*l;v[a]*=-.9}
  m.rotation.x+=v.y*dt*.5;m.rotation.y+=v.x*dt*.5}
 for(let i=0;i<cubes.length;i++)for(let j=i+1;j<cubes.length;j++){const a=cubes[i],b=cubes[j],d=b.position.clone().sub(a.position),l=d.length();if(l<1.25&&l>0){d.multiplyScalar((1.25-l)/l/2);a.position.sub(d);b.position.add(d);a.userData.v.sub(d);b.userData.v.add(d)}}});
if(k){const geo=new RoundedBoxGeometry(1.12,1.12,1.12,5,.18);
 names.forEach((n,i)=>{const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');x.fillStyle=cols[i];x.fillRect(0,0,256,256);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`bold ${n.length>7?42:56}px sans-serif`;x.fillText(n,128,128);
  const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(geo,mat(0xffffff,{map:tx,roughness:.3,clearcoat:1,clearcoatRoughness:.15,envMapIntensity:.7}));m.position.set((i%5-2)*1.6,(Math.floor(i/5)-1.5)*1.5,0);m.userData.v=new THREE.Vector3(Math.sin(i*7)*.8,Math.cos(i*5)*.8,0);k.scene.add(m);cubes.push(m)});
 const ray=new THREE.Raycaster();sk.onpointerdown=e=>{const r=sk.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),k.camera);const h=ray.intersectObjects(cubes)[0];if(h){const d=h.object.position.clone().sub(h.point);d.z=0;h.object.userData.v.add(d.normalize().multiplyScalar(9))}};
 const shake=()=>cubes.forEach((m,i)=>m.userData.v.set((Math.random()-.5)*14,(Math.random()-.5)*14,0));document.querySelector('#shake').onclick=shake;}
