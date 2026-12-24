{const device=$('#device'),homescreen=$('#homescreen');let openApp=null,from=null;
function open(btn){const app=$('#app-'+btn.dataset.app),r=btn.getBoundingClientRect(),s=$('.screen').getBoundingClientRect();
 app.style.transformOrigin=`${r.left-s.left+r.width/2}px ${r.top-s.top+r.height/2}px`;app.inert=false;app.scrollTop=0;app.classList.add('open');homescreen.inert=true;device.style.transform='';openApp=app;from=btn;$('.close',app).focus({preventScroll:true})}
function close(){if(!openApp)return;openApp.classList.remove('open');openApp.inert=true;homescreen.inert=false;from.focus({preventScroll:true});openApp=null}
$$('.appbtn').forEach(b=>b.onclick=()=>open(b));$$('.app .close').forEach(b=>b.onclick=close);
device.onkeydown=e=>{if(e.key==='Escape')close()};
if(!still){const wrap=device.parentElement;wrap.onpointermove=e=>{if(openApp||e.pointerType!=='mouse')return;const r=wrap.getBoundingClientRect();device.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*22}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*12}deg)`};wrap.onpointerleave=()=>device.style.transform=''}}
