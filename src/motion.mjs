export function navigatorFor(bytes){
 const R=.49
 function clearance(x,z,cam=false){
  const i=x*5+2499.5,j=z*5+2499.5
  if(i<1||j<1||i>=4998||j>=4998)return 0
  const a=i|0,b=j|0,k=(cam?25000000:0)+a+b*5000,u=i-a,v=j-b
  return ((bytes[k]*(1-u)+bytes[k+1]*u)*(1-v)+(bytes[k+5000]*(1-u)+bytes[k+5001]*u)*v)*.02
 }
 function move(p,dx,dz){
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.075))
  dx/=steps;dz/=steps
  for(let i=0;i<steps;i++){
   let x=p.x+dx,z=p.z+dz
   if(clearance(x,z)<R){
    const gx=clearance(x+.18,z)-clearance(x-.18,z),gz=clearance(x,z+.18)-clearance(x,z-.18)
    const len=Math.hypot(gx,gz)||1,nx=gx/len,nz=gz/len
    const dot=Math.min(0,dx*nx+dz*nz)
    x-=nx*dot;z-=nz*dot
    const push=Math.max(0,R+.004-clearance(x,z))
    x+=nx*push;z+=nz*push
    if(clearance(x,z)<R||Math.hypot(x-p.x,z-p.z)>.091)continue
   }
   p.x=x;p.z=z
  }
 }
 function boom(x,z,ux,uz,max){
  for(let d=0;d<=max+.08;d+=.08)
   if(clearance(x+d*ux,z+d*uz,true)<.27)return Math.max(.09,d-.09)
  return max
 }
 function spawn(x,z){
  for(let r=0;r<20;r+=.4)for(let j=0;j<32;j++){
   const a=x+r*Math.cos(j*.19635),b=z+r*Math.sin(j*.19635)
   if(clearance(a,b)>1.35&&clearance(a,b,true)>1)return {x:a,z:b}
  }
  throw Error('无安全落点')
 }
 return {clearance,move,boom,spawn}
}
