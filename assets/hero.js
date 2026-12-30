/* photo hero: depth that follows the mouse or finger, and a name that scatters as you scroll */
{const hero=$('.photohero'),root=document.documentElement;
const head=()=>root.style.setProperty('--head',$('header').offsetHeight+'px');
const letters=$$('.w i',hero),spread=letters.map((l,i)=>{const row=l.parentElement,n=row.children.length,k=[...row.children].indexOf(l),side=(k-(n-1)/2)/n;
 return{x:side*90+(Math.random()-.5)*20,y:(row.classList.contains('w1')?-1:1)*(8+Math.random()*26),r:side*90+(Math.random()-.5)*50}});
const scroll=()=>{const h=hero.offsetHeight;root.classList.toggle('onhero',scrollY<h-70);if(still)return;
 const p=Math.min(1,Math.max(0,scrollY/(h*.6)));
 letters.forEach((l,i)=>{const s=spread[i];l.style.transform=p?`translate(${s.x*p}vw,${s.y*p}vh) rotate(${s.r*p}deg)`:'';l.style.opacity=1-p*.9});
 $('.cue',hero).style.opacity=Math.max(0,1-p*4)};
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',()=>{head();scroll()});head();scroll();
if(!still){let ax=0,ay=0,x=0,y=0,raf=0;
 const step=()=>{x+=(ax-x)*.08;y+=(ay-y)*.08;hero.style.setProperty('--mx',x.toFixed(4));hero.style.setProperty('--my',y.toFixed(4));
  raf=Math.abs(ax-x)+Math.abs(ay-y)>.001?requestAnimationFrame(step):0};
 const aim=(cx,cy)=>{if(root.classList.contains('booting'))return;ax=cx/innerWidth*2-1;ay=cy/innerHeight*2-1;raf||=requestAnimationFrame(step)},rest=()=>{ax=ay=0;raf||=requestAnimationFrame(step)};
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&scrollY<hero.offsetHeight)aim(e.clientX,e.clientY)},{passive:true});
 /* touch events keep coming while the page scrolls, pointer events don't */
 hero.addEventListener('touchmove',e=>aim(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
 hero.addEventListener('touchend',rest,{passive:true});hero.addEventListener('touchcancel',rest,{passive:true});
 root.addEventListener('mouseleave',rest)}
/* each letter hops on its own when the mouse or finger is on it */
if(!still){const hit=(x,y)=>!root.classList.contains('booting')&&letters.forEach(l=>{const w=l.parentElement.getBoundingClientRect(),
  /* measured from the letter's resting place, so a lifted letter doesn't flicker */
  left=w.left+l.offsetLeft,top=w.top+l.offsetTop,on=x>=left&&x<left+l.offsetWidth&&y>=top+l.offsetHeight*.1&&y<top+l.offsetHeight*.9;
  if(on&&!l.classList.contains('hit'))l.style.setProperty('--tilt',((x-left)/l.offsetWidth<.5?9:-9)+'deg');l.classList.toggle('hit',on)});
 const touch=e=>hit(e.touches[0].clientX,e.touches[0].clientY),off=()=>hit(-1,-1);
 hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')hit(e.clientX,e.clientY)},{passive:true});
 hero.addEventListener('pointerleave',off);
 hero.addEventListener('touchstart',touch,{passive:true});hero.addEventListener('touchmove',touch,{passive:true});
 hero.addEventListener('touchend',()=>setTimeout(off,250),{passive:true});hero.addEventListener('touchcancel',off,{passive:true})}}
