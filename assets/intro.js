/* entrance: laptop on the first visit to home; other page changes slide a cover up over the old page, then off the new one */
(()=>{const root=document.documentElement;
const get=k=>{try{return sessionStorage[k]}catch{}},set=(k,v)=>{try{v===null?sessionStorage.removeItem(k):sessionStorage[k]=v}catch{}};
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!root.animate)return;
let done=null;
const el=(cls,parent,text)=>{const d=document.createElement('div');d.className=cls;if(text)d.textContent=text;parent.append(d);return d};
function start(){const o=el('intro',root);o.setAttribute('aria-hidden','true');root.classList.add('booting');const timers=[],undo=[];
 done=()=>{timers.forEach(clearTimeout);undo.forEach(f=>f());o.remove();root.classList.remove('booting');removeEventListener('keydown',done);done=null};
 o.addEventListener('pointerdown',()=>done&&done());addEventListener('keydown',done);
 o.addEventListener('wheel',e=>e.preventDefault(),{passive:false});
 const later=(f,ms)=>timers.push(setTimeout(()=>{try{f()}catch{done&&done()}},ms));
 const painted=f=>requestAnimationFrame(()=>requestAnimationFrame(()=>o.isConnected&&f()));
 return{o,later,painted,undo}}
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
/* The device screen is a window onto the real hero, shrunk to fit. Zooming widens the window and grows
   the hero back to full size together, so nothing is swapped at the end.
   Phones get a phone with a lock screen; everything else gets a laptop. */
function lockScreen(screen,undo){const lock=el('boot-lock',screen);el('boot-bg',lock);
 const day=el('boot-day',lock),time=el('boot-time',lock);el('boot-hint',lock).textContent='Swipe up to open';
 const tick=()=>{const d=new Date();day.textContent=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  time.textContent=new Intl.DateTimeFormat([],{hour:'numeric',minute:'2-digit'}).formatToParts(d).filter(p=>p.type!=='dayPeriod').map(p=>p.value).join('').trim()};
 tick();const id=setInterval(tick,1000);undo.push(()=>clearInterval(id));return lock}
function laptop(){const{o,later,painted,undo}=start();o.classList.add('open');
 const phone=innerWidth<=600&&innerHeight>innerWidth;
 const panels=[0,1,2,3].map(()=>el('ipanel',o)),shutter=el('ishutter',o),mac=el(phone?'boot-phone':'imac',o),lid=phone?mac:el('ilid',mac),screen=el('iscreen',lid);
 const extra=el(phone?'boot-island':'ibase',mac),lock=phone&&lockScreen(screen,undo);
 const play=()=>painted(()=>{
  const hero=document.querySelector('.photohero');if(!hero)return done();
  scrollTo({top:0,behavior:'instant'});
  const W=o.clientWidth,H=o.clientHeight;
  if(phone){const r=hero.getBoundingClientRect(),w=Math.min(200,W*.54);screen.style.width=w+'px';screen.style.height=w*r.height/r.width+'px'}
  const s=screen.getBoundingClientRect(),m=mac.getBoundingClientRect(),h=hero.getBoundingClientRect();
  const k=Math.max(s.width/h.width,s.height/h.height),/* a phone screen is tall and the laptop's is wide, so frame "AMEER" and the face there */
   focus=!phone&&H>W?.32:.5,
   mini=`translate(${s.left+s.width/2-h.left-h.width/2}px,${s.top+s.height/2-h.top-h.height/2-k*(focus-.5)*h.height}px) scale(${k})`;
  hero.style.transform=mini;undo.push(()=>hero.style.transform='');
  const box=(d,x,y,w,t)=>Object.assign(d.style,{left:x+'px',top:y+'px',width:w+'px',height:t+'px'});
  /* four black panels around the window, plus a shutter over it until the lid is open */
  box(panels[0],-1,s.top-H-1,W+2,H+1);box(panels[1],-1,s.bottom,W+2,H+1);box(panels[2],s.left-W-1,-1,W+1,H+2);box(panels[3],s.right,-1,W+1,H+2);
  box(shutter,s.left-1,s.top-1,s.width+2,s.height+2);o.style.background='transparent';mac.style.visibility='visible';
  if(phone){mac.animate([{transform:'translateY(60px)',opacity:0},{transform:'none',opacity:1}],{duration:600,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});
   lock.animate([{opacity:0},{opacity:1}],{duration:400,delay:500,fill:'backwards'});
   /* the lock screen covers the window until the swipe, so the hero can be uncovered behind it */
   later(()=>{shutter.style.background=screen.style.background='transparent'},1800);
   lock.animate([{transform:'translateY(0)'},{transform:'translateY(-101%)'}],{duration:600,delay:1900,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'})}
  else{lid.animate([{transform:'rotateX(-88deg)'},{transform:'rotateX(0deg)'}],{duration:1300,delay:300,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'});
   [shutter,screen].forEach(d=>d.animate([{backgroundColor:'#000'},{backgroundColor:'rgba(0,0,0,0)'}],{duration:500,delay:1500,fill:'both'}))}
  later(()=>{const ease={duration:1300,easing:'cubic-bezier(.65,0,.25,1)',fill:'both'};
   const grow=hero.animate([{transform:mini},{transform:'none'}],ease);undo.push(()=>grow.cancel());
   [`0,${-s.top}px`,`0,${H-s.bottom}px`,`${-s.left}px,0`,`${W-s.right}px,0`].forEach((to,i)=>panels[i].animate([{transform:'translate(0,0)'},{transform:`translate(${to})`}],ease));
   const sx=W/s.width,sy=H/s.height;mac.style.transformOrigin='0 0';
   mac.animate([{transform:'translate(0px,0px) scale(1,1)'},{transform:`translate(${-(m.left+sx*(s.left-m.left))}px,${-(m.top+sy*(s.top-m.top))}px) scale(${sx},${sy})`}],ease);
   /* square off the phone's corners as it grows, so they don't vanish with a pop at the end */
   if(phone){mac.animate([{borderRadius:'38px'},{borderRadius:'0px'}],ease);extra.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'})}
   later(()=>done(),1340)},phone?2600:2500);
  later(()=>done&&done(),7000)});
 /* wait for the photo and font, so nothing pops in or stutters mid-animation */
 const ready=()=>{const wait=[...document.querySelectorAll('.photohero img')].map(i=>i.decode().catch(()=>{}));if(document.fonts)wait.push(document.fonts.ready);
  Promise.race([Promise.all(wait),new Promise(r=>setTimeout(r,2500))]).then(()=>o.isConnected&&play())};
 document.readyState==='loading'?addEventListener('DOMContentLoaded',ready,{once:true}):ready();
 later(()=>done&&done(),10000)}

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
