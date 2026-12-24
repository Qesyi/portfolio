/* secret message */
if($('#msgs')){const msgs=[{from:'You',text:'Lunch at 1?',hide:[]},{from:'You',text:'Surprise cake for Ben at 4. Shh.',hide:['Ben']}];let who='You';
 const show=()=>{const box=$('#msgs');box.innerHTML='';const v=msgs.filter(m=>!m.hide.includes(who));v.forEach(m=>{const d=document.createElement('div');d.className='msg'+(m.hide.length&&who==='You'?' secret':'');d.textContent=`${m.from}: ${m.text}`+(m.hide.length&&who==='You'?` (hidden from ${m.hide.join(', ')})`:'');box.append(d)});$('#seen').textContent=`Viewing as ${who}: ${v.length} of ${msgs.length} messages.`};
 $$('[data-view]').forEach(b=>b.onclick=()=>{who=b.dataset.view;if(who==='Ben')$('#nudge').hidden=true;$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x===b));show()});
 $('#send').onsubmit=e=>{e.preventDefault();const t=$('#text').value.trim();if(!t)return;msgs.push({from:'You',text:t,hide:$$('[name=hide]:checked').map(i=>i.value)});$('#text').value='';show()};show()}
/* swipe */
if($('#deck')){const places=[['Noodle Corner','Sample: noodles','#c2410c',true],['Green Bowl','Sample: salads','#15803d',false],['Nasi House','Sample: Malaysian','#b91c1c',true],['Pizza Yard','Sample: pizza','#7e22ce',false],['Sushi Stop','Sample: Japanese','#1d4ed8',true]];let i=0;
 const deck=$('#deck'),out=$('#match'),yes=$('#yes'),no=$('#no'),again=$('#again');
 const card=()=>{deck.innerHTML='';const p=places[i];const d=document.createElement('div');d.className='food';if(!p){d.style.background='#444';d.textContent='No more places. Start again.';yes.disabled=no.disabled=true}else{d.style.background=p[2];d.innerHTML=`<h3>${p[0]}</h3><div>${p[1]}</div>`;let sx=null,dx=0;d.onpointerdown=e=>{sx=e.clientX;dx=0;d.setPointerCapture(e.pointerId)};d.onpointermove=e=>{if(sx===null)return;dx=e.clientX-sx;d.style.transform=`translateX(${dx}px) rotate(${dx/15}deg)`};d.onpointerup=d.onpointercancel=()=>{sx=null;if(Math.abs(dx)>80)vote(dx>0);else d.style.transform=''}}deck.append(d)};
 const vote=like=>{const p=places[i];if(!p||yes.disabled)return;if(like&&p[3]){out.textContent=`It's a match: ${p[0]}! Your pretend partner said yes too.`;yes.disabled=no.disabled=true;confetti(deck);again.focus();return}out.textContent=like?`You liked ${p[0]}, your partner passed.`:`You passed on ${p[0]}.`;i++;card()};
 yes.onclick=()=>vote(true);no.onclick=()=>vote(false);again.onclick=()=>{i=0;yes.disabled=no.disabled=false;out.textContent='';card()};card()}
/* detection */
if($('#counter')){const items={Tomato:'width:64px;height:60px;border-radius:50%;background:#e5383b',Egg:'width:46px;height:60px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#fff3dc',Capsicum:'width:58px;height:66px;border-radius:40% 40% 46% 46%;background:#2b9348',Onion:'width:62px;height:58px;border-radius:50%;background:#9d4edd',Carrot:'width:28px;height:76px;border-radius:8px 8px 50% 50%;background:#f77f00;transform:rotate(35deg)',Cheese:'width:66px;height:46px;border-radius:6px;background:#ffd60a'};
 const ideas=[['Tomato omelette',['Tomato','Egg']],['Shakshuka',['Tomato','Egg','Onion','Capsicum']],['Carrot and onion soup',['Carrot','Onion']],['Cheese omelette',['Egg','Cheese']],['Stuffed capsicum',['Capsicum','Cheese','Onion']]];
 const on=new Set(['Tomato','Egg']),counter=$('#counter'),res=$('#recipes');
 const show=()=>{counter.innerHTML='';on.forEach(n=>{const d=document.createElement('div');d.className='item';d.dataset.name=n;d.innerHTML=`<i style="${items[n]}" role="img" aria-label="${n}"></i>`;counter.append(d)});res.textContent=''};
 $$('[data-food]').forEach(b=>{b.setAttribute('aria-pressed',on.has(b.dataset.food));b.onclick=()=>{const n=b.dataset.food;on.has(n)?on.delete(n):on.add(n);b.setAttribute('aria-pressed',on.has(n));show()}});
 $('#detect').onclick=()=>{$$('.item',counter).forEach(d=>d.classList.add('hit'));const m=ideas.filter(r=>r[1].every(x=>on.has(x))).map(r=>r[0]);res.textContent=m.length?`Ideas: ${m.join(', ')}.`:'No sample recipe for that mix. Add an ingredient.'};show()}
