const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement, themeBtn=$('#theme');
function label(){themeBtn.textContent=root.dataset.theme==='dark'?'Light':'Dark';themeBtn.setAttribute('aria-label','Switch to '+themeBtn.textContent.toLowerCase()+' theme')}
label();
themeBtn.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.theme=root.dataset.theme}catch{}label();dispatchEvent(new Event('themechange'))};
/* scroll drift: movement only, never hides content */
if(!still){const els=$$('.drift');const f=()=>els.forEach(e=>{const r=e.parentElement.getBoundingClientRect();const p=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight));e.style.transform=`translateY(${p*30}px) rotate(${p*3}deg)`});addEventListener('scroll',f,{passive:true});f()}
/* tilt */
if(!still)$$('.work').forEach(c=>{c.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect();c.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*8}deg)`};c.onpointerleave=()=>c.style.transform=''});
/* "how it works" stepper */
$$('.flow').forEach(f=>{const b=$$('button',f),out=$('output',f);b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));out.textContent=x.dataset.info})});
