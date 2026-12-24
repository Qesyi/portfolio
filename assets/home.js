/* robot */
const board=$('#board'),prog=$('#program'),say=$('#botsay');let cmds=[],running=false,x,y,d,turn;
for(let i=0;i<25;i++){const c=document.createElement('div');c.className='cell';board.append(c)}
const cells=$$('.cell',board);cells[4].classList.add('goal');const bot=document.createElement('div');bot.className='bot';
function place(){cells[y*5+x].append(bot);bot.style.transform=`rotate(${turn}deg)`}
function reset(){x=0;y=4;d=0;turn=0;place()}
function draw(){prog.innerHTML='';cmds.forEach(c=>{const s=document.createElement('span');s.className='blk';s.textContent=c;prog.append(s)});if(!cmds.length)prog.textContent='Your blocks appear here'}
$$('[data-cmd]').forEach(b=>b.onclick=()=>{if(running||cmds.length>=14)return;cmds.push(b.dataset.cmd);draw()});
$('#clear').onclick=()=>{if(running)return;cmds=[];draw();reset();say.textContent=''};
$('#run').onclick=async()=>{if(running||!cmds.length)return;running=true;reset();say.textContent='Running…';
 for(let i=0;i<cmds.length;i++){$$('.blk',prog).forEach((s,j)=>s.classList.toggle('on',i===j));await new Promise(r=>setTimeout(r,350));
  if(cmds[i]==='Turn left'){d=(d+3)%4;turn-=90}else if(cmds[i]==='Turn right'){d=(d+1)%4;turn+=90}else{x=Math.max(0,Math.min(4,x+[0,1,0,-1][d]));y=Math.max(0,Math.min(4,y+[-1,0,1,0][d]))}place()}
 running=false;if(x===4&&y===0)confetti(board);say.textContent=(x===4&&y===0)?'You reached the star. Class dismissed!':'Not at the star yet. Change your blocks and run again.'};
reset();draw();
/* business card */
const biz=$('#biz'),flip=$('#flip');let flipped=false,rx=0,ry=0;
const paint=()=>biz.style.transform=`rotateX(${rx}deg) rotateY(${ry+(flipped?180:0)}deg)`;
function setFlip(){flipped=!flipped;$('.front',biz).inert=flipped;$('.back',biz).inert=!flipped;flip.setAttribute('aria-pressed',flipped);paint()}
flip.onclick=setFlip;$('.back',biz).inert=true;
biz.onclick=e=>{if(!e.target.closest('a'))setFlip()};
if(!still){biz.onpointermove=e=>{const r=biz.parentElement.getBoundingClientRect();ry=((e.clientX-r.left)/r.width-.5)*18;rx=-((e.clientY-r.top)/r.height-.5)*18;paint()};biz.onpointerleave=()=>{rx=ry=0;paint()}}
