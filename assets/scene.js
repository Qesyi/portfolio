import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
export {THREE,still,RoundedBoxGeometry};
export const mat=(c,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.45,metalness:.05,...o});
export function mesh(geo,m,x=0,y=0,z=0,parent){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent&&parent.add(o);return o}
export const rbox=(w,h,d,m,x,y,z,parent,r=.06)=>mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2,h/2,d/2)),m.isMaterial?m:mat(m),x,y,z,parent);
export const cyl=(a,b,h,m,x,y,z,parent,n=40)=>mesh(new THREE.CylinderGeometry(a,b,h,n),m.isMaterial?m:mat(m),x,y,z,parent);
export function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
/* RC coupe, nose towards +x */
export function makeCar(color){
 const car=new THREE.Group(),paint=mat(color,{roughness:.58,metalness:.15,clearcoat:.2,clearcoatRoughness:.4,envMapIntensity:.45}),black=mat(0x0e0f12,{roughness:.55}),glass=mat(0x141c24,{roughness:.25,metalness:.4,envMapIntensity:.5}),chrome=mat(0xd9dce2,{metalness:1,roughness:.18});
 /* narrow the roof and round off nose and tail */
 const shape=(s,depth,m,bevel)=>{const g=new THREE.ExtrudeGeometry(s,{depth,steps:6,bevelThickness:bevel,bevelSize:bevel,bevelSegments:8,curveSegments:32});g.translate(0,0,-depth/2);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,p.getZ(i)*(1-Math.max(0,y-.45)*.42)*(1-Math.pow(Math.min(1,Math.abs(x)/1.45),5)*.22))}g.computeVertexNormals();return mesh(g,m,0,0,0,car)};
 const body=new THREE.Shape();body.moveTo(-1.28,.08);body.lineTo(-1.2,.02);body.absarc(-.8,.02,.39,Math.PI,0,true);body.lineTo(.43,.02);body.absarc(.82,.02,.39,Math.PI,0,true);
 body.lineTo(1.3,.04);body.quadraticCurveTo(1.4,.1,1.36,.22);body.quadraticCurveTo(1.25,.36,.9,.41);body.quadraticCurveTo(.6,.47,.42,.49);body.lineTo(-.95,.53);body.quadraticCurveTo(-1.3,.53,-1.31,.36);body.closePath();
 shape(body,.82,paint,.08);
 const top=new THREE.Shape();top.moveTo(-1.0,.54);top.lineTo(.46,.52);top.bezierCurveTo(.22,.72,.02,.9,-.2,.92);top.bezierCurveTo(-.55,.94,-.75,.82,-1.0,.54);
 shape(top,.68,glass,.05);
 const roof=new THREE.Shape();roof.moveTo(-.68,.84);roof.bezierCurveTo(-.45,.99,-.12,.99,.04,.85);roof.bezierCurveTo(-.15,.93,-.48,.93,-.68,.84);
 shape(roof,.66,paint,.04);
 for(const z of[-1,1]){rbox(.07,.36,.025,paint,-.34,.73,z*.335,car,.01).rotation.x=-z*.17;
  rbox(.012,.34,.012,black,.2,.3,z*.493,car,.004);rbox(.012,.34,.012,black,-.42,.3,z*.493,car,.004);rbox(.13,.03,.025,chrome,-.25,.4,z*.497,car,.01);
  rbox(.86,.1,.05,black,0,.02,z*.47,car,.02);
  rbox(.14,.09,.12,paint,.33,.6,z*.52,car,.04);rbox(.04,.04,.12,black,.33,.55,z*.45,car,.01);
  const lamp=mesh(new THREE.SphereGeometry(.085,32,20),mat(0xf4f8ff,{emissive:0xdfeaff,emissiveIntensity:.7,roughness:.05,clearcoat:1}),1.34,.23,z*.27,car);lamp.scale.set(.55,.5,1.5);
  rbox(.05,.07,.24,mat(0xd5141c,{emissive:0x7a0000,roughness:.1,clearcoat:1}),-1.36,.37,z*.25,car,.02)}
 rbox(.06,.12,.4,black,1.41,.1,0,car,.02);for(let i=-1;i<2;i++)rbox(.02,.012,.34,chrome,1.445,.1+i*.032,0,car,.004);
 rbox(.16,.05,.86,black,1.34,-.02,0,car,.02);rbox(.14,.07,.8,black,-1.3,.02,0,car,.02);rbox(.02,.1,.3,mat(0xf5f5f0),-1.395,.22,0,car,.008);
 rbox(1.7,.12,.7,black,0,.04,0,car,.04);
 cyl(.007,.011,.62,black,-.95,.84,.25,car,8).rotation.z=.3;mesh(new THREE.SphereGeometry(.03,16,12),mat(0xff3b30),-1.04,1.14,.25,car);
 car.wheels=[];for(const x of[-.8,.82])for(const z of[-.47,.47]){const w=new THREE.Group(),f=Math.sign(z);w.position.set(x,.01,z);
  const tyre=mesh(new THREE.TorusGeometry(.235,.095,24,56),mat(0x111214,{roughness:.85}),0,0,0,w);tyre.scale.z=1.15;
  for(const r of[-.045,0,.045])mesh(new THREE.TorusGeometry(.329,.006,6,56),black,0,0,r,w);
  cyl(.18,.18,.13,mat(0x3a3d44,{metalness:.9,roughness:.35}),0,0,0,w).rotation.x=Math.PI/2;
  mesh(new THREE.TorusGeometry(.17,.018,12,48),chrome,0,0,f*.085,w);
  for(let i=0;i<10;i++){const g=new THREE.Group();g.rotation.z=i*Math.PI/5;rbox(.028,.15,.022,chrome,0,.09,f*.082,g,.008);w.add(g)}
  cyl(.042,.042,.05,chrome,0,0,f*.095,w,24).rotation.x=Math.PI/2;car.add(w);car.wheels.push(w)}
 return car}
export function stage(canvas,cam,tick){
 let r;try{r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true})}catch{canvas.replaceWith(Object.assign(document.createElement('p'),{textContent:'This 3D toy needs WebGL, which this browser has turned off.',className:'muted center'}));return null}
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.95;
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.1,200);camera.position.set(...cam);camera.lookAt(0,0,0);
 scene.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(r),.04).texture;
 const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(4,8,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=4;sun.shadow.bias=-.0005;sun.shadow.normalBias=.02;
 Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9});scene.add(sun,sun.target,new THREE.HemisphereLight(0xffffff,0x444455,.5));
 let visible=true,last=0;new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(canvas);
 r.setAnimationLoop(t=>{if(!visible)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==Math.floor(w*r.getPixelRatio())||canvas.height!==Math.floor(h*r.getPixelRatio())){r.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  const dt=Math.min(.05,(t-last)/1000);last=t;tick&&tick(dt,t/1000,camera);r.render(scene,camera)});
 return {scene,camera,sun}}
