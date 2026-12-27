import './room-config.js'
const cfg=globalThis.__HSK_HBASE__
const enc=new TextEncoder(),dec=new TextDecoder()
const random=n=>crypto.getRandomValues(new Uint8Array(n))
const code=b=>btoa(String.fromCharCode(...b)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
const bytes=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
async function mailbox(invite){
 const raw=bytes(invite)
 if(raw.length!==24)throw Error('请粘贴完整的 32 位组队码')
 const channel='hunt1'+code(raw.slice(0,8))
 const key=await crypto.subtle.importKey('raw',raw.slice(8),'AES-GCM',false,['encrypt','decrypt'])
 const url=cfg.url+'/v1/data/handshakes'
 async function request(query,body,attempt=0){
  try{
  const r=await fetch(url+query,{method:body?'POST':'GET',body:body&&JSON.stringify(body),cache:'no-store',
   credentials:'omit',signal:AbortSignal.timeout(9000),headers:{'X-HSK-Key':cfg.key,...(body?{'Content-Type':'application/json',Prefer:'return=representation'}:{})}})
  if(!r.ok)throw Error('连接服务请求失败 '+r.status)
  const data=await r.json()
  return Array.isArray(data)?data:data.data
  }catch(e){
   if(attempt||!(e instanceof TypeError||e.name==='TimeoutError'))throw e
   await new Promise(resolve=>setTimeout(resolve,650))
   return request(query,body,1)
  }
 }
 async function send(item){
  const iv=random(12)
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify({...item,ts:Date.now()})))
  await request('',{channel,packet:code([...iv,...new Uint8Array(data)])})
 }
 const seen=new Set()
 async function read(){
  const rows=await request('?select=packet&channel=eq.'+channel+'&order=created_at.desc&limit=32')
  const result=[]
  for(const {packet} of rows.reverse()){
   if(seen.has(packet)||packet.length>30000)continue
   seen.add(packet)
   try{
    const data=bytes(packet)
    const value=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.slice(12))))
    if(Math.abs(Date.now()-value.ts)<90000)result.push(value)
   }catch{}
  }
  return result
 }
 return {send,read}
}
export function network(onStatus,onChat,onWorld,position,game){
 let session=null
 const clean=v=>String(v??'').replace(/[\x00-\x1f]/g,'').slice(0,100)
 function leave(note='已退出队伍'){
  const s=session;session=null
  if(s){clearInterval(s.tick);clearTimeout(s.timer);for(const p of s.peers.values())p.pc.close()}
  game.clear();onWorld([]);onStatus(note,'',0)
 }
 function transmit(dc,data){
  if(dc?.readyState==='open'&&dc.bufferedAmount<50000)dc.send(JSON.stringify(data))
 }
 function broadcast(s,data){for(const p of s.peers.values())transmit(p.dc,data)}
 function chat(text){
  const s=session
  if(!s||!s.connected||!text.trim()||!game.canChat(s.id))return false
  const data={text:clean(text.trim())}
  if(s.host){broadcast(s,{...data,from:s.name});onChat(s.name,data.text)}
  else transmit(s.peers.get('host')?.dc,data)
  return true
 }
 async function connect(name,invite=''){
  if(session)leave()
  if(!window.RTCPeerConnection||!crypto.subtle){onStatus('请用支持 WebRTC 的 HTTPS 浏览器打开','',0);return}
  const s=session={name:clean(name).slice(0,10)||'同学',id:code(random(8)),host:!invite,peers:new Map(),connected:false,invite:invite||code(random(24))}
  const active=()=>session===s
  function status(note,count){if(active())onStatus(note,s.host?s.invite:'',count)}
  status('连接中…',0)
  try{
   const box=await mailbox(s.invite)
   if(!active())return
   const self=()=>({id:s.id,name:s.name,pos:position()})
   function world(){
    if(!active())return
    if(s.host){
     const all=[self(),...[...s.peers.values()].filter(p=>p.open).map(p=>p.player)]
     s.total=all.length;const match=game.hostTick(all,s.id)
     const members=match?all.map(({id,name})=>({id,name})):all
     game.sync(match,s.id,true);onWorld(members.slice(1))
     for(const peer of s.peers.values()){
      const me=match?.players.find(a=>a.id===peer.player.id)
      const conceal=match&&match.phase!=='result'&&(!me?.alive||(match.phase==='hide'&&me.seek))
      const frame=conceal?{...match,players:match.players.map(a=>a.seek?a:
       {id:a.id,name:a.name,alive:a.alive,seek:false,by:a.by,left:a.left})}:match
      transmit(peer.dc,{all:members,match:frame})
     }
     if(s.count!==all.length){s.count=all.length;status('房主',s.count)}
    }else transmit(s.peers.get('host')?.dc,{pos:position(),move:game.move()})
   }
   async function link(id,offer){
    const pc=new RTCPeerConnection({iceServers:[{urls:['stun:stun.miwifi.com:3478','stun:stun.l.google.com:19302']}]})
    const peer={pc,player:{id,name:clean(offer?.name).slice(0,10)||'同学'}}
    s.peers.set(id,peer)
    function drop(){
     if(s.peers.get(id)!==peer)return
     s.peers.delete(id);pc.close()
     if(active()&&!s.host)leave('连接结束，请确认房主在线或更换网络')
    }
    pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed')drop()}
    setTimeout(()=>{if(!peer.open)drop()},38000)
    function bind(dc){
     peer.dc=dc
     dc.onopen=()=>{
      if(!active())return pc.close()
      peer.open=true;s.connected=true;world()
     }
     dc.onclose=drop
     dc.onmessage=e=>{
      if(!active()||typeof e.data!=='string'||e.data.length>7000)return
      let m;try{m=JSON.parse(e.data)}catch{return}
      if(!m)return
      if(s.host){
       if(Array.isArray(m.pos)&&m.pos.length===7&&m.pos.every(Number.isFinite))peer.player.pos=m.pos
       if(m.move)game.receive(id,m.move)
       if(m.event)game.handle(id,m.event)
       if(game.canChat(id)&&typeof m.text==='string'&&Date.now()-(peer.sent||0)>380){
        peer.sent=Date.now();const text=clean(m.text);broadcast(s,{text,from:peer.player.name});onChat(peer.player.name,text)
       }
      }else if(Array.isArray(m.all)&&m.all.length<=6){
       game.sync(m.match,s.id,false);onWorld(m.all.filter(v=>v&&v.id!==s.id))
       if(s.count!==m.all.length){s.count=m.all.length;status('已组队',s.count)}
      }else if(typeof m.text==='string')onChat(clean(m.from),clean(m.text))
     }
    }
    if(s.host){pc.ondatachannel=e=>bind(e.channel);await pc.setRemoteDescription({type:'offer',sdp:offer.sdp})}
    else bind(pc.createDataChannel('campus'))
    await pc.setLocalDescription(s.host?await pc.createAnswer():await pc.createOffer())
    if(pc.iceGatheringState!=='complete')await new Promise(done=>{
     pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')done()}
     setTimeout(done,2600)
    })
    if(active()&&pc.localDescription)await box.send({type:s.host?'answer':'join',id:s.host?id:s.id,name:s.name,sdp:pc.localDescription.sdp})
   }
   const handled=new Set()
   async function poll(){
    if(!active()||(!s.host&&s.connected))return
    try{
     const list=await box.read()
     if(!active())return
     for(const msg of list){
      if(s.host&&msg.type==='join'&&typeof msg.id==='string'&&!handled.has(msg.id)){
       handled.add(msg.id)
       if(s.peers.size>=5)await box.send({type:'full',id:msg.id})
       else link(msg.id,msg).catch(()=>{s.peers.get(msg.id)?.pc.close();s.peers.delete(msg.id)})
      }else if(!s.host&&msg.id===s.id){
       if(msg.type==='full')return leave('队伍已满，最多 6 人')
       if(msg.type==='answer')await s.peers.get('host').pc.setRemoteDescription({type:'answer',sdp:msg.sdp})
      }
     }
     if(s.fail>=3)status('房主',s.count)
     s.fail=0
    }catch{
     if(!active())return
     s.fail=(s.fail||0)+1
     if(s.fail>=3&&!s.connected)return leave('组队服务不可用，请稍后重试')
     if(s.fail===3)status('邀请暂时不可用',s.count||0)
    }
    if(active())s.timer=setTimeout(poll,s.host?2400:1300)
   }
   if(s.host){await box.read();if(!active())return;s.connected=true;world()}
   else await link('host')
   if(!active())return
   s.tick=setInterval(world,100);poll()
  }catch(e){if(active())leave('组队失败，请检查组队码或网络')}
 }
 addEventListener('pagehide',()=>{if(session)leave()})
 function event(data){
  if(!session)return
  if(session.host)game.handle(session.id,data)
  else transmit(session.peers.get('host')?.dc,{move:game.move(),event:data})
 }
 return {connect,leave,chat,event,get count(){return session?.total||0},get host(){return !!session?.host},get active(){return !!session}}
}
