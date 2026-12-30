import {THREE,still,mat,mesh,rbox,cyl,canvasTex,stage,RoundedBoxGeometry} from './scene.js';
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
