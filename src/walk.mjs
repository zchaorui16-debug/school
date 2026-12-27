import {loadPack,seasonal} from './season.mjs'
import {landscape} from './green.mjs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {setupLight} from './light.mjs'
import {walker} from './avatar.mjs'
import {community} from './community.mjs'
import {campusLife} from './campus-life.mjs'
import {navigatorFor} from './motion.mjs'
const $=id=>document.getElementById(id),clamp=T.MathUtils.clamp
async function unpack(id){
 const response=await fetch('assets/'+id+'.bin')
 if(!response.ok)throw Error('资源请求失败 '+response.status)
 if(!window.DecompressionStream)throw Error('请使用新版 Safari、Chrome 或 Edge')
 let stream=response.body
 if(id==='data'){
  let loaded=0
  stream=stream.pipeThrough(new TransformStream({transform(chunk,controller){
   loaded+=chunk.byteLength
   $('step').textContent='正在下载校园模型 · '+Math.round(100*loaded/18797814)+'%'
   controller.enqueue(chunk)
  }}))
 }
 return new Response(stream.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
const spots=[['南门',166,393,0],['图书馆',157,162,2.16],['报告厅',191,231,1.57],['中轴花园',160,130,0],['行政楼',163,158,-2.21],['足球场',29,95,-1.57],['篮球场',-154,-122,0],['北操场',-140,-190,0],['七号教学楼',-51,-309,1.57],['六号教学楼',23,-129,0],['宿舍区',-300,-120,.2],['新食堂',-162,211,0],['十号教学楼',-124,307,3.14],['南门林荫道',166,331,0],['图书馆南门',233,204,0],['行政楼台阶',141,184.2,-1.5708],['中轴广场',160,205,0]]
spots.push(['蜜雪冰城',-295,-60.5,Math.PI/2],['图书馆单车点',181,195,Math.PI/2],['四号公寓单车点',-270,-140,0])
spots.push(['乒乓球场',-281,-110,0],['南门猫咪',166,393,0])
async function main(){
 const canvas=$('view'),scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.06,5200)
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 renderer.toneMapping=T.NeutralToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false
 renderer.shadowMap.type=T.PCFShadowMap
 const mobile=matchMedia('(any-pointer: coarse)').matches
 let eco=false,turned=false,forceWide=false
 try{eco=localStorage.getItem('campus-quality')==='lite'}catch{}
 function resize(){
  turned=forceWide&&innerWidth<innerHeight
  document.body.classList.toggle('turned',turned)
  $('rotate').textContent=forceWide?'还原':'横屏'
  $('rotate').setAttribute('aria-pressed',String(forceWide))
  const w=canvas.clientWidth||1,h=canvas.clientHeight||1
  camera.aspect=w/h;camera.updateProjectionMatrix()
  const budget=eco?620000:mobile?1650000:3100000
  renderer.setPixelRatio(Math.min(eco?1:2,devicePixelRatio,Math.sqrt(budget/(w*h))))
  renderer.setSize(w,h,false)
 }
 resize();addEventListener('resize',resize)
 new ResizeObserver(resize).observe(canvas)
 const [raw,ext,field]=await Promise.all(['data','street','field'].map(unpack))
 const bytes=new Uint8Array(field),nav=navigatorFor(bytes)
 $('step').textContent='正在准备道路、建筑和树木'
 const layers=await Promise.all([raw,ext].map(b=>new GLTFLoader().parseAsync(b,'')))
 const pack=await loadPack(),trees=[]
 for(const {scene:root} of layers){
  root.updateMatrixWorld(true)
  root.traverse(o=>{
   if(o.userData.canopy_style!=='deciduous')return
   const v=new T.Vector3(),rot=new T.Quaternion(),scale=new T.Vector3()
   o.matrixWorld.decompose(v,rot,scale)
   if(o.userData.role!=='street_tree'&&!['garden_detail','perimeter_tree'].includes(o.userData.role))return
   trees.push([v.x,v.z,trees.length%2,Math.min(1.42,scale.y*1.07),trees.length*2.4])
   o.traverse(q=>q.userData.swapped=true)
  })
 }
 const lite=new Map()
 const batches=new Map(),staticMeshes=[],nearby=[],lamps=[]
 for(const {scene:root} of layers){
  root.updateMatrixWorld(true)
  root.traverse(o=>{
   if(!o.isMesh||o.userData.swapped)return
   const data=o.userData.role?o.userData:o.parent.userData,r=data.role
   if(['sport','library','boundary'].includes(r))return
   if(['garden_detail','perimeter_tree','street_tree','supplied_building','photo18','video_site_detail','gate_detail','street'].includes(r)){
    const old=o.material
    if(!lite.has(old)){
     const m=new T.MeshLambertMaterial({name:old.name,color:old.color,side:old.side,map:old.map,vertexColors:old.vertexColors,transparent:old.transparent,opacity:old.opacity,emissive:old.emissive,emissiveIntensity:old.emissiveIntensity})
     lite.set(old,m)
    }
    o.material=lite.get(old)
   }
   const g=o.geometry,m=o.material
   if(!g.attributes.normal)g.computeVertexNormals()
   const v=new T.Vector3().setFromMatrixPosition(o.matrixWorld)
   if(['street','decor','street_tree'].includes(r)&&m.emissiveIntensity>1&&!lamps.some(([a])=>a===m))lamps.push([m,m.emissiveIntensity])
   if(['street','decor','street_tree','garden_detail','perimeter_tree','photo18','video_site_detail','gate_detail','stand_rear_photo','stadium_detail'].includes(r)){
    const key=[m.uuid,Math.floor(v.x/48),Math.floor(v.z/48),Object.keys(g.attributes).sort().join(),!!g.index].join('/')
    if(!batches.has(key))batches.set(key,[])
    batches.get(key).push(o)
   }else staticMeshes.push(o)
  })
 }
 const proxies=new Map()
 function reduce(g,stem){
  if(proxies.has(g))return proxies.get(g)
  const src=g.getAttribute('position'),idx=g.getIndex()?.array
  const map=new Map(),refs=new Uint32Array(src.count),out=[],points=[]
  const cell=stem?.105:.18
  for(let i=0;i<src.count;i++){
   const x=src.getX(i),y=src.getY(i),z=src.getZ(i)
   const k=Math.round(x/cell)*1e8+Math.round(y/cell)*1e4+Math.round(z/cell)
   if(!map.has(k)){map.set(k,points.length/3);points.push(x,y,z)}
   refs[i]=map.get(k)
  }
  for(let i=0;i<(idx?.length||src.count);i+=3){
   const a=refs[idx?idx[i]:i],b=refs[idx?idx[i+1]:i+1],c=refs[idx?idx[i+2]:i+2]
   if(a!==b&&b!==c&&a!==c)out.push(a,b,c)
  }
  if(!out.length)return g
  const q=new T.BufferGeometry()
  q.setAttribute('position',new T.Float32BufferAttribute(points,3));q.setIndex(out);q.computeVertexNormals();q.computeBoundingSphere()
  proxies.set(g,q);return q
 }
 function put(o,r){
  o.userData.role=r;o.receiveShadow=!/^(EZ19_|leaf18|gardenstem|bark18|grass18)/.test(o.material.name)
  o.castShadow=!['campus','base','road','campus_route','stadium_pitch','roof_outline'].includes(r)
  o.matrixAutoUpdate=false;o.updateMatrix()
  if(!o.isInstancedMesh)o.geometry.computeBoundingSphere()
  const ball=(o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere).clone().applyMatrix4(o.matrix)
  const foliage=/^(gardenstem|grass18|bark18|leaf18|EZ19_|evergreen18)/.test(o.material.name)
  const lowGeo=foliage&&o.geometry.attributes.position.count>350?reduce(o.geometry,/stem|bark/.test(o.material.name)):null
  if(ball.radius<250)nearby.push([o,ball,o.isInstancedMesh||r==='garden_detail'||r==='perimeter_tree'?178:345,o.geometry,lowGeo])
  scene.add(o)
 }
 for(const o of staticMeshes){
  const n=new T.Mesh(o.geometry,o.material)
  o.matrixWorld.decompose(n.position,n.quaternion,n.scale);put(n,o.userData.role||o.parent.userData.role)
 }
 for(const list of batches.values()){
  const first=list[0],g=first.geometry,m=first.material,r=first.userData.role||first.parent.userData.role
  if(list.length>1&&list.every(o=>o.geometry===g)){
   const batch=new T.InstancedMesh(g,m,list.length)
   list.forEach((o,i)=>batch.setMatrixAt(i,o.matrixWorld));batch.computeBoundingSphere();put(batch,r)
  }else{
   const geos=list.map(o=>o.geometry.clone().applyMatrix4(o.matrixWorld))
   const combined=geos.length===1?geos[0]:mergeGeometries(geos)
   if(combined)put(new T.Mesh(combined,m),r)
   else for(const geo of geos)put(new T.Mesh(geo,m),r)
  }
 }
 batches.clear();staticMeshes.length=0;layers.length=0
 const greens=landscape(scene,trees,pack)
 const hero=walker();scene.add(hero.root)
 let wake=true
 const light=await setupLight(scene,renderer,()=>{wake=true},true)
 function quality(low){
  eco=low;renderer.shadowMap.enabled=!eco;renderer.shadowMap.needsUpdate=!eco
  $('lite').setAttribute('aria-pressed',String(eco));$('hd').setAttribute('aria-pressed',String(!eco))
  resize();wake=true
 }
 quality(eco)
 for(const id of ['hd','lite'])$(id).onclick=()=>{
  quality(id==='lite')
  try{localStorage.setItem('campus-quality',id)}catch{}
 }
 scene.traverse(o=>{if(o.material?.isShaderMaterial&&o.renderOrder===-10)o.renderOrder=1000})
 const climate=seasonal(scene,pack,trees,bytes)
 const ambient=new T.HemisphereLight(0xc0dfff,0xffcfb0,0)
 scene.add(ambient)
 const pools=new T.Group()
 const tex=document.createElement('canvas');tex.width=tex.height=128
 const tc=tex.getContext('2d'),g=tc.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#ffffff85');g.addColorStop(1,'#ffffff00');tc.fillStyle=g;tc.fillRect(0,0,128,128)
 const disc=new T.PlaneGeometry(1,1),texture=new T.CanvasTexture(tex)
 function pool(x,z,w,h,level,tint=0xffcf8a,opacity=.26){
  const o=new T.Mesh(disc,new T.MeshBasicMaterial({color:tint,map:texture,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}))
  o.rotation.x=-Math.PI/2;o.scale.set(w,h,1);o.position.set(x,level,z);pools.add(o)
 }
 for(const z of [352,330,308,278,256,234,211,187])for(const side of [-1,1])
  pool(166.3-.017*(360-z)+side*4.2,z,13,17,.177)
 for(let x=142;x<196;x+=9)pool(x,370,14,17,.06)
 for(let x=-199;x<-90;x+=19)for(const z of [-162,-150])pool(x,z,33,24,.143,0xbadeff,.22)
 for(let x=-60;x<20;x+=26)for(let z=50;z<150;z+=29)pool(x,z,50,52,.13,0xd2edfa,.18)
 for(let x=-165;x<-92;x+=32)for(let z=-325;z<-188;z+=40)pool(x,z,60,66,.21,0xd2edfa,.17)
 scene.add(pools)
 const mini=$('mini').getContext('2d'),base=document.createElement('canvas')
 base.width=base.height=1000
 const ctx=base.getContext('2d'),img=ctx.createImageData(1000,1000)
 const colors=[[20,44,52],[36,76,75],[45,86,85],[99,147,136],[177,211,194]]
 for(let i=0;i<1e6;i++){
  const c=colors[bytes[50000000+i]],k=i*4
  img.data[k]=c[0];img.data[k+1]=c[1];img.data[k+2]=c[2];img.data[k+3]=255
 }
 ctx.putImageData(img,0,0)
 const ground=()=>.012+bytes[51000000+Math.floor(p.x*5+2500)+5000*Math.floor(p.z*5+2500)]/100
 const keys=new Set(),p={x:0,z:0},v=new T.Vector2()
 const life=campusLife(scene,nav,p,hero)
 const club=community(scene,hero,p,nav,spots,life,a=>.012+(bytes[51000000+Math.floor(a.x*5+2500)+5000*Math.floor(a.z*5+2500)]||0)/100,()=>release())
 $('use').onclick=()=>{life.interact();life.hud();if(!$('menu').hidden){stopStick();keys.clear();$('settings').hidden=true}}
 function leap(){life.jump(yaw);life.hud();wake=true;idle=0}
 $('leap').onclick=e=>{if(!e.detail)leap()}
 $('leap').onpointerdown=e=>{
  if(e.button===0){e.preventDefault();leap()}
 }
 $('buy').onclick=()=>{life.buy();life.hud()}
 $('cancel').onclick=()=>$('menu').hidden=true
 const stick=$('stick'),axis=new T.Vector2()
 let finger=null
 function stopStick(){
  finger=null;axis.set(0,0);stick.firstElementChild.style.transform=''
 }
 function moveStick(e){
  if(e.pointerId!==finger)return
  const b=stick.getBoundingClientRect(),limit=b.width*.32
  const dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2
  axis.set(turned?dy:dx,turned?-dx:dy).divideScalar(limit).clampLength(0,1)
  if(axis.length()<.12)axis.set(0,0)
  stick.firstElementChild.style.transform='translate('+axis.x*limit+'px,'+axis.y*limit+'px)'
 }
 stick.onpointerdown=e=>{
  if(finger!==null)return
  finger=e.pointerId;stick.setPointerCapture(finger);$('settings').hidden=true;moveStick(e)
 }
 stick.onpointermove=moveStick
 stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{if(e.pointerId===finger)stopStick()}
 let yaw=0,pitch=.21,targetYaw=0,targetPitch=.21,zoom=5.1,dist=5,drag,idx=0,frames=0,avg=0,lightTime=''
 let full=false
 const original=$('original')
 let opening
 function loadOriginal(){
  if(opening)return opening
  return opening=unpack('legacy').then(buffer=>{
   window.attachCampus=doc=>{
    doc.defaultView.campusBuffer=raw
    doc.addEventListener('keydown',e=>{
     if(full&&e.code==='KeyM'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){
      e.preventDefault();toggleMap()
     }
    })
    const watcher=new MutationObserver(()=>{
     if(!doc.body.dataset.ready)return
     watcher.disconnect()
     for(const id of ['glb-bytes','before-bytes','compare-bytes'])doc.getElementById(id).textContent=''
     if(full)doc.getElementById('viewport').focus({preventScroll:true})
    })
    watcher.observe(doc.body,{attributes:true,attributeFilter:['data-ready']})
   }
   original.srcdoc=new TextDecoder().decode(buffer).replace('src="viewer.js"','src="viewer.js?v=26hd"')
  })
 }
 function toggleMap(){
  $('menu').hidden=true
  stopStick()
  full=!full;keys.clear();v.set(0,0);avg=0;drag=null;targetYaw=yaw;targetPitch=pitch
  $('switchLabel').textContent=full?'返回第三人称':'3D 模型'
  $('switch').setAttribute('aria-pressed',String(full))
  $('settings').hidden=true
  document.body.dataset.mode=full?'map':'walk'
  original.hidden=!full
  if(full){
   loadOriginal().catch(()=>{opening=null;if(full){toggleMap();alert('模型下载失败，请检查网络后重试。')}})
   original.contentDocument?.getElementById('viewport')?.focus({preventScroll:true})
  }else canvas.focus()
  wake=true;idle=0;frames=0;time=performance.now()
 }
 $('switch').onclick=toggleMap
 function jump(i){
  life.reset()
  stopStick()
  if(full)toggleMap()
  club.hide()
  idx=i;const [,x,z,a]=spots[i]
  Object.assign(p,nav.spawn(x,z));keys.clear();v.set(0,0);yaw=targetYaw=a;pitch=targetPitch=([1,2,4,8,9].includes(i)?.044:i>=14?.11:.21);hero.root.rotation.y=-yaw
  avg=0;hero.root.position.y=ground();dist=zoom;canvas.focus();$('settings').hidden=true
 }
 for(const i of [20,5,6,21,17,18,19,...Array.from({length:17},(_,j)=>j).filter(j=>j!==5&&j!==6)])$('jump').add(new Option(spots[i][0],i))
 $('jump').onchange=e=>{if(e.target.value!=='')jump(+e.target.value);e.target.value=''}
 $('reset').onclick=()=>jump(0)
 $('env').onclick=()=>{$('settings').hidden=!$('settings').hidden;keys.clear();stopStick()}
 // A multitouch gesture can suppress the browser's next synthetic click.
 let touchButton
 const ui=document.querySelector('.ui')
 ui.addEventListener('touchstart',e=>{
  if(e.target.closest('#drawer,#hunt')){touchButton=null;return}
  const button=e.target.closest('button')
  touchButton=button&&button!==$('leap')&&e.touches.length===1?button:null
 },{passive:true})
 ui.addEventListener('touchcancel',()=>touchButton=null)
 ui.addEventListener('touchend',e=>{
  const btn=touchButton
  touchButton=null
  if(!btn||e.touches.length||!e.cancelable)return
  const pt=e.changedTouches[0]
  if(btn.contains(document.elementFromPoint(pt.clientX,pt.clientY))){
   e.preventDefault()
   btn.click()
  }
 },{passive:false})
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(club.games.active){if(e.code==='Escape')club.games.close();return}
  if(club.open){if(e.code==='Escape')club.hide();return}
  if(e.target.tagName==='INPUT')return
  if(!$('menu').hidden){if(e.code==='Escape')$('menu').hidden=true;return}
  if(e.code==='Escape'){$('settings').hidden=true;canvas.focus();keys.clear();return}
  if(/INPUT|SELECT/.test(e.target.tagName))return
  if(club.hunt.active){
   if(['KeyM','KeyR','Space','KeyF','KeyE'].includes(e.code)){
    e.preventDefault()
    if(!e.repeat&&['Space','KeyF'].includes(e.code))club.hunt.act()
    if(!e.repeat&&e.code==='KeyR')club.hunt.alt()
    return
   }
  }
  if(e.code==='KeyM'&&!e.repeat){toggleMap();return}
  if(full)return
  if(e.code==='Space'||e.code==='KeyF'){
   e.preventDefault()
   if(!e.repeat&&$('menu').hidden){
    if(e.code==='Space')leap()
    else if(!$('use').hidden)$('use').click()
   }
   return
  }
  if(e.code==='KeyR'){jump(idx);return}
  if(['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyQ','KeyE'].includes(e.code)){e.preventDefault();keys.add(e.code)}
 })
 addEventListener('keyup',e=>keys.delete(e.code))
 const release=()=>{keys.clear();v.set(0,0);drag=null;stopStick()}
 $('rotate').onclick=()=>{
  release();forceWide=!forceWide;resize();wake=true;idle=0
 }
 addEventListener('resize',release)
 addEventListener('blur',release);document.addEventListener('visibilitychange',release)
 let lastX,lastY
 canvas.onpointerdown=e=>{if(full||drag!=null)return;if(club.open)club.hide();canvas.focus();$('settings').hidden=true;canvas.setPointerCapture(e.pointerId);drag=e.pointerId;lastX=e.clientX;lastY=e.clientY}
 canvas.onpointermove=e=>{if(e.pointerId===drag){
  const dx=e.clientX-lastX,dy=e.clientY-lastY
  if(club.hunt.active){club.hunt.turn(turned?dy:dx,turned?-dx:dy);lastX=e.clientX;lastY=e.clientY;return}
  targetYaw+=(turned?dy:dx)*(e.pointerType==='touch'?.008:.004)
  targetPitch=clamp(targetPitch+(turned?-dx:dy)*.003,-.11,.56)
  lastX=e.clientX;lastY=e.clientY
 }}
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{if(drag===e.pointerId)drag=null}
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onwheel=e=>{if(full)return;e.preventDefault();zoom=clamp(zoom+Math.sign(e.deltaY)*.45,2.2,8) }
 const held=(...k)=>Number(k.some(x=>keys.has(x)))
 function step(dt){
  targetYaw+=dt*1.95*(held('KeyE','ArrowRight')-held('KeyQ','ArrowLeft'))
  const follow=1-Math.exp(-dt*20)
  yaw+=(targetYaw-yaw)*follow;pitch+=(targetPitch-pitch)*follow
  const sx=Math.sin(yaw),cz=Math.cos(yaw)
  let f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown'),r=held('KeyD')-held('KeyA')
  f-=axis.y;r+=axis.x
  if(club.open){f=0;r=0}
  const speed=(life.power.active===1?19:life.airborne?17:life.riding?8.5:held('ShiftLeft','ShiftRight')||axis.length()>.92?7:2.65)/Math.max(1,Math.hypot(f,r))
  const accel=life.riding?1-Math.exp(-dt*(f||r?2.3:5)):follow
  v.x+=((sx*f+cz*r)*speed-v.x)*accel;v.y+=((sx*r-cz*f)*speed-v.y)*accel
  const bx=p.x,bz=p.z
  life.move(dt,v.x*dt,v.y*dt)
  const actual=Math.hypot(p.x-bx,p.z-bz)/dt
  avg+=(actual-avg)*(1-Math.exp(-dt*16))
  if(f||r){
   const a=Math.atan2(-v.x,-v.y)-hero.root.rotation.y
   hero.root.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-dt*15))
  }
  let floor=ground()+life.lift


  hero.root.position.set(p.x,T.MathUtils.lerp(hero.root.position.y,floor,1-Math.exp(-dt*38)),p.z)
  hero.pose(avg,dt,life)
  const size=life.power.scale,desired=zoom*(size<1?.3:size>1?2.15:1)
  const allowed=life.lift>4?desired:nav.boom(p.x,p.z,-sx,cz,Math.max(dist,desired))
  dist=Math.min(allowed,dist+(desired-dist)*(1-Math.exp(-dt*8)))
  hero.root.visible=dist>.52
  const eye=hero.root.position.y+1.42*size,viewPitch=pitch+.52*Math.min(life.lift/28,1)
  camera.position.set(p.x-sx*dist,eye+Math.tan(viewPitch)*dist,p.z+cz*dist)
  camera.rotation.order='YXZ';camera.rotation.set(-viewPitch,-yaw,0)
  camera.fov=58+clamp((avg-3)*1.4,0,5);camera.updateProjectionMatrix()
 }
 function hud(){
  mini.fillStyle='#142c34';mini.fillRect(0,0,370,306)
  mini.drawImage(base,500+p.x-118,500+p.z-98,236,196,0,0,370,306)
  club.markers(mini);mini.save();mini.translate(185,153);mini.rotate(yaw)
  mini.fillStyle='#a5f9d437';mini.beginPath();mini.moveTo(0,0);mini.arc(0,0,68,-2.12,-1.02);mini.fill()
  mini.fillStyle='#f7d17e';mini.strokeStyle='#10272e';mini.lineWidth=3;mini.beginPath();mini.moveTo(0,-17);mini.lineTo(12,13);mini.lineTo(0,8);mini.lineTo(-12,13);mini.closePath();mini.stroke();mini.fill();mini.restore()
  let near=120,title='校园步道'
  for(const [name,x,z] of spots){const d=Math.hypot(p.x-x,p.z-z);if(d<near){near=d;title=name}}
  $('place').textContent=(turned?'':'汾东校区 · ')+title
  life.hud()
  $('speed').textContent=life.airborne?'高度 '+Math.round(life.lift)+' m':life.riding?'骑行 '+(avg*3.6).toFixed(1)+' km/h':avg<.08?'第三人称':(avg>3?'跑步  ':'步行  ')+avg.toFixed(1)+' m/s'
 }
 jump(0)
 let last=performance.now(),lastHud=0,time=last,idle=0

 for(const e of ['keydown','pointermove','pointerdown','wheel','resize','change','input','focus'])addEventListener(e,()=>{wake=true;idle=0})
 function render(now){
  const dt=clamp((now-last)/1000,.001,.16);
  if(club.hunt.active&&full)toggleMap()
  if(full||club.games.active){last=now;requestAnimationFrame(render);return}
  if(!club.hunt.active&&climate.animated&&!keys.size&&finger===null&&!drag&&!wake&&avg<.01&&v.lengthSq()<.0001&&Math.abs(yaw-targetYaw)<.0001&&Math.abs(pitch-targetPitch)<.0001&&now-climate.last<33){requestAnimationFrame(render);return}
  if(!club.team.active&&!life.busy&&!climate.animated&&!keys.size&&finger===null&&avg<.01&&v.lengthSq()<.0001&&Math.abs(yaw-targetYaw)<.0001&&Math.abs(pitch-targetPitch)<.0001&&!wake){
   idle+=dt
   if(idle>4){last=now;frames=0;time=now;requestAnimationFrame(render);return}
  }else idle=0
  last=now;wake=false
  if(club.hunt.active){
   const f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown')-axis.y,r=held('KeyD')-held('KeyA')+axis.x
   club.hunt.turn(300*dt*(held('ArrowRight')-held('ArrowLeft')),0)
   club.hunt.step(dt,camera,club.open?0:f,club.open?0:r)
  }else step(dt)
  club.update(dt)
  light.beforeFrame(camera)
  if(scene.fog)scene.fog.density=eco?.009:.0041
  const mode=document.body.dataset.light+$('hour').textContent
  if(mode!==lightTime){
   lightTime=mode;const night=$('readout').textContent.includes('夜间')
   for(const [m,power] of lamps)m.emissiveIntensity=night?power:.15
   pools.visible=night;ambient.intensity=night?.46:0
   renderer.toneMappingExposure=night?1.58:1.01
  }
  if(eco)renderer.shadowMap.needsUpdate=false
  const shadow=renderer.shadowMap.needsUpdate
  for(const [o,b,max,high,lod] of nearby){
   if(lod)o.geometry=b.center.distanceToSquared(camera.position)>(eco?31:54)**2?lod:high
   let range=max===178?125:275
   if(eco)range=max===178?92:150
   if(eco&&/^(gardenstem|grass18|bark18|EZ19_trim|EZ19_shrub)/.test(o.material.name))range=36
   o.visible=b.center.distanceToSquared(camera.position)<(range+b.radius)**2
  }
  greens(camera.position,full,eco,false,eco)
  climate.update(camera,now,eco)
  renderer.render(scene,camera)
  if(!club.hunt.active&&(now-lastHud>80||!lastHud)){hud();lastHud=now}
  if(!shadow)frames++
  if(frames<=1){time=now}
  if(now-time>1150&&frames>5){
   const fps=frames*1000/(now-time)
   $('fps').textContent=Math.round(fps)+' FPS'
   time=now;frames=0
  }
  if(document.body.dataset.ready!=='true')document.body.dataset.ready='true'
  requestAnimationFrame(render)
 }
 if(location.hash==='#qa')window.qa={club,life,jump,p,v,nav,step,keys,camera,renderer,hero,info:()=>({x:p.x,z:p.z,dist,yaw,avg,draws:renderer.info.render.calls,tris:renderer.info.render.triangles})}
 requestAnimationFrame(render)
}
main().catch(e=>{$('step').textContent='载入失败 · '+e.message;document.body.dataset.ready='error';console.error(e)})
