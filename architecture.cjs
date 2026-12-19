// Validate the public reconstruction without reading any private material.
const assert=require('node:assert/strict')
global.window={}
global.document={documentElement:{lang:'en'}}
const {models,kinds,projection}=require('./public/topology.js')
const {missions}=require('./public/missions.js')
assert.deepEqual(Object.keys(models),missions.map(m=>m.key))
for(const key of [...Object.keys(models),'scope','agents','billing']){
 const {nodes,edges,rows,main}=projection(key)
 const ids=rows.flat()
 assert.equal(new Set(ids).size,ids.length)
 if(models[key]){
  assert.ok(nodes[main])
  assert.equal(ids.length,Object.keys(nodes).length)
  assert.equal(new Set(ids.map(id=>nodes[id].position.slice(0,2).join())).size,ids.length)
 }
 for(const id of ids){
  const n=nodes[id]
  assert.equal(n.id,id)
  assert.ok(n.name&&n.duty&&n.tech&&n.type&&n.certainty&&n.position.every(Number.isFinite),key+' '+id)
  assert.ok(n.connections.length)
  assert.ok(!['AWS','Azure','Kubernetes','Docker','Onepoint'].includes(n.name))
 }
 for(const e of edges){
  for(const id of [e.a,e.b])assert.ok(ids.includes(id)&&nodes[id].connections.includes(e),key+' '+id)
  assert.ok(kinds[e.type])
  if(e.approx)assert.ok(e.dotted)
  if(e.type==='http'||e.type==='response')assert.ok(edges.some(r=>r.a===e.b&&r.b===e.a&&r.type===(e.type==='http'?'response':'http')))
 }
 console.log(key,ids.length,edges.length)
}
const pluxee=Object.values(models.distributed.nodes)
for(const [type,count] of [['frontend',4],['service',9],['database',9]])assert.equal(pluxee.filter(n=>n.type===type).length,count)
for(let j=1;j<=9;j++){
 const db=models.distributed.nodes['D'+j]
 assert.deepEqual(db.connections.map(e=>[e.a,e.b,e.type]),[['S'+j,db.id,'data']])
}
assert.ok(models.bank.edges.every(e=>e.approx))
assert.ok(models.commerce.nodes.E.connections.every(e=>e.type==='discovery'))
assert.ok(!Object.values(models.access.nodes).some(n=>n.type==='database'))

