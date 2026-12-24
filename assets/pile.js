{const pile=$('#pile'),cards=$$('figure',pile),count=$('#count'),restart=$('#restart'),n=cards.length;
const fan=['rotate(-1.5deg)','translate(16px,8px) rotate(5deg)','translate(-16px,-4px) rotate(-6deg)','translate(10px,-14px) rotate(8deg)','translate(-9px,-18px) rotate(-10deg)'];
let order=cards.map((_,i)=>i),busy=false,drag=null;
function lay(){order.forEach((c,d)=>{const el=cards[c];el.style.zIndex=n-d;el.style.transform=fan[d];el.setAttribute('aria-hidden',d?'true':'false')});count.textContent=`${order[0]+1} / ${n}`;restart.style.visibility=order[0]?'visible':'hidden'}
/* fly off the way it was pushed, then slide in at the back of the stack */
function fling(dir,from){if(busy)return;const el=cards[order[0]];order.push(order.shift());
 if(still||!el.animate){lay();return}busy=true;const start=from||fan[0],out=`translate(${dir*125}%,-30px) rotate(${dir*28}deg)`;
 el.animate([{transform:start},{transform:out}],{duration:260,easing:'cubic-bezier(.3,.6,.6,1)',fill:'forwards'}).onfinish=e=>{lay();e.target.cancel();
  el.animate([{transform:out},{transform:fan[n-1]}],{duration:320,easing:'cubic-bezier(.2,.8,.3,1.15)'}).onfinish=()=>busy=false}}
pile.onpointerdown=e=>{if(busy)return;drag={x:e.clientX,y:e.clientY,dx:0,t:null};pile.setPointerCapture(e.pointerId)};
pile.onpointermove=e=>{if(!drag)return;drag.dx=e.clientX-drag.x;const el=cards[order[0]];el.style.transition='none';drag.t=`translate(${drag.dx}px,0) rotate(${drag.dx/14}deg)`;el.style.transform=drag.t};
pile.onpointerup=e=>{if(!drag)return;const{dx,t,y}=drag;drag=null;cards.forEach(c=>c.style.transition='');
 if(Math.abs(dx)>60)fling(Math.sign(dx),t);else if(Math.abs(dx)<8&&Math.abs(e.clientY-y)<8){const r=pile.getBoundingClientRect();fling(e.clientX<r.left+r.width/2?-1:1)}else lay()};
pile.onpointercancel=()=>{drag=null;cards.forEach(c=>c.style.transition='');lay()};
pile.onkeydown=e=>{const d={Enter:1,' ':1,ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();fling(d)}};
restart.onclick=()=>{if(busy)return;order=cards.map((_,i)=>i);lay();pile.focus({preventScroll:true});
 if(!still)cards.forEach((c,i)=>c.animate&&c.animate([{transform:`translate(${i%2?70:-70}%,0) rotate(${i%2?18:-18}deg)`},{transform:fan[i]}],{duration:420,delay:(n-1-i)*80,fill:'backwards',easing:'cubic-bezier(.2,.8,.3,1.2)'}))};
lay()}
