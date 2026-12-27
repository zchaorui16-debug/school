import * as T from 'three'
import {bicycle,drink} from './campus-life.mjs'
export function walker(){
 const root=new T.Group(), body=new T.Group();root.add(body)
 const navy=0x23354d,coat=0x1a817e,skin=0xeab48e,cream=0xfff4d9,hair=0x2c242b,bag=0xc37838
 function add(g,geo,col,x,y,z){
  const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,roughness:.86}));o.userData.fabric=col
  o.position.set(x,y,z);g.add(o);return o
 }
 function oval(g,c,x,y,z,w,h,d){
  const o=add(g,new T.SphereGeometry(1,16,12),c,x,y,z);o.scale.set(w,h,d);return o
 }
 function limb(g,c,r,l,y=0){return add(g,new T.CapsuleGeometry(r,l-2*r,6,12),c,0,y-l/2,0)}
 function joint(g,x,y,z){const o=new T.Group();g.add(o);o.position.set(x,y,z);return o}
 const torso=joint(body,0,.93,0)
 oval(torso,coat,0,.263,0,.248,.361,.16)
 oval(torso,coat,0,.056,0,.222,.134,.154)
 oval(torso,skin,0,.654,0,.14,.175,.139)
 oval(torso,hair,0,.73,.025,.152,.136,.151)
 oval(torso,hair,0,.66,.083,.143,.125,.103)
 oval(torso,cream,0,.51,.042,.228,.084,.179)
 oval(torso,navy,0,.24,.172,.21,.26,.11)
 oval(torso,bag,0,.244,.199,.187,.224,.108)
 oval(torso,navy,0,.17,.27,.163,.108,.052)
 add(torso,new T.BoxGeometry(.069,.047,.015),cream,0,.316,.3)
 const limbs=[]
 for(const side of [-1,1]){
  oval(torso,skin,.134*side,.652,0,.024,.042,.029)
  oval(torso,hair,.055*side,.655,-.13,.011,.014,.01)
  oval(torso,navy,.149*side,.338,-.097,.036,.2,.047)
  const hip=joint(body,.112*side,.91,0),knee=joint(hip,0,-.419,0)
  limb(hip,navy,.107,.52,.06);limb(knee,navy,.087,.48,.07)
  oval(knee,cream,0,-.415,-.045,.096,.074,.162)
  oval(knee,navy,0,-.376,-.026,.088,.066,.126)
  const arm=joint(torso,.246*side,.442,0),elbow=joint(arm,0,-.302,0)
  limb(arm,coat,.085,.425,.074);limb(elbow,coat,.068,.342,.05)
  oval(elbow,skin,0,-.301,0,.058,.084,.063)
  limbs.push({side,hip,knee,arm,elbow})
 }
 const shade=document.createElement('canvas');shade.width=shade.height=64
 const ctx=shade.getContext('2d'),gr=ctx.createRadialGradient(32,32,1,32,32,32)
 gr.addColorStop(0,'#000a');gr.addColorStop(1,'#0000');ctx.fillStyle=gr;ctx.fillRect(0,0,64,64)
 const shadow=new T.Mesh(new T.PlaneGeometry(1.35,.94),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.015;root.add(shadow)
 const bike=bicycle(),cup=drink()
 root.add(bike.g);body.add(cup)
 const cap=joint(body,0,1.735,0)
 oval(cap,coat,0,0,0,.166,.102,.17)
 oval(cap,coat,0,-.026,-.145,.152,.025,.118)
 cap.visible=false
 const pony=oval(body,hair,0,1.5,.165,.128,.24,.11);pony.visible=false
 const fabric=[coat,bag,cream,hair,navy]
 const colors=[0x1a817e,0xffb242,0xe04550,0x3f64ca,0xa774cb,0x263349,0xfff4d9,0x613723,0xf195b1,0x76ab50,0x2c242b,0xc37838,0x23354d]
 function dress(n){
  const code=String(n).padStart(11,'0')
  cap.visible=code[0]==='1';pony.visible=code[0]==='2'
  body.traverse(o=>{
   const i=fabric.indexOf(o.userData.fabric)
   if(i<0)return
   o.material.color.setHex(colors[+code.slice(1+i*2,3+i*2)]??fabric[i])
  })
 }
 cup.children[0].material=cup.children[0].material.clone()
 let phase=0,pedal=0
 function pose(speed,dt,life){
  const ride=life.riding,fly=life.airborne
  bike.g.visible=ride;cup.visible=!!life.cup
  shadow.visible=life.lift<.1
  cup.position.set(.23,life.cup===2?1.44:1.04,life.cup===2?-.205:-.28)
  cup.rotation.x=life.cup===2?.28:0
  if(ride){pedal+=speed*dt/ .92;bike.spin(pedal)}
  const w=Math.min(1,speed/1.8),r=Math.min(1,Math.max(0,(speed-3)/4))
  phase+=dt*(8+5*r)*w
  body.position.y=w*(.027+.026*r)*(-Math.cos(2*phase))
  torso.rotation.x=-.045-.17*r
  torso.rotation.y=.11*w*Math.sin(phase)
  body.position.z=ride?.15:0
  if(ride||fly||life.lift){
   body.position.y=ride?.045:0
   torso.rotation.x=ride?-.34:fly?-.48:-.16
   torso.rotation.y=0
  }
  for(const {side,hip,knee,arm,elbow} of limbs){
   arm.rotation.z=0
   if(ride){
    const a=pedal+(side>0?Math.PI:0),down=.565-.17*Math.cos(a),forward=.15+.17*Math.sin(a)
    const bend=Math.acos(T.MathUtils.clamp((down*down+forward*forward-.3528)/.3528,-1,1))
    hip.rotation.x=Math.atan2(forward,down)+bend/2;knee.rotation.x=-bend
    arm.rotation.x=1.1;elbow.rotation.x=1.17
    continue
   }
   if(fly||life.lift){
    hip.rotation.x=fly?-.28+side*.12:.78+side*.23;knee.rotation.x=fly?-.17:-1
    arm.rotation.x=.45;arm.rotation.z=side*(fly?1.62:1.12);elbow.rotation.x=.15
    continue
   }
   const t=side*Math.sin(phase)*w
   hip.rotation.x=t*(.56+.34*r)+.12*w
   knee.rotation.x=-.05-(.68+.68*r)*Math.max(0,side*Math.cos(phase))*w
   arm.rotation.x=-t*(.55+.34*r)-.17*w
   elbow.rotation.x=.16+w*(.25+.71*r)
   if(life.cup&&side>0){arm.rotation.x=life.cup===2?1.4:.25;elbow.rotation.x=life.cup===2?1.93:.65}
  }
 }
 return {root,pose,dress,tint:color=>cup.children[0].material.color.setHex(color)}
}
