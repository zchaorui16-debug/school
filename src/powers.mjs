import * as T from 'three'
export const drinks=[
 ['珍珠奶茶','自由飞行',60,4,0xe4ab67],['柠檬水','闪电冲刺',45,3,0xffdd49],
 ['冰鲜柠檬水','冻结学生和猫咪',30,3,0x98e3ff],['芋圆葡萄','超级跳跃',60,4,0xb593eb],
 ['草莓摇摇奶昔','缩小至十分之一',60,4,0xff97b2],['棒打鲜橙','巨大化',30,4,0xff8f22],
 ['隐藏特调','能量绳摆荡',90,6,0x40e7d1]]
export function powers(scene,p,nav,hero,say){
 const buildings=[]
 for(const o of scene.children){
  if(!['building','supplied_building','massing'].includes(o.userData.role))continue
  const box=new T.Box3().setFromObject(o)
  if(box.max.y>5&&box.max.x-box.min.x<250)buildings.push({box,o})
 }
 const pts=new Float32Array(36),geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pts,3))
 const line=new T.Line(geo,new T.LineBasicMaterial({color:0x41fff6,depthTest:false,transparent:true}))
 line.renderOrder=5;line.frustumCulled=false;line.visible=false;scene.add(line)
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),0,65)
 let active=-1,swing=null,height=0,vertical=0,roof=false,safe=null,scale=1
 const bound=x=>T.MathUtils.clamp(x,-438,438)
 function top(x,z){
  ray.ray.origin.set(x,60,z)
  const targets=buildings.filter(({box:b})=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z)
  const hit=ray.intersectObjects(targets.map(b=>b.o),false).find(h=>h.point.y>2&&h.face.normal.y>.3)
  return hit?.point.y||0
 }
 function reset(){
  if(height&&safe){p.x=safe.x;p.z=safe.z}
  height=vertical=0;roof=false;swing=null;line.visible=false
 }
 function set(id){
  reset();active=id;scale=id===4?.1:id===5?3.6:1
  hero.root.scale.setScalar(scale)
  if(id>=0)say(drinks[id][1]+' · '+drinks[id][2]+' 秒')
 }
 function jump(yaw){
  if(active===3){
   if(!height||roof){if(!height)safe={...p};vertical=31;roof=false}
   return true
  }
  if(active!==6)return false
  if(swing){swing=null;vertical=Math.max(vertical,7);return true}
  if(!height)safe={...p}
  const sx=Math.sin(yaw),sz=-Math.cos(yaw)
  let best=Infinity,anchor=null
  for(const {box:b} of buildings){
   const x=T.MathUtils.clamp(p.x+sx*21,b.min.x,b.max.x),z=T.MathUtils.clamp(p.z+sz*21,b.min.z,b.max.z)
   const dx=x-p.x,dz=z-p.z,fwd=dx*sx+dz*sz,d=Math.hypot(dx,dz)
   const cost=Math.abs(d-23)+2*(d-fwd)
   if(fwd>4&&d<85&&cost<best){best=cost;anchor={x,z,y:b.max.y}}
  }
  if(!anchor){say('请面向附近的教学楼再发射');return true}
  swing={anchor,x:p.x,z:p.z,t:0,y:height};roof=false
  return true
 }
 function move(dt,dx,dz){
  if(active===1){
   if(Math.hypot(dx,dz)>.001){
    line.visible=true;line.material.color.setHex(0xffec51)
    pts.copyWithin(3,0,33);pts[0]=p.x+Math.random()*.28;pts[1]=.8+Math.random()*.35;pts[2]=p.z
    if(!pts[33]||Math.hypot(pts[33]-p.x,pts[35]-p.z)>20)for(let i=3;i<36;i+=3)pts.set(pts.slice(0,3),i)
    geo.attributes.position.needsUpdate=true
   }else line.visible=false
  }
  if(swing){
   const s=swing,a=s.anchor,q=Math.min(1,(s.t+=dt)/1.65)
   const arc=Math.sin(q*Math.PI/2)
   p.x=bound(s.x+(a.x-s.x)*(.5-.5*Math.cos(q*Math.PI)))
   p.z=bound(s.z+(a.z-s.z)*(.5-.5*Math.cos(q*Math.PI)))
   height=s.y+(a.y+2-s.y)*arc+5*Math.sin(q*Math.PI)
   line.visible=true;line.material.color.setHex(0x41fff6)
   for(let i=0;i<12;i++){
    const f=i/11
    pts.set([p.x+(a.x-p.x)*f,height+1.45+(a.y-height-1.45)*f-.65*Math.sin(f*Math.PI),p.z+(a.z-p.z)*f],3*i)
   }
   geo.attributes.position.needsUpdate=true
   if(q===1){swing=null;vertical=5;line.visible=false}
   return true
  }
  if(active===6)line.visible=false
  if(!height&&!vertical)return false
  const x=bound(p.x+dx),z=bound(p.z+dz),floor=top(x,z)
  if(floor<=height+.6){p.x=x;p.z=z}
  else if(!roof&&vertical<0&&!top(p.x,p.z)&&!nav.clearance(p.x,p.z)){reset();return true}
  const below=top(p.x,p.z)
  if(roof&&below>0){height=below;return true}
  roof=false
  height+=vertical*dt-5.5*dt*dt;vertical-=11*dt
  if(vertical<=0&&height<=below){
   height=below;vertical=0;roof=below>0
   if(!roof&&nav.clearance(p.x,p.z)<.65){
    try{Object.assign(p,nav.spawn(p.x,p.z))}catch{reset()}
   }
  }
  return true
 }
 return {jump,set,move,reset,get height(){return height},get scale(){return scale},get active(){return active},get swing(){return !!swing}}
}
