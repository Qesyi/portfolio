/* entrance: laptop on the first visit to home; other page changes slide a cover up over the old page, then off the new one */
(()=>{const root=document.documentElement;
const get=k=>{try{return sessionStorage[k]}catch{}},set=(k,v)=>{try{v===null?sessionStorage.removeItem(k):sessionStorage[k]=v}catch{}};
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!root.animate)return;
let done=null;
const el=(cls,parent,text)=>{const d=document.createElement('div');d.className=cls;if(text)d.textContent=text;parent.append(d);return d};
function start(){const o=el('intro',root);o.setAttribute('aria-hidden','true');root.classList.add('booting');const timers=[];let h1=null;
 done=()=>{timers.forEach(clearTimeout);if(h1)h1.style.visibility='';o.remove();root.classList.remove('booting');removeEventListener('keydown',done);done=null};
 o.addEventListener('pointerdown',()=>done&&done());addEventListener('keydown',done);
 const later=(f,ms)=>timers.push(setTimeout(()=>{try{f()}catch{done&&done()}},ms));
 const painted=f=>requestAnimationFrame(()=>requestAnimationFrame(()=>o.isConnected&&f()));
 return{o,later,painted,hide:e=>{h1=e;e.style.visibility='hidden'}}}
const word=(o,text,write)=>{o.classList.add('boot');const w=el('word',o,text);if(write)w.animate([{clipPath:'inset(-20% 100% -20% 0)'},{clipPath:'inset(-20% -5% -20% 0)'}],{duration:320,easing:'ease-out',fill:'both'})};
const slide=(o,from,to,duration)=>o.animate([{transform:from},{transform:to}],{duration,easing:'cubic-bezier(.7,0,.25,1)',fill:'forwards'});
const names={'':'Home','index.html':'Home','about.html':'About','chat.html':'BorakApaNi?!','hands.html':'Hands of Doom','nomster.html':'Nomster','recipes.html':'Есть Что Есть'};
const label=(page,hash)=>page==='Home'?({'#work':'Work','#contact':'Contact'}[hash]||page):page
/* covered: the old page already slid the cover into place, so don't write the name twice */
function boot(covered){const{o,later,painted}=start();word(o,label(root.dataset.page,location.hash),!covered);
 const lift=()=>{slide(o,'none','translateY(-100%)',450);later(()=>done(),470)};
 const ready=()=>painted(()=>later(lift,covered?140:420));
 document.readyState==='loading'?addEventListener('DOMContentLoaded',ready,{once:true}):ready();
 later(()=>done(),4000)}
function laptop(){const{o,later,painted,hide}=start();o.classList.add('open');
 const page=el('ipage',o),mac=el('imac',o),lid=el('ilid',mac),screen=el('iscreen',lid);el('ibase',mac);const name=el('iname',o,'Ameer Aqasyah.');
 painted(()=>{
 lid.animate([{transform:'rotateX(-88deg)'},{transform:'rotateX(0deg)'}],{duration:1300,delay:400,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'});
 screen.animate([{opacity:0},{opacity:1}],{duration:450,delay:1500,fill:'both'});
 /* where the name sits while it is still on the laptop screen */
 const small=()=>{const s=screen.getBoundingClientRect(),n=name.getBoundingClientRect(),r=document.createRange();r.selectNodeContents(name);const t=r.getBoundingClientRect();
  return{s,t:`translate(${s.left+s.width/2-n.left-n.width/2}px,${s.top+s.height/2-n.top-n.height/2}px) scale(${Math.min(1,s.width*.82/t.width)})`}};
 name.style.opacity=0;
 later(()=>{const a=small();name.style.transform=a.t;name.style.opacity=1;name.animate([{opacity:0},{opacity:1}],{duration:500})},1700);
 const zoom=()=>{const h=document.querySelector('#main h1');if(!h)return later(zoom,60);
  scrollTo({top:0,behavior:'instant'});hide(h);
  const c=getComputedStyle(h),r=h.getBoundingClientRect();
  Object.assign(name.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',font:c.font,letterSpacing:c.letterSpacing,transform:'none'});
  const a=small(),s=a.s,ease={duration:1200,easing:'cubic-bezier(.65,0,.25,1)',fill:'both'};
  name.animate([{transform:a.t},{transform:'none'}],ease);
  page.animate([{opacity:1,clipPath:`inset(${s.top}px ${innerWidth-s.right}px ${innerHeight-s.bottom}px ${s.left}px round 6px)`},{opacity:1,clipPath:'inset(0px 0px 0px 0px round 0px)'}],ease);
  const m=mac.getBoundingClientRect();mac.style.transformOrigin=`${s.left+s.width/2-m.left}px ${s.top+s.height/2-m.top}px`;
  mac.animate([{transform:'none'},{transform:`scale(${Math.max(innerWidth/s.width,innerHeight/s.height)*1.1})`}],ease);
  later(()=>{o.style.background='transparent';mac.remove();page.animate([{opacity:1},{opacity:0}],{duration:450,fill:'forwards'})},1200);
  later(()=>done(),1660)};
 later(zoom,2300);later(()=>done&&done(),8000)})}

const fade=()=>root.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});
function run(){if(done)done();
 const grown=get('grow'),covered=get('covered');set('grow',null);set('covered',null);
 if(grown&&'onpageswap' in window)return;
 if(performance.getEntriesByType('navigation')[0]?.type==='back_forward')return fade();
 if(root.dataset.page==='Home'&&!location.hash&&!get('laptop')){set('laptop','1');laptop()}else boot(covered)}
/* leaving: slide the cover up over this page, then go */
let leaving=null;
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
 const url=new URL(a.href,location.href),file=u=>u.pathname.split('/').pop().replace('index.html','');
 const page=names[file(url)];
 if(url.origin!==location.origin||!page||file(url)===file(location))return;
 if('onpageswap' in window&&a.closest('.projlist,.appbar'))return;
 e.preventDefault();if(leaving)return;
 leaving=el('intro',root);leaving.setAttribute('aria-hidden','true');word(leaving,label(page,url.hash),true);
 slide(leaving,'translateY(100%)','none',380);
 setTimeout(()=>{set('covered','1');location.href=url.href},420)});
/* the cover replaces the page-grow transition, so don't run both */
addEventListener('pagereveal',e=>{if(e.viewTransition&&done){e.viewTransition.ready.catch(()=>{});e.viewTransition.skipTransition()}});
/* Back and Forward just fade, and must not keep the cover we left with */
addEventListener('pageshow',e=>{if(!e.persisted)return;if(done)done();if(leaving){leaving.remove();leaving=null}set('covered',null);set('grow',null);fade()});
run()})();
