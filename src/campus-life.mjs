import {powers,drinks} from './powers.mjs'
import * as T from 'three'

// Centers of the parking strips in the existing Fendong scene (x,z,half width,axis).
const racks=[[-270,-144.8,6],[-216,55.2,3],[-5,-269.1,5.5],[16,-269.3,4.5],
 [86,128.5,7.2],[179,127.8,5.5],[-211.5,339.18,6.4],[-14.4,-317.3,15.5,1],
 [185.55,182.65,15,1]]
export const tea=[-290.8,-60.5]
const $=id=>document.getElementById(id)
const clamp=T.MathUtils.clamp
const colors=new Map()
function mat(color){
 if(!colors.has(color))colors.set(color,new T.MeshStandardMaterial({color,roughness:.56}))
 return colors.get(color)
}
function mesh(parent,geometry,color,x,y,z){
 const o=new T.Mesh(geometry,typeof color==='number'?mat(color):color)
 o.position.set(x,y,z);parent.add(o);return o
}
function box(g,c,x,y,z,a,b,d){return mesh(g,new T.BoxGeometry(a,b,d),c,x,y,z)}
function rod(g,c,a,b,r){
 const v=new T.Vector3(...b).sub(new T.Vector3(...a))
 const o=mesh(g,new T.CylinderGeometry(r,r,v.length(),8),c,...a)
 o.position.addScaledVector(v,.5)
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
 return o
}
export function bicycle(){
 const g=new T.Group(),black=0x17252d,mint=0x13bdcf,steel=0xbdced3,wheels=[]
 for(const z of [-.58,.58]){
  const w=new T.Group();w.position.set(0,.355,z);g.add(w);wheels.push(w)
  for(const [r,t,c] of [[.322,.034,black],[.295,.013,steel]]){
   mesh(w,new T.TorusGeometry(r,t,8,36),c,0,0,0).rotation.y=Math.PI/2
  }
  for(let j=0;j<6;j++){
   const a=j*Math.PI/6,y=.295*Math.cos(a),d=.295*Math.sin(a)
   rod(w,steel,[0,y,d],[0,-y,-d],.004)
  }
  rod(w,black,[-.08,0,0],[.08,0,0],.038)
  for(const side of [-.065,.065]){
   rod(g,mint,[side,.355,z],[0,.845,z<0?-.4:.145],.023)
   if(z>0)rod(g,mint,[side,.355,z],[side,.34,0],.02)
  }
 }
 rod(g,mint,[0,.34,0],[0,.86,.15],.039)
 rod(g,mint,[0,.34,0],[0,.78,-.42],.046)
 rod(g,mint,[0,.76,.12],[0,.83,-.4],.031)
 rod(g,steel,[0,.8,-.41],[0,1.12,-.35],.025)
 rod(g,black,[-.32,1.12,-.35],[.32,1.12,-.35],.025)
 box(g,black,0,.884,.15,.22,.07,.265)
 box(g,0xef493a,0,.815,.296,.125,.054,.03)
 mesh(g,new T.CylinderGeometry(.118,.118,.08,18),black,0,.34,0).rotation.z=Math.PI/2
 const cranks=[-1,1].map(s=>rod(g,steel,[s*.13,0,0],[s*.13,.17,0],.015))
 const pedals=[-1,1].map(s=>box(g,black,s*.15,.34,0,.11,.025,.11))
 function spin(a){
  for(const w of wheels)w.rotation.x=-a*2.6
  pedals.forEach((ped,i)=>{
   const angle=a+i*Math.PI
   ped.position.setY(.34+.17*Math.cos(angle));ped.position.z=-.17*Math.sin(angle)
   cranks[i].position.set(ped.position.x,.34+.085*Math.cos(angle),ped.position.z*.5)
   cranks[i].rotation.x=-angle
  })
 }
 spin(0);return {g,spin}
}
export function drink(){
 const g=new T.Group()
 mesh(g,new T.CylinderGeometry(.061,.046,.165,18),0xf9c484,0,0,0)
 mesh(g,new T.CylinderGeometry(.058,.055,.06,18),0xd62a37,0,.01,0)
 mesh(g,new T.CylinderGeometry(.067,.068,.021,18),0xfffced,0,.085,0)
 rod(g,0xcd2335,[0,.08,0],[.017,.2,0],.009)
 for(let i=0;i<10;i++)mesh(g,new T.SphereGeometry(.012,6,5),0x482114,.046*Math.cos(i*.63),-.066,.046*Math.sin(i*.63))
 return g
}
function sign(g,text,w,h,y,z,bg,fg){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=Math.round(1024*h/w)
 const c=canvas.getContext('2d')
 c.fillStyle=bg;c.fillRect(0,0,canvas.width,canvas.height)
 c.fillStyle=fg;c.font='bold '+Math.round(canvas.height*.61)+'px Microsoft YaHei,sans-serif'
 c.textAlign='center';c.textBaseline='middle';c.fillText(text,512,canvas.height*.52,965)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 return mesh(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}),0,y,z)
}
function shop(scene){
 const g=new T.Group();scene.add(g);g.position.set(tea[0],0,tea[1]);g.rotation.y=-Math.PI/2+.01887
 const red=0xd72036,white=0xffefd8
 box(g,red,0,.64,.5,4.45,1.18,.85)
 box(g,white,0,1.26,.5,4.65,.1,1)
 sign(g,'营业中    ·    现制珍珠奶茶',4.26,.54,.76,.94,'#bd1026','#fff8e7')
 sign(g,'蜜 雪 冰 城',7.95,.88,3.67,.11,'#d70c24','#ffffff').position.x=2.15
 for(let i=-5;i<=5;i++){
  const x=i*.46,c=i%2?red:white
  box(g,c,x,2.98,.66,.46,.08,1.35).rotation.x=.15
  box(g,c,x,2.78,1.32,.46,.25,.065)
 }
 for(const x of [-1.9,1.9])box(g,white,x,1.97,.79,.09,1.78,.09)
 for(let i=-2;i<=2;i++){const cup=drink();cup.position.set(i*.36,1.43,.73);cup.scale.setScalar(1.45);g.add(cup)}
 const light=new T.PointLight(0xffd49b,9,5);light.position.set(0,2.6,1.12);g.add(light)
}
export function campusLife(scene,nav,p,hero){
 shop(scene)
 const parked=bicycle().g;scene.add(parked);parked.visible=false
 let coins=30,meters=0,until=0,sipping=0,launch=false,riding=false,dy=0,h=0,air=0,toastUntil=0
 const power=powers(scene,p,nav,hero,say)
 let choice=0
 const extra={label:()=>'',use:()=>{}}
 for(const [i,[name,ability,seconds,price]] of drinks.entries()){
  const opt=document.createElement('option');opt.value=i;opt.textContent=name+' · '+price+' 币';$('flavour').add(opt)
 }
 function details(){
  choice=+$('flavour').value
  $('ability').textContent=drinks[choice][1]+' · '+drinks[choice][2]+' 秒'
  $('buy').disabled=coins<drinks[choice][3]
  $('buy').textContent=$('buy').disabled?'余额不足':drinks[choice][3]+' 校园币 · 购买'
 }
 $('flavour').onchange=details
 let lastSafe={x:166,z:393},landing=null,heldCup=false
 const distance=(x,z)=>Math.hypot(p.x-x,p.z-z)
 const nearRack=()=>racks.some(([x,z,len,vertical])=>Math.hypot(Math.max(0,Math.abs((vertical?p.z:p.x)-(vertical?z:x))-len),vertical?p.x-x:p.z-z)<5.6)
 const nearShop=()=>distance(...tea)<6.6&&p.x<tea[0]
 const action=()=>riding?'下车':heldCup?'喝饮品':nearShop()?'买奶茶':extra.label()||((parked.visible&&distance(parked.position.x,parked.position.z)<3.5)||nearRack()?'骑车':'')
 function say(text){
  $('notice').textContent=text;toastUntil=Date.now()+3000
 }
 function dismount(){
  riding=false;parked.visible=true;parked.position.copy(hero.root.position);parked.position.y=hero.root.position.y-h
  parked.rotation.y=hero.root.rotation.y
  nav.move(p,.8*Math.cos(parked.rotation.y),-.8*Math.sin(parked.rotation.y))
 }
 function interact(){
  if(air||h||sipping||launch||power.height)return
  switch(action()){
   case '骑车':riding=true;parked.visible=false;say('已上车 · 推动摇杆骑行');break
   case '下车':dismount();break
   case '买奶茶':details();$('menu').hidden=false;break
   case '喝饮品':heldCup=false;sipping=Date.now()+1250;break
   default:extra.use()
  }
 }
 function buy(){
  if($('menu').hidden||!nearShop()||heldCup||coins<drinks[choice][3])return
  coins-=drinks[choice][3];heldCup=true;hero.tint(drinks[choice][4]);$('menu').hidden=true;say('已取到'+drinks[choice][0]+' · 点喝饮品使用')
 }
 function jump(yaw){
  if(power.jump(yaw))return
  if(sipping||landing)return
  if(launch){launch=false;return}
  if(power.active===0&&until>Date.now()&&!air){launch=true;return}
  if(!air&&!h&&!dy){dy=riding?3.1:5.65;h=.001}
 }
 function reset(){
  power.reset();if(riding)dismount()
  h=dy=air=0;landing=null;launch=false;toastUntil=0;$('menu').hidden=true
 }
 function safe(x,z){
  return nav.clearance(x,z)>1.1&&nav.clearance(x,z,true)>1&&!(Math.abs(x-tea[0])<1.9&&Math.abs(z-tea[1])<2.7)
 }
 function move(dt,dx,dz){
  const now=Date.now()
  if(sipping&&now>=sipping){sipping=0;until=now+drinks[choice][2]*1000;launch=choice===0;power.set(choice)}
  if(until&&now>=until){until=0;launch=false;power.set(-1);say('饮品效果结束')}
  if(power.move(dt,dx,dz))return
  if(!launch&&air&&!landing){
   try{landing=nav.spawn(p.x,p.z)}catch{landing=null}
   if(!landing||!safe(landing.x,landing.z)){
    landing=lastSafe
    outer:for(let radius=2;radius<=86;radius+=2)for(let i=0;i<48;i++){
     const x=p.x+radius*Math.cos(i*Math.PI/24),z=p.z+radius*Math.sin(i*Math.PI/24)
     if(safe(x,z)){landing={x,z};break outer}
    }
   }
  }
  if(launch||air){
   if(launch){
    air=Math.min(48,air+dt*15)
    if(air>=45){
     p.x=clamp(p.x+dx,-438,438);p.z=clamp(p.z+dz,-438,438)
     if(safe(p.x,p.z))lastSafe={...p}
    }
   }else{
    const d=distance(landing.x,landing.z),k=Math.min(1,dt*28/Math.max(d,.001))
    p.x+=(landing.x-p.x)*k;p.z+=(landing.z-p.z)*k
    if(d<.2)air=Math.max(0,air-17*dt)
    if(!air)landing=null
   }
  }else{
   const x=p.x,z=p.z
   if(!sipping&&$('menu').hidden)nav.move(p,dx,dz)
   if(Math.abs(p.x-tea[0])<1.9&&Math.abs(p.z-tea[1])<2.7){p.x=x;p.z=z}
   if(safe(p.x,p.z))lastSafe={...p}
   meters+=Math.hypot(x-p.x,z-p.z)
   if(meters>=80){meters-=80;coins++;say('校园探索 +1 币')}
   if(h){dy-=12*dt;h=Math.max(0,h+dy*dt);if(!h)dy=0}
  }
 }
 function hud(){
  const left=Math.max(0,Math.ceil((until-Date.now())/1000))
  const a=air||h||launch||sipping||power.height?'':left?extra.label():action()
  $('use').hidden=!a;$('use').textContent=a
  $('leap').textContent=landing?'降落中':launch?'降落':power.active===0?'起飞':power.active===6?(power.swing?'松绳':'发射'):'跳跃'
  $('wallet').textContent=left?drinks[choice][1]+' '+left+' 秒':coins+' 校园币'
  $('notice').hidden=Date.now()>toastUntil

 }
 return {power,extra,say,earn:n=>{coins+=n},move,reset,hud,jump,interact,buy,get riding(){return riding},get air(){return air},
  get lift(){return air+h+power.height},get airborne(){return launch||!!air||power.height>0},
  get cup(){return sipping?2:heldCup?1:0},get busy(){return !!(h||air||until||sipping||toastUntil>Date.now())},
  get balance(){return coins},get remaining(){return until-Date.now()}}
}
