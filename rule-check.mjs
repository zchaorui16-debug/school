import {matchEngine} from './src/hunt-rules.mjs'
import {navigatorFor} from './src/motion.mjs'
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
let b=gunzipSync(fs.readFileSync('assets/field.bin')),nav=navigatorFor(b)
const floor=a=>.012+b[51000000+Math.floor(a.x*5+2500)+5000*Math.floor(a.z*5+2500)]/100
let seed=0
for(let size=2;size<=6;size++){
 const all=Array.from({length:size},(_,id)=>({id:String(id),name:'user'+id}))
 let t=10
 const engine=matchEngine(nav,floor,()=>t)
 const tick=()=>engine.tick(all,'0')
 const send=(a,m)=>engine.handle(a.id,{id:round.id,...m})
 let last=[]
 for(let i=1;i<=80;i++){
  let state=i;Math.random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  tick();engine.handle('0',{op:'start'});var round=tick()
  assert.equal(round.phase,'hide')
  const h=round.players.filter(a=>a.seek),p=round.players.filter(a=>!a.seek)
  assert.equal(h.length,size>=5?2:1)
  assert(!h.some(a=>last.includes(a.id)));last=h.map(a=>a.id)
  assert.equal(new Set(p.map(b=>b.type)).size,p.length)
  for(let a of round.players){
   assert(nav.clearance(a.x,a.z)>.96)
   for(let q of round.players)if(a!==q)assert(Math.hypot(a.x-q.x,a.z-q.z)>(a.seek!==q.seek?19:7))
  }
  let a=h[0],v=p[0]
  send(v,{op:'change'});assert.notEqual(tick().players.find(o=>o.id===v.id).type,v.type)
  const d=Math.hypot(a.x-v.x,a.z-v.z)
  const shot={op:'fire',yaw:Math.atan2(v.x-a.x,a.z-v.z),pitch:Math.atan2(1+floor(a)-floor(v),d)}
  send(a,shot);assert.equal(tick().players[0].ammo,6)
  t+=22010;assert.equal(tick().phase,'hunt');send(a,shot)
  const hit=tick().players.find(o=>o.id===v.id)
  if(!hit.alive){
   if(!seed&&size===2)seed=i
   assert.equal(engine.canChat(v.id),size===2)
   assert.equal(tick().phase,size===2?'result':'hunt')
  }
  t+=120050
  if(tick()){assert.equal(tick().phase,'result');t+=12000;assert.equal(tick(),null)}
 }
 console.log(size,'players x80 OK')
}
console.log('clear aim seed',seed)
