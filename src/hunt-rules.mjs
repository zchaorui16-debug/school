export const forms=['花盆','回收箱','路锥','木箱','石墩','绿篱']
export const sizes=[[.48,1.15],[.41,1.13],[.34,.86],[.52,.94],[.34,.81],[.68,1.12]]
export const cx=160,cz=205,radius=25
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const shuffle=list=>{
 for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 return list
}
export function matchEngine(nav,floor,now=()=>performance.now()){
 let round=null,sequence=0,previous=new Set(),roster=[],owner='',lastTypes=new Map()
 const free=(x,z)=>nav.clearance(x,z)>.96&&nav.clearance(x,z,true)>.72
 function start(){
  if(round||roster.length<2||roster.length>6)return
  const players=shuffle([...roster]).sort((a,b)=>Number(previous.has(a.id))-Number(previous.has(b.id)))
  const n=players.length>=5?2:1
  const points=[]
  for(let x=cx-23;x<=cx+23;x+=2)for(let z=cz-23;z<=cz+23;z+=2)
   if(free(x,z))points.push({x,z})
  const placed=[],hunters=[],types=shuffle(forms.map((_,i)=>i))
  for(let i=0;i<players.length;i++){
   const seek=i<n
   const options=points.filter(a=>placed.every(b=>distance(a,b)>7)&&hunters.every(b=>seek||distance(a,b)>19))
   if(!options.length)return
   const point=options[Math.floor(Math.random()*options.length)]
   placed.push(point);if(seek)hunters.push(point)
   const person=players[i]
   if(types[0]===lastTypes.get(person.id))types.push(types.shift())
   const type=seek?-1:types.shift()
   if(!seek)lastTypes.set(person.id,type)
   players[i]={...point,id:person.id,name:person.name,seek,type,yaw:Math.atan2(cx-point.x,point.z-cz),
    alive:true,ammo:6,reload:0,shot:0,caught:0,tries:2,change:0,locked:false,stamp:now(),note:'',notice:0}
  }
  const props=[]
  for(const a of shuffle(points)){
   if(placed.some(b=>distance(a,b)<3)||props.some(b=>distance(a,b)<3.7))continue
   props.push({...a,type:props.length%forms.length})
   if(props.length===42)break
  }
  previous=new Set(players.slice(0,n).map(a=>a.id))
  const at=now()
  round={id:++sequence,phase:'hide',end:at+22000,players,props,headline:'',flash:0}
 }
 function end(result){
  if(!round||round.phase==='result')return
  round.phase='result';round.result=result;round.end=now()+11000
 }
 function check(){
  if(!round||round.phase==='result')return
  const alive=round.players.filter(u=>u.alive)
  if(!alive.some(u=>u.seek))end('搜寻者离开 · 躲藏方胜')
  else if(!alive.some(u=>!u.seek))end('全部出局 · 搜寻方胜')
 }
 function receive(id,msg){
  if(!round||msg?.id!==round.id||round.phase==='result')return
  const a=round.players.find(u=>u.id===id)
  if(!a?.alive||a.locked||(a.seek&&round.phase==='hide'))return
  if(![msg.x,msg.z,msg.yaw].every(Number.isFinite)||Math.abs(msg.yaw)>1e6)return
  a.yaw=msg.yaw
  const time=now(),limit=Math.min(.65,(time-a.stamp)/1000)*(a.seek?6.4:4.6)+.08
  a.stamp=time
  const point={x:a.x,z:a.z}
  const dx=Math.max(-radius,Math.min(radius,msg.x-cx))+cx-a.x,dz=Math.max(-radius,Math.min(radius,msg.z-cz))+cz-a.z
  const k=Math.min(1,limit/(Math.hypot(dx,dz)||1))
  nav.move(point,dx*k,dz*k)
  const blocks=b=>distance(b,point)<sizes[b.type][0]+(a.seek?.28:sizes[a.type][0])&&distance(b,point)<distance(b,a)
  if(Math.max(Math.abs(point.x-cx),Math.abs(point.z-cz))<=radius&&
     !round.props.some(blocks)&&!round.players.some(b=>b!==a&&b.alive&&!b.seek&&blocks(b)))Object.assign(a,point)
 }
 function notice(a,text){a.note=text;a.notice=now()+1100}
 function handle(id,m){
  if(!m||typeof m.op!=='string')return
  if(m.op==='start'&&id===owner&&!round){start();return}
  if(!round||m.id!==round.id)return
  if(m.op==='again'&&id===owner&&round.phase==='result'){round=null;start();return}
  if(m.op==='stop'&&id===owner){round=null;return}
  if(round.phase==='result')return
  const a=round.players.find(u=>u.id===id)
  if(!a?.alive)return
  const time=now()
  if(m.op==='out'){a.alive=false;a.left=true;check();return}
  if(!a.seek){
   if(m.op==='lock'){a.locked=!a.locked;notice(a,a.locked?'已定身':'可以移动');return}
   if(m.op==='change'&&a.tries>0&&time>=a.change){
    const choices=forms.map((_,i)=>i).filter(i=>i!==a.type&&!round.players.some(b=>b.alive&&b.type===i))
    a.type=shuffle(choices)[0];a.tries--;a.change=time+4500;notice(a,'变成了'+forms[a.type])
   }
   return
  }
  if(round.phase!=='hunt'||time>=round.end)return
  if(m.op==='reload'&&a.ammo<6&&!a.reload){a.reload=time+2100;return}
  if(m.op!=='fire'||time<a.shot||a.reload||!a.ammo||![m.yaw,m.pitch].every(Number.isFinite)||Math.abs(m.pitch)>1.21||Math.abs(m.yaw)>1e6)return
  a.shot=time+420;a.ammo--;a.yaw=m.yaw
  if(!a.ammo)a.reload=time+2100
  const sx=Math.sin(m.yaw),sz=-Math.cos(m.yaw),slope=Math.tan(m.pitch)
  const eye=floor(a)+1.48
  let hit=null,range=32
  for(const b of [...round.props,...round.players.filter(b=>b.alive&&!b.seek)]){
   const dx=b.x-a.x,dz=b.z-a.z,d=dx*sx+dz*sz
   if(d<.1||d>=range)continue
   const [r,h]=sizes[b.type],height=eye-d*slope-floor(b),pad=.06+Math.min(.16,d*.008)
   if(Math.abs(dx*sz-dz*sx)>r+pad||height< -pad||height>h+pad)continue
   range=d;hit=b
  }
  for(let d=.35;d<range-.22;d+=.13){
   if(nav.clearance(a.x+d*sx,a.z+d*sz,true)<.12){hit=null;break}
  }
  if(!hit?.id){notice(a,hit?'这是场景物品':'未命中');return}
  hit.alive=false;hit.by=a.name;a.caught++;notice(a,'命中！')
  round.headline=a.name+' 找到了 '+hit.name;round.flash=time+2400
  check()
 }
 function tick(all,id){
  roster=all;owner=id
  if(!round)return null
  const t=now()
  for(const a of round.players){
   if(!all.some(b=>b.id===a.id)){a.alive=false;a.left=true}
   if(a.reload&&a.reload<=t){a.reload=0;a.ammo=6}
  }
  check()
  if(t>=round.end){
   if(round.phase==='result'){round=null;return null}
   if(round.phase==='hide'){round.phase='hunt';round.end=t+120000}
   else end('时间到 · 躲藏方胜')
  }
  return {id:round.id,phase:round.phase,result:round.result,left:Math.max(0,Math.ceil((round.end-t)/1000)),
   headline:t<round.flash?round.headline:'',props:round.props,players:round.players.map(a=>({...a,
   note:t<a.notice?a.note:'',reload:Math.max(0,a.reload-t),change:Math.max(0,a.change-t)}))}
 }
 return {tick,handle,receive,reset(){round=null;previous.clear();lastTypes.clear();roster=[]},
  canChat(id){return !round||round.phase==='result'||round.players.some(a=>a.id===id&&a.alive)}}
}
