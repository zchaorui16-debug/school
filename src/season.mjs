import * as T from 'three'
import plants from './plants.json'
const $=id=>document.getElementById(id)
const clock={value:0},season={value:1},cover={value:0}
export async function loadPack(){
 const files={"ash_color":"assets/ash_color.png","aspen_color":"assets/aspen_color.png","oak_color":"assets/oak_color.png","pine_color":"assets/pine_color.png","snow":"assets/snow.jpg","normal":"assets/normal.jpg"}
 const tex={}
 await Promise.all(Object.entries(files).map(async ([key,url])=>{
  const t=await new T.TextureLoader().loadAsync(url)
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2
  tex[key]=t
 }))
 return tex
}
export function leafMaterial(pack,k){
 const m=new T.MeshLambertMaterial({side:T.DoubleSide,alphaTest:.34,map:[pack.ash_color,pack.aspen_color,pack.pine_color][k]})
 m.customProgramCacheKey=()=>"sprig"+k
 m.onBeforeCompile=s=>{
  s.uniforms.t=clock;s.uniforms.seas=season;s.uniforms.oak={value:pack.oak_color}
  s.vertexShader='varying vec2 branch;uniform float t;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    branch=vec2(fract(sin(instanceMatrix[3].x*45.+instanceMatrix[3].z)*442.12),position.y);
    transformed.x+=uv.y*.076*sin(1.67*t+position.z+instanceMatrix[3].x);
    transformed.z+=uv.y*.04*cos(2.2*t+position.x+instanceMatrix[3].z);`)
  s.fragmentShader='varying vec2 branch;uniform float seas;uniform sampler2D oak;\n'+s.fragmentShader.replace('#include <map_fragment>',`vec4 twig=texture2D(map,vMapUv);
   if(branch.x<.33&&${k}<2)twig=texture2D(oak,vMapUv);
   if(${k}<2){
    if(seas<.5&&${k}==0){
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.85,.75),.48*smoothstep(.23,.75,twig.g));
     if(branch.x<.33)diffuseColor.rgb=vec3(.29,.49,.086);
     else diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.72,.79),smoothstep(.14,.54,twig.g)*.64);
    }
    if(seas>1.5&&seas<2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.63,.07,.015),branch.x*.65);
    if(seas>.5&&seas<1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.076,.291,.046),branch.x*.49);
    diffuseColor.rgb*=.54+.85*smoothstep(2.,7.,branch.y);
   }
   diffuseColor*=vec4(vec3(.32+twig.g*1.08),twig.a);`)
 }
 return m
}
function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
export function branches(){
 const r=rng(41),verts=[],indices=[],colors=[]
 function rod(a,b,w,level){
  const axis=b.clone().sub(a).normalize()
  const u=new T.Vector3().crossVectors(axis,new T.Vector3(.01,.02,1)).normalize(),v=axis.clone().cross(u)
  const base=verts.length/3,N=level===0?7:4
  for(let j=0;j<2;j++)for(let i=0;i<N;i++){
   const t=i*Math.PI*2/N,R=w*(j?.6:1)
   verts.push(...(j?b:a).clone().addScaledVector(u,Math.cos(t)*R).addScaledVector(v,Math.sin(t)*R).toArray())
   colors.push(...(a.y<1?[.65,.63,.56]:[.114,.066,.039]))
   if(!j){const n=base+i,l=base+(i+1)%N;indices.push(n,l,l+N,n,l+N,n+N)}
  }
  if(level>0&&level<4){
   for(let i=0;i<2;i++){
    const a1=Math.PI*2*r()
    rod(b,b.clone().addScaledVector(axis,.83/level).add(new T.Vector3(Math.cos(a1)*.68/level,.61/level,Math.sin(a1)*.68/level)),w*.57,level+1)
   }
  }
 }
 const V=(x,y,z)=>new T.Vector3(x,y,z)
 rod(V(0,0,0),V(0,1.22,0),.173,0)
 rod(V(0,1.22,0),V(.055,4.3,.03),.138,0)
 rod(V(.055,4.3,.03),V(-.14,7.83,.28),.068,0)
 for(let j=0;j<11;j++){
  const a=j*2.4,h=2.18+j*.39,w=1.14+r()*.61-j*.066
  rod(V(.01,h,0),V(w*Math.cos(a),h+.83+r()*.77,w*Math.sin(a)),.073-j*.0036,1)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();return g
}
function surface(m,pack,ground){
 const old=m.onBeforeCompile
 m.onBeforeCompile=function(s,r){
  old.call(this,s,r)
  Object.assign(s.uniforms,{frost:cover,snowDiffuse:{value:pack.snow},snowNormal:{value:pack.normal},quarter:season})
  s.vertexShader='varying vec3 outdoorPoint;\n'+s.vertexShader.replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
    vec4 q=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    q=instanceMatrix*q;
    #endif
    outdoorPoint=(modelMatrix*q).xyz;`)
  s.fragmentShader='varying vec3 outdoorPoint;uniform float frost,quarter; uniform sampler2D snowDiffuse,snowNormal;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec2 coord=outdoorPoint.xz;
   float top=smoothstep(.15,.83,inverseTransformDirection(normal,viewMatrix).y);
   float grain=texture2D(snowDiffuse,coord/3.8).r;
   float variation=texture2D(snowNormal,coord/5.).g;
   float breakup=texture2D(snowDiffuse,coord/17.).g;
   float amount=frost*top;
   ${ground?'amount*=.98;':'amount*=smoothstep(.19,.66,variation);'}
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.806,.93)*clamp(.75+(grain-.67)*1.35+(variation-.5)*.46+(breakup-.7)*.55,.36,1.06),amount);
   `)
 }
 m.customProgramCacheKey=()=>ground?'snowGround':'snowPlant'
}
function undergrowth(scene,points,field){
 const r=rng(891),patches=new Map(),tmp=new T.Object3D()
 const geometry=new T.BufferGeometry(),v=[],c=[],ids=[]
 for(let i=0;i<42;i++){
  const a=r()*6.28,x=r()*1.9-.95,z=r()*1.46-.73,h=.18+r()*.34,k=v.length/3
  v.push(x-.029,0,z,x+.029,0,z,x+.115*Math.cos(a),h,z+.115*Math.sin(a))
  c.push(.06,.125,.012,.06,.13,.015,.47,.62,.09);ids.push(k,k+1,k+2)
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(v,3));geometry.setAttribute('color',new T.Float32BufferAttribute(c,3));geometry.setIndex(ids);geometry.computeVertexNormals()
 const blades=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide}),fall=new T.MeshLambertMaterial({side:T.DoubleSide})
 const petal=new T.IcosahedronGeometry(.065,0)
 const leaf=new T.CircleGeometry(1,6);leaf.rotateX(-Math.PI/2)
 const groups=[]
 for(const [x,z,k,scale] of points){
  const key=Math.floor(x/54)+','+Math.floor(z/54)
  if(!patches.has(key))patches.set(key,[[],[],[]])
  const list=patches.get(key)
  if(k>=3){
   for(let i=0;i<2;i++)list[0].push([x+.2*r(),.025,z+(i?1:-1)*.91,r()*2,scale,scale,scale,0xffffff])
   for(let i=0;i<10;i++){
    const t=r()*6.28
    list[1].push([x+Math.sin(t)*scale*(.64+.58*r()),(.55+r()*.26)*scale,z+Math.cos(t)*scale*.69,t,1.18,.7,1.24,r()<.5?0xffddb8:0xff97ac])
   }
  }
  for(let i=0;i<(k<3?72:5);i++){
   const a=r()*6.28,d=k<3?1+r()*7:r()*1.9,u=x+Math.sin(a)*d,w=z+Math.cos(a)*d
   const off=Math.floor(u*5+2500)+5000*Math.floor(w*5+2500)
   if(field[off]<9)continue
   list[2].push([u,field[51000000+off]/100+.018+r()*.012,w,a,.075+r()*.068,1,.052+r()*.037,[0xde8430,0x99441d,0xffb638,0x9b371e][i%4]])
  }
 }
 for(const lists of patches.values())for(let j=0;j<3;j++){
  const entries=lists[j];if(!entries.length)continue
  const m=new T.InstancedMesh([geometry,petal,leaf][j],[blades,mat,fall][j],entries.length)
  entries.forEach(([x,y,z,a,w,h,d,col],i)=>{
   tmp.position.set(x,y,z);tmp.rotation.y=a;tmp.scale.set(w,h,d);tmp.updateMatrix()
   m.setMatrixAt(i,tmp.matrix);if(j)m.setColorAt(i,new T.Color(col))
  })
  m.computeBoundingSphere();scene.add(m);groups.push([m,j])
 }
 return (cam,k,eco)=>{
  blades.color.set([0xbbee91,0xa8c977,0xffb64b,0x98753b][k])
  for(const [m,j] of groups)m.visible=(j===0?k!==3:j===1?k===0:k===2)&&m.boundingSphere.distanceToPoint(cam.position)<(eco?23:45)
 }
}
function drift(scene){
 const r=rng(134),N=860,g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:N*3},()=>r()),3))
 const mat=new T.ShaderMaterial({
  uniforms:{t:clock,q:season,eye:{value:new T.Vector3()},pixel:{value:1}},
  transparent:true,depthWrite:false,
  vertexShader:`uniform float t,q,pixel;uniform vec3 eye;varying float phase,fade;varying vec3 tint;
  void main(){
   vec3 seed=position;
   float winter=step(2.5,q);
   phase=seed.z*192.+t*(1.7+seed.y*2.);
   vec3 p=seed*vec3(32.,12.,32.);
   p.y=mod(p.y-t*(.68+seed.x*.48+winter*.76),12.);
   p.x+=sin(phase*.6)*.45+t*.38;
   p.z+=cos(phase*.38)*.39;
   p.xz=mod(p.xz-eye.xz+16.,32.)-16.+eye.xz;
   vec4 v=modelViewMatrix*vec4(p,1.);
   fade=smoothstep(.65,2.,-v.z)*(1.-smoothstep(10.,16.,-v.z))*smoothstep(.02,.62,p.y)*(1.-smoothstep(9.,12.,p.y));
   if(p.z>360.&&p.z<374.&&p.x>136.&&p.x<197.&&p.y<7.5)fade=0.;
   gl_Position=projectionMatrix*v;gl_PointSize=clamp(pixel*(q<.5?29.:q<2.5?49.:14.)/max(.2,-v.z),1.,19.);
   tint=q<.5?vec3(1.,.72,.79):q<2.5?mix(vec3(.78,.24,.03),vec3(1.,.75,.22),seed.x):vec3(.96,.98,1.);
  }`,
  fragmentShader:`uniform float q;varying float phase,fade;varying vec3 tint;
  void main(){
   float a=sin(phase),b=cos(phase);vec2 p=mat2(a,b,-b,a)*(gl_PointCoord-.5);
   if(q<2.5)p.y*=1.1+abs(sin(phase*.68));
   float opacity=fade*(1.-smoothstep(.24,.5,length(p)));
   gl_FragColor=vec4(tint,opacity*.89);
  }`})
 const motes=new T.Points(g,mat);motes.frustumCulled=false;scene.add(motes)
 return (cam,k,eco,active)=>{
  motes.visible=active&&k!==1
  g.setDrawRange(0,Math.floor([370,0,230,N][k]*(eco?.6:1)))
  mat.uniforms.eye.value.copy(cam.position);mat.uniforms.pixel.value=innerHeight/820
 }
}
export function seasonal(scene,pack,trees,bytes){
 const visited=new Set()
 scene.traverse(o=>{
  const m=o.material;if(!o.isMesh||visited.has(m))return
  visited.add(m)
  if(/^(中轴草地|campus|base|步道方砖|路缘|grass18|校内主路|步道及广场连线)$/.test(m.name))surface(m,pack,true)
  if(/^(EZ19_|evergreen18|hedge|sunhedge|winehedge|greenhedge|wineleaf|sunleaf|实拍路段树冠)/.test(m.name))surface(m,pack,false)
 })
 const ground=undergrowth(scene,[...plants,...trees],bytes),air=drift(scene)
 const crowns=[...plants,...trees].filter(p=>p[2]<3)
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d'),rand=rng(601)
 for(let i=0;i<530;i++){
  const a=rand()*6.28,d=Math.pow(rand(),.61)*54
  ctx.fillStyle='rgba(15,29,27,'+(.13+rand()*.22)+')'
  ctx.beginPath();ctx.ellipse(64+d*Math.cos(a),64+d*Math.sin(a),3+rand()*5,1+rand()*3,a,0,6.29);ctx.fill()
 }
 const shade=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false,opacity:.54}),crowns.length)
 const matrix=new T.Object3D()
 crowns.forEach(([x,z,k,s,yaw],i)=>{
  const h=bytes[51000000+Math.floor(x*5+2500)+Math.floor(z*5+2500)*5000]/100
  matrix.position.set(x+1.82*s,h+.043,z-1.21*s)
  matrix.rotation.set(-Math.PI/2,0,yaw);matrix.scale.set(7.5*s,6*s,1)
  matrix.updateMatrix();shade.setMatrixAt(i,matrix.matrix)
 })
 scene.add(shade)
 let last=0,old=''
 return {last:0,animated:true,update(cam,now,eco){
  this.last=now
  const k=+document.body.dataset.climate,snow=k===3&&$('snow').checked
  this.animated=$('wind').checked&&!document.hidden
  if(this.animated)clock.value+=Math.min(.08,(now-last)*.001)
  last=now
  if(old!==k+':'+snow){
   shade.material.opacity=[.46,.68,.39,.08][k]
   old=k+':'+snow;season.value=k;cover.value=snow?1:0
   document.body.style.setProperty('--tint',['#ffd5df','#b4f1d8','#ffce8e','#cae9ff'][k])
   $('seasonTitle').textContent=['春 · 花开新绿','夏 · 绿荫长日','秋 · 金叶落庭',snow?'冬 · 初雪':'冬 · 晴日枯枝'][k]
   $('seasonHint').textContent=['春','夏','秋','冬'][k]
  }
  ground(cam,k,eco);air(cam,k,eco,this.animated&&(k!==3||snow))
  if(scene.fog)scene.fog.density*=[1.15,.96,1.08,snow?1.68:1.09][k]
 }}
}
