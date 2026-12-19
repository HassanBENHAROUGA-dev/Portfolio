import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const V=(...a)=>new T.Vector3(...a)
const curve=points=>new T.CatmullRomCurve3(points.map(p=>V(...p)))
const clamp=n=>Math.min(1,Math.max(0,n))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
let renderer,active
function model({i,tone,links,zone,main,nodes:components,hosting},lite){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.12,210)
 const color=new T.Color(tone)
 scene.fog=new T.FogExp2(new T.Color('#111933').lerp(color,.035),.014)
 const sun=new T.DirectionalLight(0xffefd8,3.3)
 sun.position.set(-16,28,14)
 sun.castShadow=!lite
 Object.assign(sun.shadow.camera,{left:-28,right:28,top:25,bottom:-25,far:90})
 sun.shadow.mapSize.set(1024,1024)
 sun.shadow.normalBias=.045
 const lamp=new T.PointLight(color,130,32)
 scene.add(sun,lamp,new T.HemisphereLight(0xbfdfff,0x292f53,1.6))
 const metal=(hex,roughness=.42)=>new T.MeshStandardMaterial({color:hex,metalness:.48,roughness})
 const neon=hex=>new T.MeshBasicMaterial({color:hex})
 const steel=metal(0x465978),dark=metal(0x142137),silver=metal(0x96a6b8)
 const light=neon(tone),white=neon(0xfff4da),glass=metal(0x11223a,.18)
 const neutral=metal(0x465269)
 const dimGlass=neon(0x455068)
 let previousMode
 const nodes={},pipes=[],picks=[],beats=[]
 let group,batch
 function begin(){group=new T.Group();batch=new Map();scene.add(group)}
 function piece(g,m,x,y,z,rz=0){
  if(!batch.has(m))batch.set(m,[])
  batch.get(m).push(g.rotateZ(rz).translate(x,y,z))
 }
 function finish(){
  for(const [m,parts] of batch){
   const mesh=new T.Mesh(mergeGeometries(parts),m)
   mesh.castShadow=mesh.receiveShadow=!!m.isMeshStandardMaterial
   group.add(mesh)
   parts.forEach(g=>g.dispose())
  }
 }
 const box=(x,y,z,w,h,d,m,r)=>piece(new T.BoxGeometry(w,h,d),m,x,y,z,r)
 const cyl=(y,r,h,m,top=r)=>piece(new T.CylinderGeometry(top,r,h,lite?20:40),m,0,y,0)
 const ring=(y,r,w,m)=>piece(new T.TorusGeometry(r,w,6,lite?32:64).rotateX(Math.PI/2),m,0,y,0)
 begin()
 box(0,-.35,0,140,.68,140,dark)
 let seed=73+i
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let n=0;n<100;n++){
  const a=rnd()*6.283,r=42+rnd()*35,h=2+rnd()*18,x=Math.cos(a)*r,z=Math.sin(a)*r
  box(x,h/2,z,2,h,2,steel)
  box(x,h,z,2.1,.12,2.1,light)
  for(let j=1;j<h;j+=1.2)box(x,j,z,2.02,.08,2.02,j%3<1?light:glass)
 }
 for(let n=-30;n<=30;n+=3){
  box(n,0,0,.03,.03,66,steel)
  box(0,0,n,66,.03,.03,steel)
 }
 finish()
 const starGeo=new T.BufferGeometry()
 starGeo.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:1600},()=>{const a=rnd()*6.28;return [90*Math.sin(a),rnd()*80,90*Math.cos(a)]}).flat(),3))
 scene.add(new T.Points(starGeo,new T.PointsMaterial({color:0xffffff,size:.16,fog:false})))
 if(hosting){
  begin()
  const hosted=Object.values(components).filter(n=>n.hosted)
  const bounds=axis=>{
   const values=hosted.map(n=>n.position[axis])
   return [(Math.min(...values)+Math.max(...values))/2,(Math.max(...values)-Math.min(...values))/2+4]
  }
  const [x,w]=bounds(0),[z,d]=bounds(1)
  for(const side of [-1,1]){
   box(x,.08,z+side*d,w*2,.12,.12,light)
   box(x+side*w,.08,z,.12,.12,d*2,light)
  }
  finish()
 }
 for(const {id,position:[x,z,h],type} of Object.values(components)){
  begin()
  group.position.set(x,0,z)
  group.userData.id=id
  const trim=neon(tone)
  const reactor=type==='reactor'
  const r=reactor?2.45:1.75
  cyl(.29,r+1,.58,steel,r+.6)
  ring(.55,r+.6,.085,trim)
  cyl(.85,r+.3,.55,dark)
  if(type==='actor'){
   cyl(1.35,1.05,1,dark,.72)
   piece(new T.SphereGeometry(.55,16,10),silver,0,2.4,0)
   ring(2.4,1.1,.04,trim)
  }else if(reactor){
   cyl(h*.5,1.6,h-1,glass)
   for(let j=0;j<20;j++){
    const a=j*Math.PI/10
    box(1.75*Math.sin(a),h*.5,1.75*Math.cos(a),.13,h-2,.13,j%2?trim:white)
    if(j%2===0)box(r*Math.sin(a),h*.5,r*Math.cos(a),.38,h-1,.38,steel)
   }
   for(const y of [2,3,7,10,h-1]){
    cyl(y,r+.15,.52,dark)
    ring(y+.25,r+.15,.075,trim)
    ring(y-.25,r+.15,.055,silver)
   }
   cyl(h-.52,r+.45,.65,steel,r+.14)
   cyl(h-.1,r,.22,trim)
   ring(h,r+.1,.17,white)
   ring(h+1,r+.55,.055,trim)
  }else if(id==='G'||id==='API'){
   for(const side of [-1,1]){
    box(side*1.7,h/2,0,.94,h,2,steel)
    box(side*1.27,h/2,1.04,.14,h,.08,trim)
   }
   box(0,h,0,4.7,1.1,2.4,silver)
   box(0,h-.51,1.24,4.6,.18,.1,trim)
  }else if(type==='database'){
   cyl(h/2,r,h,glass)
   for(let j=1;j<=h;j++){cyl(j,r+.25,.58,steel);ring(j+.26,r+.24,.08,trim)}
  }else if(i===0){
   {
    const dx=0,dz=0,size=type==='frontend'?3.45:2.7
    const level=h
    box(dx,level/2+1,dz,size,level-1,size,glass)
    for(let k=2;k<level;k++){
     box(dx,k,dz,size+.08,.06,size+.08,trim)
     box(dx,k-.28,dz,size+.12,.14,size+.12,steel)
    }
    for(const dir of [-1,1])box(dx+dir*size*.5,level/2+1,dz,size*.1,level,size+.15,silver)
    box(dx,level+.54,dz,size,.19,size,light)
   }

  }else if(i===2){
   box(0,h/2,0,3,h,3,glass)
   for(let k=1;k<h;k++){
    box(0,k,0,3.04,.05,3.04,trim)
    for(let j=-1;j<=1;j++)box(j,k-.4,1.52,.68,.11,.08,(k+j)%3===0?white:steel)
   }
   for(const side of [-1,1]){
    box(1.55*side,h/2,0,.24,h,3.2,silver)
    for(let j=0;j+3<h;j+=3)box(0,j+1.5,1.58,.15,4.27,.15,silver,side*.7854)
   }
   cyl(h+.5,1.64,1,silver,.84)
   cyl(h+1.7,.06,2,trim)
  }else if(i===3){
   cyl(h*.46,1.92,h*.8,glass)
   for(let j=1;j<h*.86;j++){
    ring(j,1.95,.11,steel)
    ring(j+.22,1.95,.04,trim)
   }
   piece(new T.SphereGeometry(2,32,14,0,Math.PI*2,0,Math.PI/2),metal(0x8165a2),0,h*.86,0)
   for(let j=0;j<8;j++)piece(new T.TorusGeometry(2.02,.04,5,24,Math.PI).rotateY(j*Math.PI/8),white,0,h*.86,0)
   ring(h*.86,2.14,.11,trim)
  }else if(i===4&&type==='analysis'){
   cyl(h/2,1.6,h,steel)
   piece(new T.SphereGeometry(1.9,24,12,0,Math.PI*2,0,Math.PI/2),glass,0,h,0)
   for(let j=0;j<4;j++)box(j*.57-.85,1.3+j*.31,1.63,.32,1+j*.62,.12,trim)
   ring(h,2,.12,trim)
  }else if(i===4){
   cyl(h/2,1.3,h,steel)
   for(let j=1;j<h;j+=2){
    cyl(j,2,.81,glass,1.55)
    ring(j-.4,2,.08,trim)
   }
   piece(new T.TorusGeometry(3,.19,8,52).rotateX(1.22),silver,0,h*.64,0)
   piece(new T.TorusGeometry(2.75,.066,6,52).rotateX(1.22),trim,0,h*.64,0)
   for(const side of [-1,1])box(side*2.7,h*.6,0,1.8,.19,1.4,dark)
  }else{
   box(0,h/2,0,3,h,3,glass)
   for(let j=1;j<=h;j++){
    box(0,j,0,3.2,.26,3.2,steel)
    box(0,j+.14,0,3.21,.06,3.21,trim)
   }
   box(0,h+.5,0,2,.8,2,dark)
  }
  finish()
  if(id===main){
   const mark=zone.querySelector('[data-crest]')?.getAttribute('href')
   if(mark){
    const map=new T.TextureLoader().load(mark)
    map.colorSpace=T.SRGBColorSpace
    const mat=new T.MeshStandardMaterial({map,alphaTest:.36,bumpMap:map,bumpScale:.3,emissiveMap:map,emissive:color,emissiveIntensity:.3})
    const crest=new T.Mesh(reactor?new T.CylinderGeometry(2.73,2.73,3,36,1,true,-.56,1.12):new T.PlaneGeometry(3,3),mat)
    const gate=id==='API'||id==='G'
    if(!reactor){
     const plaque=new T.Mesh(new T.BoxGeometry(3.12,3,.24),dark)
     plaque.position.set(0,gate?h:h*.66,1.74)
     group.add(plaque)
    }
    crest.position.set(0,gate?h:h*.66,reactor?0:1.88)
    group.add(crest)
   }
  }
  for(const mesh of group.children)mesh.userData.original=mesh.material
  picks.push(group)
  nodes[id]={id,group,trim,anchor:V(x,h+1.35,z),port:V(x,h+.78,z)}
 }
 for(const {a,b,dotted:dash,type,color:ink} of links){
  const reverse=type==='response'
  const start=nodes[a].port.clone(),end=nodes[b].port.clone()
  const direction=end.clone().sub(start).setY(0).normalize()
  const offset=V(direction.z,0,-direction.x).multiplyScalar(.42)
  start.add(offset).addScaledVector(direction,.88)
  end.add(offset).addScaledVector(direction,-.88)
  const mid=start.clone().lerp(end,.5)
  mid.y=Math.max(start.y,end.y)+(reverse?1:2.4)
  const path=new T.CatmullRomCurve3([start,mid,end])
  const signal=neon(ink)
  for(const p of [start,end]){
   const port=new T.Mesh(new T.SphereGeometry(.19,8,6),signal)
   port.position.copy(p)
   scene.add(port)
  }
  const tip=new T.Mesh(new T.ConeGeometry(reverse?.15:.23,.6,8),signal)
  tip.position.copy(path.getPointAt(.86))
  tip.quaternion.setFromUnitVectors(V(0,1,0),path.getTangentAt(.86))
  scene.add(tip)
  const line=new T.Line(new T.BufferGeometry().setFromPoints(path.getPoints(48)),new T.LineDashedMaterial({color:ink,dashSize:dash?.38:100,gapSize:.22}))
  line.userData.ink=new T.Color(ink)
  line.computeLineDistances()
  scene.add(line)
  const conduit=new T.Mesh(new T.TubeGeometry(path,24,reverse?.03:.065,5,false),signal)
  line.userData.conduit=conduit
  scene.add(conduit)
  const halo=new T.Mesh(new T.TubeGeometry(path,24,.29,6,false),new T.MeshBasicMaterial({color:ink,transparent:true,opacity:.18,depthWrite:false,blending:T.AdditiveBlending}))
  halo.position.y=conduit.position.y
  line.userData.halo=halo
  scene.add(halo)
  line.userData.dashed=dash
  pipes.push({line,a,b})
  for(let n=0;n<3;n++)beats.push({path,line,n})
 }
 const particles=new T.InstancedMesh(new T.SphereGeometry(1,8,6),white,beats.length)
 particles.frustumCulled=false
 scene.add(particles)
 const route=curve([[0,32,41],[-2,15,29],[0,7,17],[0,4.5,6],[0,3,-2],[1,4,-6],[5,11,5],[0,39,14]])
 const aim=curve([[0,4,0],[0,6,0],[0,6,0],[0,5,-4],[0,4,-10],[0,4,-12],[0,3,-7],[0,1,0]])
 const matrix=new T.Matrix4()
 function update(p,time,selected,ratio){
  const t=clamp(p/.84)
  camera.aspect=ratio
  camera.fov=ratio<1.1?69:54
  camera.position.copy(route.getPoint(t))
  const focus=nodes[zone.dataset.focus]
  if(focus&&focus.id===selected){
   const target=focus.port.clone()
   target.y*=.58
   const eye=target.clone().add(V(4,8,ratio<1?17:13))
   camera.position.copy(eye)
   camera.lookAt(target)
  }else camera.lookAt(aim.getPoint(t))
  camera.updateProjectionMatrix()
  lamp.position.set(3*Math.sin(time),6,4+4*Math.cos(time))
  const personal=zone.classList.contains('show-work')
  for(const node of Object.values(nodes)){
   const lit=components[node.id].work.length>0
   if(previousMode!==personal){
    for(const mesh of node.group.children){
     const original=mesh.userData.original
     mesh.material=personal&&!lit&&!original.map?(original.isMeshStandardMaterial?neutral:dimGlass):original
    }
   }
   node.trim.color.copy(color).multiplyScalar(personal?(node.id===selected?3:1.75):(node.id===selected?1.9:.48))
  }
  previousMode=personal
  for(const {a,b,line} of pipes){
   line.userData.hit=!personal&&(a===selected||b===selected)
   line.userData.halo.visible=line.userData.hit
   line.userData.halo.material.opacity=.16+.08*Math.sin(time*4)
   line.userData.conduit.visible=line.userData.hit&&!line.userData.dashed
   line.material.color.copy(line.userData.ink).multiplyScalar(line.userData.hit?2:.4)
  }
  beats.forEach(({line,path,n},j)=>{
   const pt=path.getPoint((time*.28+n/3)%1)
   pt.y+=line.userData.conduit.position.y
   const size=personal?0:line.userData.hit?.205:.075
   particles.setColorAt(j,line.userData.ink)
   particles.setMatrixAt(j,matrix.makeScale(size,size,size).setPosition(pt))
  })
  particles.instanceMatrix.needsUpdate=true
  renderer.render(scene,camera)
 }
 return {nodes,update,camera,picks,scene}
}
export function mount(config){
 const {zone,i,choose,selected,mode,links,main,tone,lite}=config

 if(!renderer){
  renderer=new T.WebGLRenderer({alpha:true,antialias:!lite,powerPreference:'high-performance'})
  renderer.shadowMap.enabled=!lite
  renderer.shadowMap.autoUpdate=false
  renderer.domElement.className='metropolis'
 }
 const canvas=renderer.domElement
 canvas.setAttribute('aria-hidden','true')
 const land=zone.querySelector('.landscape'),plan=zone.querySelector('.scheme')
 const buttons=[...land.querySelectorAll('button')].sort((a,b)=>Number(b.dataset.place===main)-Number(a.dataset.place===main))
 const targets=buttons.map(btn=>plan.querySelector('[data-node="'+btn.dataset.place+'"]'))
 let currentProgress=0,overrideAt=0
 let city,raf,manual=null,mix=0,last=0,steps=0,slow=0,quality=lite?.75:1,inside=false
 const reduce=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches
 const ray=new T.Raycaster()
 function pick(e){
  const r=canvas.getBoundingClientRect()
  ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},city.camera)
  const hit=ray.intersectObjects(city.picks)[0]
  if(hit){choose(hit.object.parent.userData.id);last=0;request()}
 }
 function release(){
  cancelAnimationFrame(raf)
  raf=0
  canvas.removeEventListener('click',pick)
  if(!city)return
  city.scene.traverse(obj=>{
   obj.geometry?.dispose()
   if(obj.userData.original!==obj.material)obj.userData.original?.dispose()
   obj.material?.map?.dispose()
   obj.material?.dispose()
   obj.shadow?.dispose()
  })
  city=null
  active=null
 }
 function request(){if(!raf&&inside&&!document.hidden)raf=requestAnimationFrame(draw)}
 function draw(now){
  raf=0
  if(!inside||document.hidden)return
  if(active!==release){
   active?.()
   active=release
   city=model(config,lite)
   renderer.shadowMap.needsUpdate=true
   land.prepend(canvas)
   canvas.addEventListener('click',pick)
   last=0
  }
  const elapsed=now-last
  if(elapsed<(lite?60:32)){request();return}
  last=now
  if(elapsed>80&&elapsed<350&&++slow>5){quality=Math.max(.56,quality*.8);slow=0}
  const rect=zone.getBoundingClientRect()
  const p=reduce()?0:clamp((56-rect.top)/Math.max(1,rect.height-innerHeight+56))
  if(manual!==null&&Math.abs(p-overrideAt)>.16)manual=null
  if(Math.abs(p-currentProgress)>.001)delete zone.dataset.focus
  currentProgress=p
  const target=manual??smooth((p-.74)/.2)
  mix=manual===null||reduce()?target:mix+Math.sign(target-mix)*Math.min(Math.abs(target-mix),elapsed/520)
  mode(mix>.5)
  const w=land.clientWidth,h=land.clientHeight
  if(!w||!h)return
  const dpr=Math.min(devicePixelRatio,1.35,1250/w)*quality
  const width=Math.round(w*dpr),height=Math.round(h*dpr)
  if(canvas.width!==width||canvas.height!==height)renderer.setSize(width,height,false)
  if(mix<1)city.update(p,reduce()?0:now/1000,selected(),w/h)
  canvas.style.opacity=1-mix
  plan.style.opacity=smooth((mix-.3)/.7)
  plan.inert=mix<.5
  land.inert=mix>=.5
  const taken=[]
  const bounds=plan.getBoundingClientRect()
  buttons.forEach((btn,j)=>{
   const node=city.nodes[btn.dataset.place]
   const v=node.anchor.clone().project(city.camera)
   const x=(v.x+1)*w/2,y=(1-v.y)*h/2
   const dest=targets[j].getBoundingClientRect()
   const left=x+(dest.x-bounds.x+dest.width/2-x)*mix
   const top=y+(dest.y-bounds.y+dest.height/2-y)*mix
   const occluded=Object.values(city.nodes).some(other=>{
    if(other.id===node.id)return false
    const base=other.group.position.clone().project(city.camera)
    const cap=other.anchor.clone().project(city.camera)
    const radius=(other.id==='E'?2.6:1.75)*h/(2*Math.tan(city.camera.fov*Math.PI/360)*city.camera.position.distanceTo(other.anchor))
    return cap.z>0&&cap.z<v.z&&Math.abs((cap.x-v.x)*w/2)<radius+25&&v.y<cap.y+.04&&v.y>base.y
   })
   const hide=(mix<.4&&occluded)||mix>.96||v.z>1||v.z<0||left<btn.offsetWidth/2||left>w-btn.offsetWidth/2||top<15||top>h-15||taken.some(([a,b])=>Math.abs(a-left)<110&&Math.abs(b-top)<31)
   btn.style.visibility=hide?'hidden':'visible'
   if(!hide){
    taken.push([left,top])
    btn.style.left=left+'px'
    btn.style.top=top+'px'
    btn.style.opacity=1-mix
   }
  })
  if(!reduce()&&mix<1)request()
 }
 zone.classList.add('spatial')
 plan.hidden=land.hidden=false
 zone.style.setProperty('--city',tone)
 const observer=new IntersectionObserver(([e])=>{
  inside=e.isIntersecting
  if(inside)request()
  else if(active===release)release()
 })
 observer.observe(zone)
 for(const event of ['scroll','resize','visibilitychange'])window.addEventListener(event,request,{passive:true})
 new MutationObserver(request).observe(document.body,{attributes:true,attributeFilter:['class']})
 zone.addEventListener('click',request)
 return n=>{overrideAt=currentProgress;manual=n;last=performance.now();request()}
}

export {businessScene} from './business-engine.js'