/* slice the building */
if($('#slice')){const cv=$('#slice'),x=cv.getContext('2d'),say=$('#doom'),W=54,H=30,COLS=8,ROWS=11,X0=(600-W*COLS)/2,FLOOR=430,cols=['#c2410c','#b45309','#9a3412'];
 let bricks=[],trail=[],last=null,raf=0;
 const build=()=>{bricks=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)bricks.push({c,r,x:X0+c*W,y:FLOOR-(r+1)*H,vx:0,vy:0,a:0,va:0,free:false});trail=[];say.textContent='';run()};
 const draw=()=>{x.clearRect(0,0,600,450);const g=x.createLinearGradient(0,0,0,450);g.addColorStop(0,'#2b1a5c');g.addColorStop(1,'#d9774f');x.fillStyle=g;x.fillRect(0,0,600,450);x.fillStyle='#2a1710';x.fillRect(0,FLOOR,600,20);
  for(const b of bricks){x.save();x.translate(b.x+W/2,b.y+H/2);x.rotate(b.a);x.fillStyle=cols[(b.c+b.r*2)%3];x.fillRect(-W/2+1,-H/2+1,W-2,H-2);if((b.c+b.r)%2===0){x.fillStyle='#ffd58a';x.fillRect(-9,-8,18,16)}x.restore()}
  if(trail.length>1){x.strokeStyle='#8be9ff';x.lineWidth=5;x.lineCap='round';x.beginPath();trail.forEach((p,i)=>i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y));x.stroke()}};
 const tick=()=>{let moving=false;for(const b of bricks){if(!b.free)continue;b.vy+=.6;b.x+=b.vx;b.y+=b.vy;b.a+=b.va;if(b.y>FLOOR-H){b.y=FLOOR-H;b.vy*=-.3;b.vx*=.82;b.va*=.6;if(Math.abs(b.vy)<1.4)b.vy=0}if(Math.abs(b.vx)>.1||b.vy!==0||b.y<FLOOR-H)moving=true}
  if(trail.length&&!last)trail.shift();draw();raf=moving||trail.length?requestAnimationFrame(tick):0};
 const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 const loose=(b,push)=>{if(b.free)return;b.free=true;if(!still){b.vx=push+(Math.random()-.5)*3;b.vy=-Math.random()*4;b.va=(Math.random()-.5)*.25}};
 /* anything above a cut brick in the same column has lost its support */
 const cut=(p,q)=>{const push=Math.sign(q.x-p.x)*3,n=Math.ceil(Math.hypot(q.x-p.x,q.y-p.y)/6)||1;for(let i=0;i<=n;i++){const px=p.x+(q.x-p.x)*i/n,py=p.y+(q.y-p.y)*i/n;for(const b of bricks)if(!b.free&&px>b.x&&px<b.x+W&&py>b.y&&py<b.y+H)for(const u of bricks)if(u.c===b.c&&u.r>=b.r)loose(u,push)}
  const down=bricks.filter(b=>b.free).length;if(down===bricks.length&&say.textContent!=='Town flattened.')confetti(cv);if(down)say.textContent=down===bricks.length?'Town flattened.':`${down} of ${bricks.length} bricks down.`;run()};
 const at=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*450/r.height}};
 cv.onpointerdown=e=>{last=at(e);trail=[last];cv.setPointerCapture(e.pointerId);run()};
 cv.onpointermove=e=>{if(!last)return;const p=at(e);cut(last,p);last=p;trail.push(p);if(trail.length>12)trail.shift()};
 cv.onpointerup=cv.onpointercancel=()=>{last=null;run()};
 $('#slicebtn').onclick=()=>{const top=bricks.filter(b=>!b.free);if(!top.length)return;const y=FLOOR-H*(Math.max(...top.map(b=>b.r))*(.3+Math.random()*.4)+.5),p={x:X0-20,y:y+20},q={x:600-X0+20,y:y-20};trail=[p,q];cut(p,q)};
 $('#rebuild').onclick=build;build()}
/* laptop lid opens by itself once it is in view, then stays open */
if($('.mac')&&!still&&'IntersectionObserver' in window){const m=$('.mac');m.classList.add('closed');const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();setTimeout(()=>m.classList.remove('closed'),700)}},{threshold:.7});io.observe(m)}
