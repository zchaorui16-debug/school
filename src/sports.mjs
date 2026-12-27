// A separate 120 Hz simulation; the campus renderer sleeps while this court is open.
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
export function courts(reward){
 const el=document.getElementById('arena'),cv=el.querySelector('canvas'),c=cv.getContext('2d',{alpha:false})
 let W,H,k,kind,frame,last,lag,t,score,shots,streak,hint,next,drag,ball,aim,px,ai,hoop,serve,side,flash
 const pi=Math.PI
 function fit(){
  W=cv.clientWidth;H=cv.clientHeight;k=Math.min(2,devicePixelRatio,1350/Math.max(W,H))
  cv.width=Math.round(W*k);cv.height=Math.round(H*k);c.setTransform(k,0,0,k,0,0)
 }
 function point(e){
  const b=cv.getBoundingClientRect()
  return document.body.classList.contains('turned')?[(e.clientY-b.top)/b.height,1-(e.clientX-b.left)/b.width]:[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]
 }
 function start(n){
  kind=n;el.hidden=false;fit();last=performance.now();lag=t=score=shots=streak=next=0
  drag=aim=ball=null;px=ai=.5;hoop=.5;serve=true;flash=''
  hint=['左右滑动球拍接球 · 轻触发球','从球向球门滑动射门 · 避开门将','从球向篮筐滑动投篮 · 对准虚线'][n]
  el.querySelector('b').textContent=['乒乓球 · 先得 7 分','足球 · 点球挑战','篮球 · 定点投篮'][n]
  frame=requestAnimationFrame(loop)
 }
 function close(){cancelAnimationFrame(frame);el.hidden=true;drag=null}
 el.querySelector('button').onclick=close
 addEventListener('resize',()=>{if(!el.hidden)fit()})
 function begin(e){
  if(drag!==null||t<next)return
  cv.setPointerCapture(e.pointerId);drag=e.pointerId
  const [x,y]=point(e)
  if(!kind){
   if(serve){if(score>=7||shots>=7)score=shots=0;ball={x:.5,z:0,v:.91,u:(Math.random()-.5)*.34};serve=false;flash=''}
   px=clamp(x,.1,.9)
  }else{
   if(ball){drag=null;return}
   aim={x,y,tx:.5,ty:.82}
  }
 }
 function move(e){
  if(e.pointerId!==drag)return
  const [x,y]=point(e)
  if(!kind)px=clamp(x,.09,.91)
  else if(aim){aim.tx=clamp(.5+x-aim.x,.02,.98);aim.ty=clamp(.82+y-aim.y,.06,.86)}
 }
 cv.onpointerdown=begin;cv.onpointermove=move
 cv.onlostpointercapture=cv.onpointercancel=e=>{if(drag===e.pointerId){drag=aim=null}}
 cv.onpointerup=e=>{
  if(e.pointerId!==drag)return
  move(e);drag=null
  if(!aim)return
  if(aim.ty<.70){
   shots++;flash=''
   ball={x:aim.tx,y:aim.ty,age:0,duration:kind===1?.52:.83}
  }
  aim=null
 }
 function finish(win,message){
  if(win){score++;streak++;reward(1)}else{streak=0;if(!kind)shots++}
  flash=message+(win?'  +1 币':'');next=t+.76;ball=null;serve=true
  if(!kind&&(score>=7||shots>=7))flash=(score>=7?'本局获胜':'本局结束')+' · 点按再来'
  if(kind===2)hoop=.24+Math.random()*.52
 }
 function update(dt){
  t+=dt
  if(kind===1)ai=.5+.244*Math.sin(2.58*t)
  if(!ball)return
  if(!kind){
   const b=ball
   b.z+=dt*b.v;b.x+=dt*b.u
   const edge=.055+.128*clamp(b.z,0,1)
   if(b.x<edge||b.x>1-edge){b.u=(b.x<edge?1:-1)*Math.max(.24,Math.abs(b.u));b.x=clamp(b.x,edge,1-edge)}
   ai+=clamp(b.x-ai,-dt*.56,dt*.56)
   if(b.z>=1||b.z<=0){
    const far=b.z>=1,err=b.x-(far?ai:px)
    if(Math.abs(err)>(far?.115:.138))return finish(far,far?'得分！':'没接到')
    b.z=far?1:0;b.v=(far?-1:1)*Math.min(2.08,Math.abs(b.v)+.085)
    b.u=far?(.13+Math.random()*.74-b.x)*Math.abs(b.v):clamp(err*9.2,-1.25,1.25)
   }
  }else{
   ball.age+=dt
   if(ball.age<ball.duration)return
   if(kind===1){
    const goal=ball.x>.14&&ball.x<.86&&ball.y>.215&&ball.y<.526
    const save=Math.abs(ball.x-ai)<.095&&ball.y>.28
    finish(goal&&!save,!goal?'偏出球门':save?'被门将扑出':'进球！')
   }else{
    const hit=Math.hypot((ball.x-hoop)*W,(ball.y-.35)*H)<Math.min(W*.095,H*.088)
    finish(hit,hit?'空心入网！':'差一点')
   }
  }
 }
 function line(color,width,...a){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(a[0]*W,a[1]*H)
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i]*W,a[i+1]*H)
  c.stroke()
 }
 function rect(color,x,y,w,h){c.fillStyle=color;c.fillRect(x*W,y*H,w*W,h*H)}
 function oval(color,x,y,rx,ry=rx){c.fillStyle=color;c.beginPath();c.ellipse(x*W,y*H,rx,ry,0,0,2*pi);c.fill()}
 function drawBall(x,y,r){
  c.save();c.translate(x*W,y*H);c.beginPath();c.arc(0,0,r,0,pi*2);c.clip()
  const g=c.createRadialGradient(-r*.4,-r*.45,0,0,0,r);g.addColorStop(0,kind===2?'#ffcf6a':'#fff');g.addColorStop(1,kind===2?'#da501d':kind?'#abbfd2':'#ffad34')
  c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.rotate((ball?.age||0)*7)
  if(kind===1)for(let i=0;i<6;i++){c.rotate(pi*.4);c.fillStyle='#1f3146';c.beginPath();for(let j=0;j<5;j++)c.lineTo(.34*r*Math.cos(j*1.257),(i?.94:0)*r+.34*r*Math.sin(j*1.257));c.fill()}
  if(kind===2){c.strokeStyle='#63311e';c.lineWidth=r*.085;for(let i=0;i<2;i++){c.rotate(pi/2);c.beginPath();c.moveTo(0,-r);c.lineTo(0,r);c.stroke();for(const s of [-1,1]){c.beginPath();c.arc(s*r*1.28,0,r*.88,0,pi*2);c.stroke()}}}
  c.restore()
 }
 function draw(){
  const m=Math.min(W,H),white='#f2ffff',gold='#ffdb82'
  const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,kind?'#10345a':'#092b37');bg.addColorStop(1,kind?'#83c4db':'#246468');c.fillStyle=bg;c.fillRect(0,0,W,H)
  if(!kind){
   line('#defff8',3,.18,.19,.82,.19,.98,.87,.02,.87,.18,.19);c.fillStyle='#117b92';c.fill()
   line('#ffffffaa',2,.5,.19,.5,.87)
   rect('#082435bc',.09,.47,.82,.078);for(let i=0;i<=68;i++)rect('#ffffff48',.09+i*.012,.47,.001,.079)
   line(white,3,.09,.47,.91,.47)
   function bat(x,y,col,s){line('#ffcb80',m*.028,x,y,x,y+.09*s);oval('#10313a',x,y+.008,W*.104,m*.042);oval(col,x,y,W*.098,m*.037)}
   bat(ai,.18,'#ec5e51',-1);bat(px,.83,'#8dffcc',1)
   const z=ball?.z||0,x=ball?.x??px,y=.81-.60*z
   oval('#07242f88',x,y,m*.028,m*.009);drawBall(x,y-.018-.07*Math.abs(Math.sin(pi*z*2)),m*(.029-z*.009))
  }else{
   for(let i=0;i<23;i++)rect('#24495d',i/22,.29+.045*Math.sin(i*4),.05,.31)
   for(let i=0;i<12;i++)rect(kind===1?(i%2?'#33865b':'#3b9361'):(i%2?'#b57748':'#c68854'),i/12,.47,1/12+.001,.53)
   if(kind===1){
    for(let i=0;i<=26;i++)line('#ffffff55',1,.14+.72*i/26,.215,.14+.72*i/26,.526)
    for(let i=0;i<10;i++)line('#ffffff66',1,.14,.215+.034*i,.86,.215+.034*i)
    line(white,5,.14,.526,.14,.215,.86,.215,.86,.526)
    line(white,2,.01,.53,.99,.53);line(white,2,.19,.53,.08,.71,.92,.71,.81,.53)
    for(const d of [-1,1]){line('#132841',m*.025,ai,.431,ai+d*.044,.518);line(gold,m*.025,ai,.37,ai+d*.083,.316);oval(white,ai+d*.083,.316,m*.018)}
    rect('#ffab39',ai-.029,.355,.058,.098);oval('#f2bb91',ai,.327,m*.034)
   }else{
    line(white,3,.31,.47,.1,.9,.9,.9,.69,.47)
    rect('#162b3a',hoop-.009,.28,.018,.235)
    rect(white,hoop-.164,.161,.328,.19);rect('#bbd8df',hoop-.155,.17,.31,.17)
    rect(white,hoop-.076,.241,.152,.107);rect('#97b9ce',hoop-.067,.251,.134,.088)
    for(let i=0;i<11;i++)line(white,1.5,hoop-.106+i*.0212,.35,hoop-.066+i*.0132,.44)
    oval('#ff5820',hoop,.35,W*.113,m*.026);oval('#723620',hoop,.35,W*.098,m*.012)
   }
   const d=ball||aim,ex=ball?ball.x:aim?.tx??.5,ey=ball?ball.y:aim?.ty??.82
   const arc=kind===1?.07:.212
   function pos(q){return [.5+(ex-.5)*q,.82+(ey-.82)*q-arc*4*q*(1-q)]}
   if(aim)for(let i=1;i<=14;i++)oval('#fff8cecc',...pos(i/14),i===14?7:2.6)
   const q=ball?Math.min(1,ball.age/ball.duration):0
   oval('#12252655',.5+(ex-.5)*q,.897-.37*q,m*(.077-.048*q),m*.014);drawBall(...pos(q),m*(.074-.044*q))
  }
  c.textAlign='center';c.fillStyle=white;c.font='bold '+Math.min(22,m*.047)+'px sans-serif'
  c.fillText(!kind?score+'    :    '+shots:'命中 '+score+' / '+shots+'   连中 '+streak,W*.50,H*.106)
  c.font='bold '+Math.min(16,m*.038)+'px sans-serif'
  const text=t<next?flash:!kind&&!serve?'跟住落点，偏拍可变线':hint
  const width=c.measureText(text).width+30
  rect('#082537d9',.5-width/W/2,.917,width/W,.072)
  c.fillStyle=t<next?gold:white;c.fillText(text,W/2,H*.955+5)
 }
 function loop(now){
  lag+=Math.min(.08,(now-last)/1000);last=now
  while(lag>=1/120){update(1/120);lag-=1/120}
  draw();frame=requestAnimationFrame(loop)
 }
 return {start,close,get active(){return !el.hidden},get stats(){return {kind,score,shots,t,hoop,ai,ball}}}
}
