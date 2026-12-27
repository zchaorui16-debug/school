import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {matchEngine,forms,sizes,cx,cz,radius} from './hunt-rules.mjs'
import {walker} from './avatar.mjs'
const $=id=>document.getElementById(id)
const clamp=T.MathUtils.clamp
function models(){
 const material=new T.MeshLambertMaterial({vertexColors:true})
 function build(draw){
  const parts=[]
  function piece(shape,color,x,y,z){
   const g=shape.index?shape.toNonIndexed():shape
   g.translate(x,y,z);g.deleteAttribute('uv')
   const c=new T.Color(color),arr=new Float32Array(g.attributes.position.count*3)
   for(let i=0;i<arr.length;i+=3)c.toArray(arr,i)
   g.setAttribute('color',new T.BufferAttribute(arr,3));parts.push(g)
  }
  const box=(c,x,y,z,w,h,b)=>piece(new T.BoxGeometry(w,h,b),c,x,y,z)
  const pot=(c,y,r,s,h)=>piece(new T.CylinderGeometry(r,s,h,12),c,0,y,0)
  const bush=(x,y,z,r,c)=>piece(new T.DodecahedronGeometry(r),c,x,y,z)
  draw(box,pot,bush)
  const obj=new T.Mesh(mergeGeometries(parts),material);obj.receiveShadow=true;return obj
 }
 return [
 build((b,t,g)=>{t(0xaa5639,.27,.33,.23,.54);t(0xdc8761,.51,.36,.36,.09);g(0,.83,0,.37,0x497931);g(.18,.75,.13,.23,0x719936);g(-.17,.92,-.06,.26,0x62913e)}),
 build((b,t)=>{b(0x315b63,0,.51,0,.69,1,.6);b(0x173539,0,1.05,0,.77,.12,.67);for(const s of [-1,1]){b(0x112e36,0,.84,s*.305,.46,.14,.02);b(0xd2edbf,0,.59,s*.31,.22,.15,.018)}}),
 build((b,t)=>{b(0x343a3d,0,.048,0,.58,.096,.58);t(0xe95b1f,.46,.05,.256,.76);t(0xfff7d8,.53,.115,.158,.145)}),
 build(b=>{b(0xb57945,0,.45,0,.89,.9,.89);for(const s of [-1,1])for(const q of [-1,1]){b(0x895637,s*.426,.45,q*.426,.1,.9,.1);b(0xda9b61,0,.45+s*.388,q*.45,.92,.1,.045);b(0xda9b61,q*.45,.45+s*.388,0,.045,.1,.92)}}),
 build((b,t,g)=>{t(0x88867e,.10,.285,.31,.20);t(0xbbb9ad,.35,.18,.21,.36);g(0,.57,0,.253,0xb3b4ae)}),
 build((b,t,g)=>{b(0x736354,0,.2,0,1.13,.4,.64);b(0x465f2d,0,.62,0,1.11,.51,.62);for(let i=-1;i<=1;i++)g(i*.36,.79,0,.35,i?0x597733:0x698b36)})]
}
export function hunt(scene,nav,floor,hero,p,life,games,release){
 const engine=matchEngine(nav,floor)
 let current=null,id='',host=false,team,returnTo,me,side=0,aim=0,pitch=.12,activeId=0,lastFire=0,cam,view=null
 const props=models(),set=new T.Group(),actors=new Map(),pool=[]
 scene.add(set);set.visible=false
 const border=new T.MeshBasicMaterial({color:0x4ee6c1,transparent:true,opacity:.58,side:T.DoubleSide})
 const bounds=new T.Group();set.add(bounds)
 for(const s of [-1,1])for(const x of [true,false]){
  const edge=new T.Mesh(new T.PlaneGeometry(2*radius,1.18),border)
  edge.position.set(cx+(x?s*radius:0),.53,cz+(x?0:s*radius));if(x)edge.rotation.y=Math.PI/2;bounds.add(edge)
 }
 const gun=new T.Group()
 function block(color,x,y,z,w,h,l){
  const m=new T.Mesh(new T.BoxGeometry(w,h,l),new T.MeshBasicMaterial({color,depthTest:false,depthWrite:false}))
  m.position.set(x,y,z);m.renderOrder=1300+gun.children.length;gun.add(m)
 }
 block(0x10334a,.135,-.128,-.31,.09,.096,.26)
 block(0xff9344,.135,-.112,-.45,.077,.08,.114)
 block(0x3bded0,.135,-.077,-.325,.07,.018,.18)
 block(0x204a66,.135,-.17,-.22,.058,.12,.063)
 block(0xffd480,.135,-.062,-.4,.012,.019,.015)
 gun.visible=false
 const field=new T.Group();set.add(field)
 function clearField(){
  field.clear()
  for(const a of actors.values())if(a.userData.hunter)pool.push(a)
  actors.clear()
 }
 function place(b){
  const obj=props[b.type].clone()
  obj.position.set(b.x,floor(b),b.z);field.add(obj);return obj
 }
 function clear(){
  engine.reset();sync(null,'',false)
 }
 function hostTick(all,own){
  if(current)engine.receive(own,move())
  return engine.tick(all,own)
 }
 function move(){return current?{id:current.id,x:p.x,z:p.z,yaw:aim}:null}
 function sync(m,uid,owner){
  id=uid;host=owner
  $('huntHost').hidden=!host
  $('huntHost').textContent=m?'结束本局':'开始躲猫猫'
  $('huntHost').disabled=!m&&team?.count<2
  if(!m&&host&&team?.count<2)$('huntHost').textContent='等待队友加入'
  if(!m){
   if(current){
    Object.assign(p,returnTo);hero.root.position.set(p.x,floor(p),p.z)
    clearField();release();gun.visible=set.visible=false
    delete document.body.dataset.hunt;$('hunt').hidden=true;$('drawer').hidden=true
    $('members').hidden=false;$('chatBox').hidden=!team?.active
   }
   current=me=null;activeId=0;return
  }
  if(!Array.isArray(m.players)||!Array.isArray(m.props)||m.props.length>50||m.players.length>6)return
  if(activeId!==m.id){
   games.close();$('drawer').hidden=$('settings').hidden=$('menu').hidden=true
   if(!current)returnTo={...p}
   release();clearField();activeId=m.id;side=0;set.visible=true
   $('hunt').hidden=false;$('members').hidden=true
   for(const b of m.props)if(props[b.type])place(b)
   const start=m.players.find(a=>a.id===id)||m.players[0]
   if(!start)return
   p.x=start.x;p.z=start.z;aim=start.yaw;pitch=.12
  }
  current=m;me=m.players.find(a=>a.id===id)
  if(me?.alive&&(me.locked||Math.hypot(me.x-p.x,me.z-p.z)>1.45)){p.x=me.x;p.z=me.z}
  const dead=!me?.alive,blind=m.phase==='hide'&&(dead||me.seek),done=m.phase==='result'
  const seekers=m.players.filter(a=>a.seek&&a.alive)
  view=dead?seekers[side%seekers.length]:me
  document.body.dataset.hunt=done?'result':blind?'blind':dead?'watch':me.seek?'seek':'hide'
  $('chatBox').hidden=dead&&!done
  const remaining=m.players.filter(a=>a.alive&&!a.seek).length
  $('roundInfo').textContent=(m.phase==='hide'?'藏身':done?'结算':'搜寻')+' · '+m.left+' 秒  |  剩 '+remaining+' 人'
  $('roleInfo').textContent=dead?(me?'已淘汰':'中途加入')+' · 观战 '+(view?.name||''):me.seek?'搜寻者 · '+(me.reload?'装填中':me.ammo+' / 6'):'躲藏者 · '+forms[me.type]+(me.locked?' · 定身':'')
  $('huntTip').textContent=me?.note||m.headline||(dead?'下局自动复活':me.seek?'滑动瞄准 · 命中一次淘汰':'移动藏好 · 点击定身融入场景')
  $('huntRotate').textContent=document.body.classList.contains('turned')?'还原':'横屏'
  $('blindText').textContent=dead?'下一阶段开始观战':'你是搜寻者 · 等待躲藏'
  $('roundResult').textContent=m.result||''
  $('board').textContent=m.players.map(u=>u.name+'  ·  '+(u.left?'已离场':u.seek?'找到 '+u.caught+' 人':u.alive?'幸存 · '+forms[u.type]:'被 '+u.by+' 找到')).join('\n')
  $('huntAct').textContent=dead?(seekers.length>1?'切换观战':'观战中'):me.seek?'发射':me.locked?'移动':'定身'
  $('huntAct').disabled=dead&&seekers.length<=1
  $('huntAlt').hidden=dead
  $('huntAlt').textContent=dead?'':me.seek?'换弹':me.change?'冷却 '+Math.ceil(me.change/1000):'变形 '+me.tries
  $('huntAlt').disabled=!dead&&(me.seek?!!me.reload||me.ammo===6:!!me.change||!me.tries)
  $('again').hidden=!host
  $('leaveRound').textContent=host?'返回组队':'等待房主 · '+m.left+' 秒'
  $('leaveRound').disabled=!host
  for(const a of actors.values())a.visible=false
  for(const b of m.players){
   if(!b.alive||blind||done||b===view&&b.seek||dead&&!b.seek)continue
   let obj=actors.get(b.id)
   if(!obj||obj.userData.form!==b.type){
    if(obj)field.remove(obj)
    if(b.seek){
     obj=pool.pop()
     if(!obj){const avatar=walker();avatar.pose(0,0,{});obj=avatar.root;obj.userData.animate=avatar.pose}
     obj.userData.hunter=true;field.add(obj)
     obj.traverse(o=>{if(o.userData.fabric===0x1a817e)o.material.color.setHex(0xff7431)})
    }else if(props[b.type])obj=place(b)
    else continue
    obj.userData.form=b.type;actors.set(b.id,obj)
   }
   if(!obj.userData.target||obj.userData.target.id!==b.id)obj.position.set(b.x,floor(b),b.z)
   obj.visible=true;obj.userData.target=b
   if(b.seek)obj.rotation.y=-b.yaw
  }
 }
 function command(op){team.event({op,id:current?.id,yaw:aim,pitch})}
 function act(){
  if(!current||current.phase==='result')return
  if(!me?.alive){side++;return}
  if(!me.seek)return command('lock')
  if(current.phase!=='hunt'||me.reload||performance.now()-lastFire<425)return
  lastFire=performance.now();command('fire')
  $('reticle').animate([{transform:'translate(-50%,-50%) scale(1.65)',background:'#ffcb7b99'},{transform:'translate(-50%,-50%) scale(1)',background:'transparent'}],{duration:200})
 }
 function alt(){if(me?.alive)command(me.seek?'reload':'change')}
 $('huntHost').onclick=()=>command(current?'stop':'start')
 $('again').onclick=()=>command('again')
 $('leaveRound').onclick=()=>command('stop')
 for(const [el,fn] of [[$('huntAct'),act],[$('huntAlt'),alt]]){
  el.onpointerdown=e=>{if(e.button===0){e.preventDefault();fn()}}
  el.onclick=e=>{if(!e.detail)fn()}
 }
 function turn(dx,dy){aim+=dx*.005;pitch=clamp(pitch+dy*.004,-.72,1.18)}
 function step(dt,camera,f,r){
  if(cam!==camera){cam=camera;scene.add(cam);cam.add(gun)}
  hero.root.visible=false
  const playing=me?.alive&&current.phase!=='result'
  if(playing&&!me.locked&&(!me.seek||current.phase==='hunt')){
   const amt=(me.seek?5.7:4)*dt/Math.max(1,Math.hypot(f,r))
   const old={...p}
   nav.move(p,(Math.sin(aim)*f+Math.cos(aim)*r)*amt,(Math.sin(aim)*r-Math.cos(aim)*f)*amt)
   const blocks=b=>Math.hypot(b.x-p.x,b.z-p.z)<sizes[b.type][0]+(me.seek?.28:sizes[me.type][0])&&Math.hypot(b.x-p.x,b.z-p.z)<Math.hypot(b.x-old.x,b.z-old.z)
   if(Math.max(Math.abs(p.x-cx),Math.abs(p.z-cz))>radius||current.props.some(blocks)||current.players.some(b=>b.id!==id&&b.alive&&!b.seek&&blocks(b)))Object.assign(p,old)
  }
  for(const obj of actors.values()){
   const b=obj.userData.target
   if(!obj.visible||!b)continue
   const q=b.id===id?p:b
   const speed=Math.hypot(obj.position.x-q.x,obj.position.z-q.z)
   obj.position.lerp(new T.Vector3(q.x,floor(q),q.z),b.id===id?1:1-Math.exp(-dt*18))
   if(b.seek)obj.userData.animate(Math.min(6,speed*13),dt,{})
  }
  const eye=playing?p:view||p,angle=playing?aim:view?.yaw||0
  const first=me?.seek||!playing,tilt=playing?pitch:.14
  const d=first?0:nav.boom(p.x,p.z,-Math.sin(angle),Math.cos(angle),4.3)
  camera.position.set(eye.x-Math.sin(angle)*d,floor(eye)+(first?1.48:1.25)+Math.tan(tilt)*d,eye.z+Math.cos(angle)*d)
  camera.rotation.set(-tilt,-angle,0,'YXZ');camera.fov=66;camera.updateProjectionMatrix()
  gun.visible=!!(playing&&me.seek&&current.phase==='hunt')
  gun.position.x=Math.min(0,(camera.aspect-.95)*.124)
  gun.position.z=Math.max(0,.045-(performance.now()-lastFire)*.00034)
 }
 function canChat(uid){
  if(host)return engine.canChat(uid)
  return !current||current.phase==='result'||!!me?.alive
 }
 return {hostTick,move,receive:engine.receive,handle:engine.handle,canChat,clear,sync,turn,step,act,alt,
  bind(t){team=t},get active(){return !!current},get state(){return current},get self(){return me}}
}
