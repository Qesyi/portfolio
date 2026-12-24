const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement, themeBtn=$('#theme');
function label(){themeBtn.textContent=root.dataset.theme==='dark'?'Light':'Dark';themeBtn.setAttribute('aria-label','Switch to '+themeBtn.textContent.toLowerCase()+' theme')}
label();
const swap=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.theme=root.dataset.theme}catch{}label();dispatchEvent(new Event('themechange'))};
/* theme spreads in a circle from the button */
themeBtn.onclick=()=>{if(still||!document.startViewTransition)return swap();const r=themeBtn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 root.style.setProperty('--x',x+'px');root.style.setProperty('--y',y+'px');root.style.setProperty('--r',Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+'px');
 root.classList.add('theming');document.startViewTransition(swap).finished.finally(()=>root.classList.remove('theming'))};
/* iOS only shows :active when a touch listener exists */
addEventListener('touchstart',()=>{},{passive:true});
/* nav pill glides to the hovered link, else to where you are */
{const nav=$('header nav'),links=$$('a:not(.name)',nav),pill=document.createElement('i');pill.className='navpill';pill.setAttribute('aria-hidden','true');nav.prepend(pill);let over=null;
 const here=()=>{if($('.proj'))return links[0];if(location.pathname.endsWith('about.html'))return links[1];const mid=innerHeight/2,at=s=>{const e=$(s);if(!e)return false;const r=e.getBoundingClientRect();return r.top<mid&&r.bottom>mid};return at('#contact')?links[2]:at('#work')?links[0]:null};
 const move=()=>{const cur=here();links.forEach(a=>a===cur?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));const t=over||cur;pill.style.opacity=t?1:0;if(t){pill.style.width=t.offsetWidth+'px';pill.style.translate=t.offsetLeft+'px'}};
 links.forEach(a=>{a.onpointerenter=a.onfocus=()=>{over=a;move()};a.onpointerleave=a.onblur=()=>{over=null;move()}});
 addEventListener('scroll',move,{passive:true});addEventListener('resize',move);move()}
/* scroll drift: movement only, never hides content */
if(!still){const els=$$('.drift');const f=()=>els.forEach(e=>{const r=e.parentElement.getBoundingClientRect();const p=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight));e.style.transform=`translateY(${p*30}px) rotate(${p*3}deg)`});addEventListener('scroll',f,{passive:true});f()}
/* tilt */
if(!still)$$('.work').forEach(c=>{c.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect();c.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*8}deg)`};c.onpointerleave=()=>c.style.transform=''});
/* "how it works" stepper */
$$('.flow').forEach(f=>{const b=$$('button',f),out=$('output',f),fill=$('.line i',f);b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>{y.setAttribute('aria-pressed',y===x);y.classList.toggle('done',j<=i)});fill.style.width=i/(b.length-1)*100+'%';out.textContent=x.dataset.info})});
/* confetti bursts out of whatever you won with */
function confetti(el){if(still||!el.animate)return;const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,cols=['#0a84ff','#ff9f0a','#30d158','#ff375f','#bf5af2'];
 for(let i=0;i<44;i++){const p=document.createElement('i');p.className='confetti';p.setAttribute('aria-hidden','true');p.style.cssText=`left:${cx}px;top:${cy}px;background:${cols[i%5]}`;document.body.append(p);
  const x=(Math.random()-.5)*Math.min(360,innerWidth),y=-60-Math.random()*110;
  p.animate([{transform:'none',opacity:1},{transform:`translate(${x*.7}px,${y}px) rotate(220deg)`,opacity:1,offset:.4},{transform:`translate(${x}px,${y+220}px) rotate(560deg)`,opacity:0}],{duration:1000+Math.random()*600,easing:'ease-out',fill:'forwards'}).onfinish=()=>p.remove()}}
/* numbers count up the first time they are seen */
if(!still&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,end=+el.dataset.count,dp=+(el.dataset.dp||0),suf=el.dataset.suffix||'',a=performance.now();
 const step=n=>{const k=Math.max(0,Math.min(1,(n-a)/1400)),v=end*(1-Math.pow(1-k,3));el.textContent=v.toLocaleString('en-US',{minimumFractionDigits:dp,maximumFractionDigits:dp})+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.8});$$('[data-count]').forEach(e=>io.observe(e))}
