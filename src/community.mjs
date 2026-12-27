import * as T from 'three'
import {walker} from './avatar.mjs'
import {hunt} from './hunt.mjs'
import {network} from './team.mjs'
import {courts} from './sports.mjs'
const $=id=>document.getElementById(id)
const clamp=T.MathUtils.clamp
const colors=['海松绿','柑橘黄','珊瑚红','学院蓝','香芋紫','墨灰','奶油白','栗子棕','樱花粉','青苹果','黑茶','焦糖','藏青']
const palette=[0x1a817e,0xffb242,0xe04550,0x3f64ca,0xa774cb,0x263349,0xfff4d9,0x613723,0xf195b1,0x76ab50,0x2c242b,0xc37838,0x23354d]
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
function kitty(scene,name,color,pos){
 const g=new T.Group(),fur=new T.MeshStandardMaterial({color}),white=new T.MeshStandardMaterial({color:0xfff4db}),black=new T.MeshStandardMaterial({color:0x2c1d19})
 const sphere=new T.SphereGeometry(1,10,8)
 function part(m,x,y,z,w,h,d){
  const o=new T.Mesh(sphere,m);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o
 }
 part(fur,0,.24,0,.155,.153,.265)
 part(fur,0,.39,-.193,.186,.169,.152)
 part(white,0,.343,-.301,.116,.077,.061)
 part(black,0,.366,-.365,.025,.017,.014)
 const feet=[]
 for(const s of [-1,1]){
  const ear=new T.Mesh(new T.ConeGeometry(.082,.178,5),fur);g.add(ear);ear.position.set(.106*s,.548,-.185);ear.rotation.z=-s*.2
  part(black,.079*s,.41,-.332,.024,.031,.017)
  for(const j of [-1,1])feet.push(part(white,s*.085,.102,j*.14,.053,.112,.057))
 }
 const tail=part(fur,0,.394,.291,.038,.215,.039);tail.rotation.x=.48
 scene.add(g);g.scale.setScalar(1.32)
 return {g,pos,feet,tail,name,love:0,follow:false,pet:0,dir:Math.PI*2*Math.random(),time:1,home:{...pos}}
}
function students(scene,spots,nav,floor){
 const crowd=[]
 for(const [idx,count] of [[0,7],[1,7],[3,7],[5,4],[6,5],[8,5],[10,6],[11,8],[13,8],[16,9],[17,4],[20,4]]){
  const [,x,z]=spots[idx]
  for(let i=0;i<count;i++){
   try{
    const a=(i+.6)*2.4,r=4+i*2.2
    const start=nav.spawn(x+Math.cos(a)*r,z+Math.sin(a)*r)
    crowd.push({...start,x0:x,z0:z,dir:a,time:i%4,color:palette[(idx+i*3)%10],speed:1.1+i%4*.21})
   }catch{}
  }
 }
 const batch=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshLambertMaterial(),crowd.length*13)
 batch.frustumCulled=false;scene.add(batch)
 const o=new T.Object3D(),col=new T.Color()
 let clock=0
 return (dt,p)=>{
  let n=0;clock+=dt
  for(const a of crowd){
   if(dist(a,p)>84)continue
   if(dt&&(a.time-=dt)<=0){
    a.dir=Math.hypot(a.x-a.x0,a.z-a.z0)>19?Math.atan2(a.x0-a.x,a.z0-a.z):a.dir+Math.random()*2.6-1.3
    a.time=2+Math.random()*5
   }
   const dx=Math.sin(a.dir),dz=Math.cos(a.dir),x=a.x,z=a.z
   if(dt){
    nav.move(a,dx*a.speed*dt,dz*a.speed*dt)
    if(Math.hypot(a.x-x,a.z-z)<dt*.3)a.dir+=1.9
   }
   const y=floor(a),gait=Math.sin(clock*a.speed*5+a.x0)
   function part(color,s,h,d,w,l,b,angle=0){
    o.position.set(a.x+dz*s+dx*d,y+h,a.z-dx*s+dz*d)
    o.rotation.set(angle,a.dir,0,'YXZ');o.scale.set(w,l,b);o.updateMatrix()
    batch.setMatrixAt(n,o.matrix);batch.setColorAt(n++,col.setHex(color))
   }
   part(a.color,0,1.14,0,.25,.39,.17)
   part(0xe9ad84,0,1.63,.015,.15,.18,.15);part(0x322933,0,1.71,-.025,.163,.138,.16)
   part(0x344258,0,1.15,-.18,.195,.25,.115)
   for(const s of [-1,1]){
    part(0x263349,s*.11,.48,s*gait*.13,.098,.415,.107,-s*gait*.33)
    part(0xfff7e2,s*.11,.085,.05+s*gait*.25,.095,.077,.158)
    part(a.color,s*.25,1.14,-s*gait*.13,.081,.322,.086,s*gait*.44)
    part(0xeab48e,s*.25,.85,-s*gait*.23,.063,.092,.068)
   }
  }
  batch.count=n;batch.instanceMatrix.needsUpdate=true
  if(batch.instanceColor)batch.instanceColor.needsUpdate=true
 }
}
export function community(scene,hero,p,nav,spots,life,floor,release){
 const games=courts(life.earn),people=students(scene,spots,nav,floor)
 const cats=[['橘子',0xe88d37,167.3,390.6],['奶盖',0xffeedb,159,131],['芝麻',0x687381,-162,214],['栗子',0xc9815a,161,204]].map(([n,c,x,z])=>kitty(scene,n,c,nav.spawn(x,z)))
 let selected=null,clock=0,wear=[0,0,11,6,10,12],outfit,peers=[],counter=0
 try{const saved=JSON.parse(localStorage.getItem('fendong-wear'));if(Array.isArray(saved)&&saved.length===6&&saved.every((n,i)=>Number.isInteger(n)&&n>=0&&n<(i?13:3)))wear=saved}catch{}
 function dress(){
  outfit=Number(wear.map((n,i)=>i?String(n).padStart(2,'0'):n).join(''))
  hero.dress(outfit)
  try{localStorage.setItem('fendong-wear',JSON.stringify(wear))}catch{}
 }
 dress()
 ;['发型','上衣','背包','鞋子','发色','长裤'].forEach((label,i)=>{
  const row=document.createElement('label'),sel=document.createElement('select')
  row.textContent=label;row.append(sel);$('clothes').append(row)
  ;(i?colors:['短发','棒球帽','马尾']).forEach((name,v)=>sel.add(new Option(name,v)))
  sel.value=wear[i];sel.onchange=()=>{wear[i]=+sel.value;dress()}
 })
 function hide(){$('drawer').hidden=true;release()}
 function open(id){
  release();$('settings').hidden=true;$('drawer').hidden=false
  for(const e of $('drawer').querySelectorAll('section'))e.hidden=e.id!==id
  for(const e of document.querySelectorAll('[data-tab]'))e.classList.toggle('active',e.dataset.tab===id)
  if(id==='party'){$('friends').textContent=team.active?'队聊':'组队';$('feedLog').scrollTop=$('feedLog').scrollHeight}
 }
 for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>open(b.dataset.tab)
 $('friends').onclick=()=>open('party');$('closet').onclick=()=>open('dress');$('closeHub').onclick=hide
 const others=new Map(),free=[]
 function status(note,pin,count){
  $('net').textContent=note+(count?' · '+count+'/6':'')
  $('connectBox').hidden=team.active;$('exitTeam').hidden=!team.active;$('chatBox').hidden=!count||(huntMode.active&&!huntMode.self?.alive)
  $('huntBox').hidden=!count;$('invite').hidden=!pin;if($('code').value!==pin)$('copyCode').textContent='复制组队码';$('code').value=pin
  $('friends').textContent=count?'队聊 '+count:'组队'
  if(!team.active)$('feedLog').replaceChildren()
 }
 function message(name,txt){
  const l=document.createElement('div');l.textContent=name+'  ·  '+txt
  const log=$('feedLog');log.append(l);if(log.children.length>45)log.firstElementChild.remove();log.scrollTop=log.scrollHeight
  if($('drawer').hidden||$('party').hidden){$('friends').textContent='新消息';life.say(name+'：'+txt.slice(0,20))}
 }
 function world(all){
  peers=all.filter(a=>typeof a.id==='string'&&typeof a.name==='string'&&a.pos?.length===7&&Array.isArray(a.pos)&&a.pos.every(Number.isFinite)&&Math.abs(a.pos[0])<480&&Math.abs(a.pos[2])<480&&Math.abs(a.pos[1])<150).slice(0,5)
  if($('members').dataset.ids!==peers.map(u=>u.id).join(',')){
   $('members').dataset.ids=peers.map(u=>u.id).join(',')
   $('members').replaceChildren()
   for(const u of peers){
    const b=document.createElement('button');b.textContent='去找 '+u.name.slice(0,10)
    b.onclick=()=>{
     const pos=peers.find(a=>a.id===u.id)?.pos
     if(!pos)return
     try{
      const dest=nav.spawn(pos[0]+1.6,pos[2]+2.3)
      life.reset();Object.assign(p,dest);hero.root.position.set(p.x,floor(p),p.z)
      hide();life.say('已到达队友附近')
     }catch{hide();life.say('队友附近暂时没有可落脚的位置')}
    }
    $('members').append(b)
   }
  }
  for(const [id,a] of others)if(!peers.some(u=>u.id===id)){a.root.visible=false;free.push(a);others.delete(id)}
  for(const u of peers){
   let a=others.get(u.id)
   if(!a){
    a=free.pop()||walker()
    if(!a.tag){
     const cvs=document.createElement('canvas');cvs.width=256;cvs.height=52
     const tex=new T.CanvasTexture(cvs);tex.colorSpace=T.SRGBColorSpace
     a.tag=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:false}));a.tag.position.y=2.16;a.tag.scale.set(1.99,.4,1);a.root.add(a.tag);scene.add(a.root)
    }
    const tex=a.tag.material.map,c=tex.image.getContext('2d')
    c.fillStyle='#143e48';c.fillRect(0,0,256,52);c.fillStyle='#c0ffdd';c.font='bold 29px sans-serif';c.textAlign='center';c.fillText(u.name.slice(0,10),128,37,238);tex.needsUpdate=true
    a.root.position.fromArray(u.pos);others.set(u.id,a)
   }
   if(a.wear!==u.pos[4]){a.wear=u.pos[4];a.dress(a.wear)}
   a.target=u.pos
  }
 }
 const huntMode=hunt(scene,nav,floor,hero,p,life,games,release)
 const team=network(status,message,world,()=>[p.x,hero.root.position.y,p.z,hero.root.rotation.y,outfit,life.riding?1:life.airborne?2:0,life.power.scale],huntMode)
 huntMode.bind(team)
 $('create').onclick=()=>team.connect($('nickname').value)
 $('join').onclick=()=>{const code=$('pin').value.trim();if(code.length!==32){$('net').textContent='请输入 32 位组队码';return}team.connect($('nickname').value,code)}
 $('exitTeam').onclick=()=>team.leave()
 $('copyCode').onclick=async()=>{try{await navigator.clipboard.writeText($('code').value);$('copyCode').textContent='已复制'}catch{$('code').select()}}
 $('chatBox').onsubmit=e=>{e.preventDefault();if(team.chat($('msg').value))$('msg').value=''}
 function catMenu(){
  if(!selected)return
  $('catTitle').textContent=selected.name+' · 好感 '+selected.love+'/3'
  $('catFollow').textContent=selected.follow?'留在这里':'跟我走'
  $('catFollow').disabled=selected.love<2
  open('catPane')
 }
 function pet(feed){
  if(!selected)return
  if(feed&&life.balance<1){life.say('校园币不足');hide();return}
  if(feed)life.earn(-1)
  selected.love=Math.min(3,selected.love+(feed?2:1));selected.pet=1.6
  selected.g.rotation.y=Math.atan2(selected.pos.x-p.x,selected.pos.z-p.z)
  hide();life.say(selected.name+(feed?' 吃饱啦！':' 蹭了蹭你')+'  ♥ '+selected.love+'/3')
 }
 $('pet').onclick=()=>pet(false);$('feed').onclick=()=>pet(true)
 $('catFollow').onclick=()=>{if(!selected||selected.love<2)return;selected.follow=!selected.follow;selected.home={...selected.pos};hide();life.say(selected.name+(selected.follow?' 开始跟随':' 留在原地'))}
 function nearby(){
  if(dist(p,{x:-281,z:-118})<16)return 0
  if(dist(p,{x:29,z:95})<54)return 1
  if(dist(p,{x:-154,z:-122})<35)return 2
  return -1
 }
 const nearCat=()=>cats.find(a=>dist(a.pos,p)<4.4)
 life.extra.label=()=>['打乒乓','踢足球','打篮球'][nearby()]||(nearCat()?'逗猫':'')
 life.extra.use=()=>{
  const n=nearby()
  if(n>=0){release();$('settings').hidden=true;games.start(n)}
  else{selected=nearCat();catMenu()}
 }
 function update(dt){
  if(huntMode.active){
   people(0,{x:1000,z:1000})
   for(const a of cats)a.g.visible=false
   for(const a of others.values())a.root.visible=false
   return
  }
  const tick=life.power.active===2?0:dt
  clock+=tick;people(tick,p)
  for(const a of cats){
   const d=dist(a.pos,p)
   if(a.follow&&d>32&&tick&&!life.airborne){try{a.pos=nav.spawn(p.x+1,p.z+1)}catch{}}
   a.g.visible=d<55
   if(!a.g.visible)continue
   a.pet=Math.max(0,a.pet-tick);a.time-=tick
   if(a.time<0){a.time=2+Math.random()*4;a.dir=dist(a.home,a.pos)>4?Math.atan2(a.home.x-a.pos.x,a.home.z-a.pos.z):Math.random()*6.28}
   const moving=a.pet<=0&&(a.follow?d>1.6:d>3.8)
   const dir=a.follow?Math.atan2(p.x-a.pos.x,p.z-a.pos.z):a.dir
   if(moving&&tick)nav.move(a.pos,Math.sin(dir)*tick*(a.follow?4:.65),Math.cos(dir)*tick*(a.follow?4:.65))
   if(tick)a.g.rotation.y=moving?dir+Math.PI:Math.atan2(a.pos.x-p.x,a.pos.z-p.z)
   a.g.position.set(a.pos.x,floor(a.pos)+.02+Math.sin(a.pet*Math.PI*4)**2*a.pet*.1,a.pos.z)
   a.tail.rotation.z=Math.sin(clock*4)*.52
   a.feet.forEach((f,i)=>f.rotation.x=moving?Math.sin(clock*10)*.6*(i===0||i===3?1:-1):0)
  }
  for(const a of others.values()){
   const [x,y,z,rot,,mode,s]=a.target
   const d=dist(a.root.position,{x,z})
   a.root.position.lerp(new T.Vector3(x,y,z),d>10?1:1-Math.exp(-dt*12))
   a.root.rotation.y=rot;a.root.visible=dist(a.root.position,p)<155;a.root.scale.setScalar(clamp(s,.1,3.6))
   if(a.root.visible)a.pose(Math.min(9,d*9),dt,{riding:mode===1,airborne:mode===2,lift:mode===2?1:0})
  }
 }
 function markers(c){
  for(const a of peers){c.fillStyle='#7eeeff';c.beginPath();c.arc(185+(a.pos[0]-p.x)*1.56,153+(a.pos[2]-p.z)*1.56,7,0,7);c.fill()}
 }
 return {games,hunt:huntMode,team,update,markers,hide,cats,get open(){return !$('drawer').hidden},get players(){return others.size}}
}
