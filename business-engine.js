import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {buildLunch} from './lunch-engine.js'
let screen,stop
const V=(...v)=>new T.Vector3(...v)
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
const gold=0xffbd53,blue=0x65dfff,white=0xfff4da,steel=0x7087aa,dark=0x152340
function build({i,tone,state,lite}){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.1,160)
 const sun=new T.DirectionalLight(white,3)
 sun.position.set(-5,12,8)
 const lamp=new T.PointLight(tone,80,30)
 scene.add(sun,lamp,new T.HemisphereLight(0xc8eaff,0x43406b,2))
 scene.fog=new T.FogExp2(0x10182c,.019)
 const mats=new Map(),fixed=[],tick=[]
 function add(geo,x,y,z,color,glow=false,moving=false){
  const key=color+':'+glow
  if(!mats.has(key))mats.set(key,glow?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.36,metalness:.36}))
  const mesh=new T.Mesh(geo,mats.get(key))
  mesh.position.set(x,y,z)
  if(moving)scene.add(mesh)
  else fixed.push(mesh)
  return mesh
 }
 const box=(x,y,z,w,h,d,...args)=>add(new T.BoxGeometry(w,h,d),x,y,z,...args)
 const cyl=(x,y,z,r,h,...args)=>add(new T.CylinderGeometry(r,r,h,32),x,y,z,...args)
 const orb=(x,y,z,r,...args)=>add(new T.SphereGeometry(r,20,14),x,y,z,...args)
 function ring(x,y,z,r,c,moving=false){
  const mesh=add(new T.TorusGeometry(r,.052,6,56),x,y,z,c,true,moving)
  mesh.rotation.x=Math.PI/2
  return mesh
 }
 function tower(x,z,h,c){
  box(x,h/2,z,2,h,2,dark)
  for(let n=.5;n<h;n+=.55){
   box(x,n,z,2.04,.07,2.04,steel)
   for(let j=0;j<4;j++)box(x-.72+j*.47,n+.2,z+1.01,.26,.13,.025,(n+j)%3<1?white:c,true)
  }
  box(x,h,z,2.1,.14,2.1,c,true)
 }
 function route(points,c,start,end,physical=false){
  const path=new T.CatmullRomCurve3(points.map(a=>V(...a)))
  const wire=add(new T.TubeGeometry(path,44,physical?.053:.035,6,false),0,0,0,c,true,true)
  const beads=Array.from({length:physical?9:4},()=>orb(0,0,0,physical?.105:.135,physical?white:c,true,true))
  tick.push((s,time)=>{
   const on=s>=start&&s<end
   wire.visible=on
   beads.forEach((b,j)=>{
    b.visible=on
    if(on)b.position.copy(path.getPointAt((j/beads.length+s*.46+time*(physical?.18:.29))%1))
   })
  })
 }
 function character(from,to,z){
  const parts=[orb(0,2,z,.33,white,false,true),box(0,1.31,z,.73,.92,.46,tone,false,true)]
  for(const d of [-1,1]){
   parts.push(box(d*.48,1.3,z,.2,.77,.24,steel,false,true))
   parts.push(box(d*.21,.48,z,.26,.9,.28,dark,false,true))
  }
  const pos=parts.map(part=>part.position.x)
  tick.push(s=>parts.forEach((part,j)=>{
   part.position.x=pos[j]+from+(to-from)*ease(s)
   if(j>1)part.rotation.x=(j<4?1:-1)*Math.sin(s*22)*.6*(s<1?1:0)*(j%2?1:-1)
  }))
 }
 if(i!==1){
  cyl(0,-.45,0,11,.85,dark)
  for(const r of [3.5,7.4,10.8])ring(0,0,0,r,tone)
  for(let j=0;j<18;j++)tower((j-9)*2.5,-11-Math.cos(j)*3,2+Math.sin(j*23)*2+3,tone)
 }
 if(i===1){
  orb(0,-13,0,14,0x122748)
  ring(0,-1,0,8,gold)
  for(const x of [-7,-5]){
   add(new T.CylinderGeometry(.74,1.14,3,24),x,1.4,0,steel)
   ring(x,2.9,0,.76,gold)
  }
  for(const x of [-3,0,3]){
   for(const d of [-1,1])box(x+d*.36,2.25,0,.13,3.6,.15,steel).rotation.z=d*.18
   for(const y of [2.4,3.2,4])box(x,y,0,1.9,.13,.15,white)
  }
  for(const x of [5,7])tower(x,0,x===5?4:5,gold)
  for(let j=0;j<5;j++){
   const a=j*1.257
   const positions=[0,.25,.5,.75,1].map(u=>{
    const angle=a+u*1.257
    return [9*Math.cos(angle),-1.6+Math.sin(u*Math.PI)*1.8,9*Math.sin(angle)]
   })
   route(positions,gold,0,6,true)
  }
  for(const z of [-.24,.24])route([[-6,3,z],[-3,4,z],[-1.5,3.4,z],[0,4,z],[1.5,3.4,z],[3,4,z],[6,4,z]],gold,0,6,true)
  for(const x of [-2,2]){
   cyl(x,2,5,1,3,dark)
   for(let j=0;j<4;j++)ring(x,1.2+j*.7,5,1,blue)
  }
  route([[6,4,0],[5,6,3],[2,3.5,5],[-2,3.5,5]],blue,2,3)
  route([[-2,3.5,5],[0,5,5],[2,3.5,5]],0xdf85ff,2.18,3)
  const readings=[20,24,24,20]
  const bars=readings.map((v,j)=>box(-1.35+j*.9,2,6.6,.72,1,.72,j%2?blue:white,true,true))
  tick.push(s=>bars.forEach((bar,j)=>{
   const h=(2+(readings[j]-20)*.4*ease((s-4)*3))*ease((s-3)*3)
   bar.scale.y=h;bar.position.y=h/2+.1;bar.visible=s>=3
  }))
 }else if(i===2){
  for(const x of [-6,0,6]){
   tower(x,-1,6,tone)
   for(let j=-2;j<=2;j++)box(x+j*.57,2.5,1,.32,5,.5,0xc0cada)
   box(x,5,1,3.5,.4,.7,white)
  }
  const record=box(-6,3,3,2,2.6,.18,white,true,true)
  const fields=[0,1,2].map(j=>box(-6,3.6-j*.55,3.15,1.45,.17,.1,dark,true,true))
  const scan=box(0,3,3.25,2.3,.12,.1,0x55ffbb,true,true)
  tick.push(s=>{
   const x=-6+6*ease(s-1)+6*ease(s-4)
   record.position.x=x
   fields.forEach((f,j)=>{
    f.position.x=x
    f.scale.x=.6+.35*Math.cos(j+3*ease(s-1))
   })
   scan.visible=s>=3&&s<4
   scan.position.y=4.2-2.4*ease(s-3)
  })
  route([[-6,3,3],[-3,5,3],[0,3,3]],tone,1,2)
  route([[0,3,3],[3,5,3],[6,3,3]],white,4,5)
 }else if(i===3){
  for(const x of [-6,0,6]){
   cyl(x,1.6,-2,2,3.2,0x594571)
   orb(x,3,-2,2,0x8768af)
   ring(x,3.2,-2,2.03,tone)
  }
  character(-5,0,5)
  const gate=add(new T.TorusGeometry(2.6,.21,10,56),0,2,2,tone,true,true)
  gate.material=gate.material.clone()
  const doors=[-1,1].map(d=>box(d,2,2,2.25,4,.2,0x483568,false,true))
  const file=box(0,2,.5,2.6,2,.15,white,true,true)
  tick.push(s=>{
   const access=(state.k===2||state.k===4)&&state.access
   doors.forEach((door,j)=>door.position.x=(j?1:-1)*(1.13+(access?2:0)))
   gate.material.color.set(access?0x73f9bc:(state.k===2||state.k===4)?0xff4664:tone)
   file.visible=access
  })
  route([[6,4,-2],[4,6,0],[0,4,2]],tone,3,4)
  route([[0,2,5],[0,4,2],[0,4,-2]],blue,1,2)
 }else{
  const products=[]
  for(let j=0;j<3;j++){
   const x=(j-1)*5
   cyl(x,.72,0,1.95,1.35,dark)
   ring(x,1.4,0,1.95,tone)
   const obj=new T.Group()
   function part(g,c,y=0,z=0){const el=add(g,0,y,z,c,false,true);obj.add(el)}
   if(j===0){
    part(new T.TorusGeometry(1,.17,8,32,Math.PI),white)
    for(const d of [-1,1]){part(new T.BoxGeometry(.52,1,.65),steel);obj.children.at(-1).position.x=d}
   }else if(j===1){
    part(new T.BoxGeometry(2.3,1.5,.84),silver())
    part(new T.CylinderGeometry(.55,.55,.55,32).rotateX(Math.PI/2),dark,0,.61)
   }else{
    part(new T.BoxGeometry(.8,2.9,.24),tone)
    part(new T.BoxGeometry(1.46,1.36,.3),steel,0,.25)
    part(new T.BoxGeometry(1.2,1.1,.1),dark,0,.45)
   }
   scene.add(obj);products.push(obj)
  }
  function silver(){return 0xbfcade}
  for(let j=0;j<4;j++)ring(0,.5+j*.35,5,1.6+j*.18,white)
  const suggestions=[
   orb(4,2,5,1.2,steel,false,true),
   cyl(4,2,5,.88,2,dark,false,true),
   add(new T.TorusGeometry(1,.21,8,36),4,2,5,tone,false,true)
  ]
  suggestions[0].scale.set(1,.92,.54)
  suggestions[1].rotation.x=1.3
  const lens=orb(4,2.25,5.95,.72,blue,false,true)
  lens.scale.z=.18
  tick.push((s,time)=>{
   products.forEach((obj,j)=>{
    const selected=state.cart.includes(j)
    const u=selected?ease((s-2)*3):0
    obj.position.set((j-1)*(5-3.5*u),3-u*1.6+(selected&&s<2?.36:0),5*u)
    obj.rotation.y=Math.sin(time+s)*.4
    obj.scale.setScalar(selected?1-u*.45:.75)
   })
   suggestions.forEach((obj,j)=>{
    obj.visible=s>=5&&state.suggestion===j&&state.answer!==1
    obj.position.x=4-4*(state.answer===0?ease((s-5)*4):0)
    obj.position.y=state.answer===0?3:2
    if(j!==1)obj.rotation.y=Math.sin(time)*.58
   })
   lens.position.x=suggestions[1].position.x;lens.position.y=suggestions[1].position.y+.25
   lens.visible=suggestions[1].visible
  })
  route([[0,1,5],[0,5,1],[0,4,-6]],blue,2,3)
  route([[0,4,-6],[-5,4,-3],[5,4,-3]],blue,3,4)
  const frequencies=[-3,0,3].map((x,j)=>box(x,1,6,1.2,1,1,j===0?tone:steel,true,true))
  tick.push(s=>frequencies.forEach((bar,j)=>{
   bar.visible=state.k===4
   const h=(state.scores?.[j]||0)*ease((s-4)*3)
   bar.scale.y=h
   bar.position.y=h/2+.1
  }))
 }
 for(const mat of mats.values()){
  const parts=fixed.filter(m=>m.material===mat).map(m=>{m.updateMatrix();return m.geometry.applyMatrix4(m.matrix)})
  if(parts.length){scene.add(new T.Mesh(mergeGeometries(parts),mat));parts.forEach(g=>g.dispose())}
 }
 return {scene,camera,paint(time,aspect){
  const s=Math.min(state.steps-.001,state.p*state.steps)
  tick.forEach(fn=>fn(s,time))
  lamp.position.set(Math.sin(s*1.5)*5,6,5)
  camera.aspect=aspect
  const dist=Math.max(20,25/aspect)
  camera.position.set(6*Math.cos(s*.9),10+3*Math.cos(s*1.4),dist+Math.cos(s)*2)
  if(i===1){
   const follow=ease(s-1.65),zoom=ease(s-1.8)
   camera.position.set(-5+11*ease(s)-6*follow,9-3*zoom,dist-6*zoom+3*ease(s-3))
   camera.lookAt(-4+9*ease(s)-5*follow,2.5,5*follow)
  }else if(i===2){
   const x=-6+6*ease(s-1)+6*ease(s-4)
   camera.position.set(x+2,6,dist-6)
   camera.lookAt(x,3,3)
  }else camera.lookAt(0,2.5,1)
  camera.updateProjectionMatrix()
  screen.render(scene,camera)
 }}
}
export function businessScene(cfg){
 const {zone,visible,lite,still,action}=cfg
 screen??=new T.WebGLRenderer({alpha:true,antialias:!lite})
 const canvas=screen.domElement
 canvas.className='business-canvas'
 canvas.setAttribute('aria-hidden','true')
 let model,raf,last=0
 function release(){
  cancelAnimationFrame(raf);raf=0
  if(!model)return
  model.scene.traverse(obj=>{obj.geometry?.dispose();obj.material?.map?.dispose();obj.material?.dispose()})
  model=null;stop=null
  canvas.removeEventListener('click',action)
 }
 function draw(now){
  raf=0
  if(!visible()||document.hidden)return
  if(stop!==release){
   stop?.();stop=release;model=cfg.i===0?buildLunch(cfg,screen):build(cfg)
   zone.querySelector('.episode-view').prepend(canvas)
   canvas.addEventListener('click',action)
  }
  if(now-last>=(lite?65:33)||still()){
   last=now
   const w=canvas.clientWidth,h=canvas.clientHeight
   const scale=Math.min(lite?1:1.35,devicePixelRatio,1150/w)
   if(w&&h){
    if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale))screen.setSize(Math.round(w*scale),Math.round(h*scale),false)
    model.paint(still()?0:now/1000,w/h)
    if(cfg.i===1&&cfg.state.k<3&&!still()){
     const p=cfg.state.p
     const meter=zone.querySelector('.meter')
     const demand=Math.round(360+120*Math.min(1,p*2.5)+14*Math.sin(p*29)+5*Math.sin(now/930))
     if(meter&&meter.textContent!==String(demand))meter.textContent=demand
    }
   }
  }
  if(!still())raf=requestAnimationFrame(draw)
 }
 function refresh(immediate=false){
  if(!visible()){release();return}
  if(immediate===true){cancelAnimationFrame(raf);last=-Infinity;draw(performance.now());return}
  if(!raf)raf=requestAnimationFrame(draw)
 }
 document.addEventListener('visibilitychange',refresh)
 return refresh
}
