import * as T from 'three'
import {branches,leafMaterial} from './season.mjs'
import plants from './plants.json'
export function landscape(scene,existing,pack){
 let seed=137
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const groups=[],materials=[],geos=[],leaves=[],leafMats=[]
 const sheet=document.createElement('canvas');sheet.width=sheet.height=128
 const ctx=sheet.getContext('2d')
 let n=565
 function random(){n=Math.imul(48271,n)>>>0;return n/4294967296}
 for(let i=0;i<90;i++){
  const y=6+random()*107,x=64+(random()-.5)*111*Math.sin(y*.024+.2)
  ctx.save();ctx.translate(x,y);ctx.rotate(random()*Math.PI)
  const l=110+Math.floor(random()*145)
  ctx.fillStyle='rgb('+l+','+l+','+l+')'
  ctx.beginPath();ctx.moveTo(-11,0);ctx.quadraticCurveTo(0,-10,11,0);ctx.quadraticCurveTo(0,10,-11,0);ctx.fill()
  ctx.restore()
 }
 const spray=new T.CanvasTexture(sheet)
 const rootShade=document.createElement('canvas');rootShade.width=rootShade.height=64
 const sc=rootShade.getContext('2d'),grad=sc.createRadialGradient(32,32,0,32,32,32)
 grad.addColorStop(0,'#122717a8');grad.addColorStop(.52,'#12271765');grad.addColorStop(1,'#12271700')
 sc.fillStyle=grad;sc.fillRect(0,0,64,64)
 const shadow=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(rootShade),depthWrite:false}),plants.length+existing.length)
 let si=0
 const shades=[0x4c7f35,0x7c9e40,0x2d634c,0x387044,0xa09d36,0x7e3340]
 function detail(k){
  const mesh=new T.BufferGeometry(),v=[],uv=[],ids=[]
  const tree=k<3
  for(let i=0;i<(tree?68:31);i++){
   const a=i*2.4,t=random(),sn=Math.sin(a),cs=Math.cos(a),r=tree?(k===2?2.2*(1-t)+.25:(k?2.02:2.4)*Math.sin(t*2.78+.28)*(.48+.64*random())):.89
   const x=cs*r*(tree?1:1.29),z=sn*r,y=tree?2.04+t*5.11+(k===2?0:1.03):.32+t*.29
   const size=tree?1.01+random()*.47:.36+random()*.23
   const j=v.length/3,tilt=(random()-.5)*1.42,ca=Math.cos(tilt),sa=Math.sin(tilt)
   for(const [u,w] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    const U=ca*u+sa*w,W=ca*w-sa*u;v.push(x+size*(sn*U+cs*W*.45),y+size*W*.85,z+size*(-cs*U+sn*W*.45));uv.push((u+1)/2,(w+1)/2)
   }
   ids.push(j,j+1,j+2,j,j+2,j+3)
  }
  mesh.setAttribute('position',new T.Float32BufferAttribute(v,3));mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));mesh.setIndex(ids);mesh.computeVertexNormals()
  return mesh
 }
 function geometry(kind,far){
  const verts=[],colors=[],index=[]
  const tree=kind<3
  function lump(x,y,z,w,h,d,col,rings=4,n=7,trunk=false){
   const start=verts.length/3
   for(let i=0;i<=rings;i++)for(let j=0;j<n;j++){
    const t=i/rings,a=j*6.283185/n+.23*i
    const f=trunk?1-.55*t:Math.sin(t*Math.PI)*(.83+.36*rnd())
    const v=trunk?t*2-1:-Math.cos(Math.PI*t)
    verts.push(x+w*f*Math.cos(a),y+h*v,z+d*f*Math.sin(a))
    const c=new T.Color(col).multiplyScalar((.52+.69*t)*(.89+.21*rnd()))
    colors.push(c.r,c.g,c.b)
    if(i>0){
     const b=start+(i-1)*n+j,k=start+(i-1)*n+(j+1)%n
     index.push(b,b+n,k,k,b+n,k+n)
    }
   }
  }
  const pine=kind===2,H=[5.8,6.45,4.6][kind],R=[2.45,2,1.86][kind]
  if(tree){
   lump(0,H*.46,0,.205,H*.46,.205,0x735443,2,7,true)
   lump(0,.62,0,.218,.62,.218,0xe4ddcc,1,6,true)
   if(pine){
    for(let i=0;i<5;i++)lump(0,2+i*1.24,0,2.15-i*.32,1.73,2.15-i*.32,0x36674d,3,far?6:10)
   }else{
    const tone=kind===0?0x538034:0x85a93b
    lump(0,H,0,R,kind?3:2.26,R,tone,5,9)
    const count=far?5:23
    for(let j=0;j<count;j++){
     let a=j*2.4,t=(j+.5)/count,r=R*(.58+.31*Math.sin(t*Math.PI)),size=R*(.34+.24*rnd())
     const x=Math.cos(a)*r,z=Math.sin(a)*r
     lump(x,H+(t-.48)*(kind?4.3:3.4),z,size,size*(kind?1.41:1.08),size,
      kind?0x97b949:0x60933f,far?3:4,far?5:7)
     if(!far&&j<7){
      for(let k=1;k<=4;k++)lump(x*k/4,2.2+k*.4,z*k/4,.13,.45,.13,0x705139,1,4,true)
     }
    }
   }
  }else{
   const tone=shades[kind]
   lump(0,.36,0,1.19,.4,.82,tone)
   for(let k=0;k<(far?3:13);k++){
    const x=2*rnd()-1,z=1.28*rnd()-.64
    lump(x,.31+rnd()*.17,z,.45,.26+rnd()*.19,.41,tone,4,7)
   }
   if(!far)for(let j=0;j<25;j++){
    const x=rnd()*2.55-1.27,z=(rnd()>.5?1:-1)*(.72+.29*rnd()),h=.2+rnd()*.31
    for(let k=-1;k<=1;k++){
     const b=verts.length/3
     verts.push(x-.043,0,z,x+.043,0,z,x+k*.16,h,z+.09)
     colors.push(.04,.12,.025,.06,.14,.025,.3,.52,.09)
     index.push(b,b+1,b+2)
    }
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(index);g.computeVertexNormals();g.computeBoundingSphere()
  return g
 }
 const table=new Map()
 for(const [x,z,k,s,yaw] of [...plants,...existing]){
  const id=[Math.floor(x/70),Math.floor(z/70),k].join('/')
  if(!table.has(id))table.set(id,[])
  table.get(id).push([x,z,k,s,yaw])
 }
 const bare=branches()
 const bark=new T.MeshLambertMaterial({vertexColors:true})
 const mtx=new T.Object3D()
 for(const list of table.values()){
  const k=list[0][2]
  if(!geos[k]){
   geos[k]=[geometry(k,false),geometry(k,true)]
   leaves[k]=detail(k)
   leafMats[k]=k<3?leafMaterial(pack,k):new T.MeshLambertMaterial({map:spray,alphaTest:.33,side:T.DoubleSide,color:shades[k]})
   materials[k]=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  }
  const batch=new T.InstancedMesh(geos[k][0],materials[k],list.length)
  const skeleton=k<2?new T.InstancedMesh(bare,bark,list.length):null
  if(skeleton)scene.add(skeleton)
  const extra=new T.InstancedMesh(leaves[k],leafMats[k],list.length)
  extra.castShadow=true
  if(skeleton)skeleton.castShadow=true
  list.forEach(([x,z,k,s,yaw],i)=>{
   mtx.position.set(x,.03,z);mtx.rotation.y=yaw;mtx.scale.setScalar(s);mtx.updateMatrix()
   batch.setMatrixAt(i,mtx.matrix);extra.setMatrixAt(i,mtx.matrix);skeleton?.setMatrixAt(i,mtx.matrix)
   extra.setColorAt(i,new T.Color().setRGB(.76+.44*random(),.85+.24*random(),.79+.3*random()))
   mtx.rotation.set(-Math.PI/2,0,0);mtx.position.y=.047;mtx.scale.set(s*(k<3?6.4:3.7),s*(k<3?5.7:3.1),1);mtx.updateMatrix()
   shadow.setMatrixAt(si++,mtx.matrix);mtx.rotation.set(0,0,0)
  })
  batch.computeBoundingSphere();batch.castShadow=true;scene.add(batch)
  scene.add(extra);groups.push([batch,k,extra,skeleton])
 }
 scene.add(shadow)
 const palettes=[
 [0xefaac0,0x78a638,0x397957,0x679735,0xb6b956,0xa64059],
 shades,
 [0xc7541c,0xf9b638,0x37654c,0x939441,0xea912d,0xa53a29],
 [0x805c48,0x83604c,0x325649,0x675336,0x975e35,0x722e26]]
 const original=geos.map(pair=>pair.map(g=>g.getAttribute('color').array.slice()))
 let last=''
 return (eye,full,eco,cast,compact)=>{
  const season=+document.body.dataset.climate,snow=season===3&&document.getElementById('snow').checked
  if(last!==season+'_'+snow){
   last=season+'_'+snow
   for(let k=0;k<6;k++){
    const tint=new T.Color(palettes[season][k])
    leafMats[k].color.copy(tint)
    if(k<3)leafMats[k].color.multiplyScalar(1.03)
    if(snow&&k>=2)leafMats[k].color.lerp(new T.Color(0xeaf1fb),.58)
    for(let n=0;n<2;n++){
     const g=geos[k][n],a=g.attributes.color,p=g.attributes.position,src=original[k][n],norm=g.attributes.normal
     for(let i=0;i<a.count;i++){
      if(k<3&&(p.getY(i)<1.43||src[i*3]>src[i*3+1]*1.1))continue
      const lum=.4+.72*Math.min(1,Math.max(src[i*3],src[i*3+1],src[i*3+2])/(k===0?.31:k===1?.44:k===2?.14:.25))
      const c=tint.clone().multiplyScalar(lum*(k>=3?.67:.81))
      if(snow&&k>=2)c.lerp(new T.Color(0xdce7ef),T.MathUtils.smoothstep(norm.getY(i),-.6,.54))
      a.setXYZ(i,c.r,c.g,c.b)
     }
     a.needsUpdate=true
    }
   }
   shadow.material.opacity=snow?.44:season===3?.48:.95
  }
  for(const [o,k,extra,skeleton] of groups){
   const d=o.boundingSphere.center.distanceTo(eye)-o.boundingSphere.radius
   const visible=cast||d<(compact?(k<3?105:56):(k<3?194:105))
   const close=d<(compact?21:eco?30:65)
   if(skeleton)skeleton.visible=visible&&d<(season===3?115:compact?24:eco?32:72)
   extra.visible=close&&(k>=2||season!==3)&&!(season===3&&k>=3&&snow)
   o.visible=visible&&!(k<2&&(season===3||close))
   o.geometry=geos[k][close&&(!eco||d<11)?0:1]
  }
 }
}
