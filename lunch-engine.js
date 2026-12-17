import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const V=(...a)=>new T.Vector3(...a)
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
const path=points=>new T.CatmullRomCurve3(points.map(v=>V(...v)))
export function buildLunch({state,lite},renderer){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.04,190)
 scene.fog=new T.FogExp2(0x0b213d,.022)
 const sun=new T.DirectionalLight(0xffeed9,2.4)
 sun.position.set(-5,12,8)
 const flash=new T.PointLight(0x49ffda,14,9)
 scene.add(sun,flash,new T.HemisphereLight(0xc5efff,0x446498,1.9))
 const metal=c=>new T.MeshStandardMaterial({color:c,metalness:.4,roughness:.36})
 const lit=c=>new T.MeshBasicMaterial({color:c})
 const steel=metal(0x52769a),ink=metal(0x0b1930),glass=metal(0x193a5e),mint=lit(0x42ffdc),ice=lit(0x86c8ff),cream=lit(0xffdf98)
 const blocks=new Map()
 function add(g,m,x,y,z,parent){
  if(!parent){
   if(!blocks.has(m))blocks.set(m,[])
   blocks.get(m).push(g.translate(x,y,z))
   return
  }
  const mesh=new T.Mesh(g,m)
  mesh.position.set(x,y,z);parent.add(mesh);return mesh
 }
 const box=(x,y,z,w,h,d,m,parent)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,parent)
 const ball=(x,y,z,r,m,parent)=>add(new T.SphereGeometry(r,20,14),m,x,y,z,parent)
 const disc=(x,y,z,r,h,m,parent)=>add(new T.CylinderGeometry(r,r,h,32),m,x,y,z,parent)
 function group(x=0,y=0,z=0){
  const g=new T.Group();scene.add(g);g.position.set(x,y,z);return g
 }
 function sign(text,x,y,z,w,h,parent=scene){
  const c=document.createElement('canvas')
  c.width=512;c.height=144
  const ctx=c.getContext('2d')
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='bold 92px Arial';ctx.fillStyle='#bdfff3';ctx.fillText(text,256,75,485)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  return add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,alphaTest:.28}),x,y,z,parent)
 }
 function tower(x,z,h,w=3){
  box(x,h/2,z,w,h,w,glass)
  for(const d of [-1,1]){
   box(x+d*w*.49,h/2,z,.2,h,w+.14,steel)
   box(x+d*w*.45,h/2,z+w*.51,.065,h,.075,mint)
  }
  for(let n=1;n<h;n++){
   box(x,n,z,w+.14,.12,w+.17,ink)
   for(let j=0;j<5;j++)box(x+(j-2)*w*.16,n-.46,z+w/2+.03,w*.105,.25,.04,(j+n)%4===0?cream:(j+n)%3?steel:ice)
  }
  box(x,h,z,w+.25,.14,w+.25,mint)
  box(x,h+.44,z,w*.72,.68,w*.72,ink)
 }
 box(0,-.23,0,85,.42,85,ink)
 for(let j=-15;j<=15;j++){
  box(j*2,0,0,.026,.018,60,steel)
  box(0,0,j*2,60,.018,.026,steel)
 }
 for(const x of [-9,9]){
  for(let j=0;j<5;j++)tower(x,j*6-7,5+(j*7+Math.abs(x*2))%8)
  for(let j=0;j<10;j++)tower(x*1.9,j*5-24,6+(j*13)%11,4)
 }
 for(let j=-4;j<=4;j++)tower(j*4,-19,7+(j*j*5)%9)
 tower(-5,-9,10,4);tower(5,-9,11,4)
 for(const x of [-5,5]){
  box(x,8.35,-6.9,3.8,1.5,.32,ink)
  const src=document.querySelector('[data-crest="0"]')?.getAttribute('href')
  if(src){
   const map=new T.TextureLoader().load(src)
   map.colorSpace=T.SRGBColorSpace
   add(new T.PlaneGeometry(3.55,3.55),new T.MeshStandardMaterial({map,alphaTest:.42,emissiveMap:map,emissive:0x42ffcb,bumpMap:map,bumpScale:.15}),x,8.35,-6.725,scene)
  }
 }
 for(const x of [-5.8,5.8]){
  box(x,.04,7,.055,.05,30,mint)
  for(let j=0;j<5;j++){
   box(x,1.55,j*4,.08,3,.08,steel)
   box(x,3.08,j*4,.5,.13,.5,cream)
  }
 }
 const shops=[]
 for(const x of [-3,3]){
  box(x,1.85,-1.7,5.4,3.7,3.4,glass)
  box(x,2.98,.09,5.38,1.12,.2,ink)
  sign(x<0?'LUNA':'NOVA',x,3.03,.22,2.8,.85)
  for(let j=0;j<5;j++)box(x-2+j,1.55,.03,.075,2.6,.15,steel)
  box(x,.62,.85,4.5,1.24,1.3,ink)
  box(x,1.26,.85,4.6,.08,1.4,steel)
  const rim=lit(0x39fdda)
  box(x,2.53,.39,5.5,.12,.87,rim,scene)
  box(x,.99,1.51,4.45,.055,.04,rim,scene)
  const lamp=new T.PointLight(0x38ffdd,1,6)
  lamp.position.set(x,2.42,1.35);scene.add(lamp)
  shops.push({rim,lamp})
 }
 const customer=group()
 const jacket=metal(0x21a99e),skin=metal(0xe4a37b)
 const legs=[],arms=[]
 for(const d of [-1,1]){
  const leg=new T.Group();customer.add(leg);leg.position.set(.13*d,.9,0)
  add(new T.CapsuleGeometry(.103,.57,5,10),ink,0,-.39,0,leg)
  box(0,-.78,-.07,.22,.15,.37,steel,leg)
  legs.push(leg)
  const arm=new T.Group();customer.add(arm);arm.position.set(.32*d,1.48,0)
  add(new T.CapsuleGeometry(.09,.42,4,10),jacket,0,-.25,0,arm)
  ball(0,-.57,0,.09,skin,arm)
  arms.push(arm)
 }
 add(new T.CapsuleGeometry(.26,.34,6,14),jacket,0,1.22,0,customer)
 ball(0,1.82,0,.226,skin,customer)
 ball(0,1.915,.023,.226,ink,customer).scale.y=.75
 const phone=group()
 box(0,0,0,.32,.6,.049,ink,phone)
 box(0,0,.029,.28,.54,.01,glass,phone)
 const amounts=[sign('42 €',0,.055,.038,.27,.12,phone),sign('8 €',0,.055,.038,.27,.12,phone)]
 box(0,-.09,.04,.18,.018,.01,mint,phone)
 function card(){
  const g=group()
  box(0,0,0,1.58,.98,.055,metal(0x0cd69e),g)
  box(-.46,0,.035,.28,.23,.012,cream,g)
  for(let n=0;n<4;n++)box(-.48+n*.31,-.27,.036,.21,.03,.01,ink,g)
  sign('Pluxee',.29,.21,.038,.76,.25,g)
  return g
 }
 const cards=[card(),card(),card()],payment=card()
 const terminal=group()
 const screen=lit(0x53cfff)
 box(0,0,0,.62,.82,.16,ink,terminal)
 box(0,.12,.09,.49,.42,.02,screen,terminal)
 for(let j=0;j<3;j++)box((j-1)*.15,-.21,.09,.1,.08,.03,steel,terminal)
 terminal.rotation.x=-.56
 const dish=group()
 disc(0,0,0,.53,.06,lit(0xfaf2d8),dish)
 const food=metal(0x89c737)
 for(let j=0;j<13;j++)ball(Math.sin(j*2)*.24,.08+(j%3)*.035,Math.cos(j*2)*.24,.14,food,dish)
 const beams=[]
 function beam(points,r){
  const line=path(points)
  const color=lit(0x52ffec)
  const rail=add(new T.TubeGeometry(line,56,r,7,false),color,0,0,0,scene)
  const core=ball(0,0,0,r*4,lit(0xffffff),scene)
  const aura=ball(0,0,0,r*9,new T.MeshBasicMaterial({transparent:true,opacity:.32,blending:T.AdditiveBlending,depthWrite:false}),scene)
  function show(visible,u,tint=0x44ffdb){
   rail.visible=core.visible=aura.visible=visible
   if(!visible)return
   color.color.set(tint);aura.material.color.set(tint)
   core.position.copy(line.getPointAt(Math.max(0,Math.min(1,u))))
   aura.position.copy(core.position)
   return core.position
  }
  return show
 }
 for(let j=0;j<3;j++){
  const x=(j-1)*3.3
  cards[j].position.set(x,5,2)
  cards[j].scale.setScalar(1.63)
  beams.push(beam([[-5,9,-7],[x,10,-3],[x,5,2]],.036))
 }
 const paths=[-3,3].map(x=>beam([[x+.52,1.65,1.24],[x+1,4,2],[0,6,1],[2,9,-3],[5,9,-7]],.055))
 const network=[[-9,7,5],[-5,9,-7],[5,9,-7],[9,7,5]].map((p,j)=>beam([p,[0,9+j*.35,0],[j<2?9:-9,5,11]],.045))
 const skyline=group()
 for(const [mat,parts] of blocks){
  const mesh=new T.Mesh(mergeGeometries(parts),mat)
  skyline.add(mesh);parts.forEach(g=>g.dispose())
 }
 const shadow=disc(0,.022,0,.53,.01,ink.clone(),scene)
 shadow.scale.z=.64
 const look=V(),eye=V()
 return {scene,paint(time,aspect){
  const s=Math.min(8,state.p*8),x=state.restaurant?3:-3
  const a=ease(s-1.6),walk=ease((s-.72)/1.93)
  customer.position.set((x-.45)*a,0,10-7.68*walk)
  shadow.position.x=customer.position.x;shadow.position.z=customer.position.z
  const gait=Math.sin(s*22)*.56*Math.sin(Math.PI*walk)
  legs[0].rotation.x=gait;legs[1].rotation.x=-gait
  arms[0].rotation.x=-gait
  arms[1].rotation.x=gait+1.65*ease((s-.8)*4)
  phone.position.copy(customer.position).add(V(.34,-.03+1.55,-.58))
  phone.rotation.x=-.24
  phone.visible=s>=.86&&s<2.7
  amounts[0].visible=!state.declined;amounts[1].visible=state.declined
  for(let j=0;j<3;j++){
   cards[j].visible=s<1
   beams[j](s<1,(s*1.05+time*.34+j*.12)%1)
  }
  shops.forEach(({rim,lamp},j)=>{
   const strength=s<1?.06:s<2||j===state.restaurant?1:.16
   rim.color.set(0x3cffe2).multiplyScalar(strength)
   lamp.intensity=8*strength
  })
  terminal.position.set(x+.52,1.61,1.19)
  dish.visible=s>=2&&s<7
  dish.position.set(x-.83,1.34,.9)
  food.color.set(state.restaurant?0xffab3d:0x7db942)
  payment.visible=s>=2.76&&s<4.2
  payment.scale.setScalar(.38)
  const tap=ease((s-3)*1.6)
  payment.position.set(x-.15+.59*tap,1.6+.16*tap,1.83-.38*tap)
  payment.rotation.x=-.22-tap*.45
  const result=state.declined?0xff405d:0x39fa89
  screen.color.set(s>=6?result:0x45dafa)
  const u=s<5?ease(s-4):1-ease((s-5.62)/.38)
  flash.intensity=0
  paths.forEach((show,j)=>{
   const pos=show(j===state.restaurant&&s>=4&&s<6.12,u,s>=5.62?result:0x4efff6)
   if(pos){flash.position.copy(pos);flash.intensity=28;flash.color.set(s>=5.62?result:0x4efff6)}
  })
  if(s>=6&&s<7){flash.position.set(x+.52,1.91,1.68);flash.color.set(result);flash.intensity=2.4}
  network.forEach((show,j)=>show(s>=6.8,(time*.32+j/4)%1))
  const fade=ease((s-6.64)*1.7)
  for(const mat of blocks.keys()){mat.transparent=fade>0;mat.opacity=1-.86*fade;mat.depthWrite=fade<.2}
  const px=customer.position.x,pz=customer.position.z
  const frames=[
   [0,[7,15,21],[0,6,-3]],[.78,[2,11,16],[0,6,-2]],
   [1.32,[px+1.4,2.48,pz+1.25],[px+.28,1.51,pz-.48]],
   [2.12,[1,4.8,13],[0,2,0]],[2.76,[x+2.6,2.83,6.6],[x,1.9,.85]],
   [3.3,[x+1.24,2.35,3.05],[x+.34,1.64,1.39]],
   [3.85,[x+1.3,2.32,3.2],[x+.46,1.65,1.34]],
   [4.42,[6,9,13],[0,5,0]],[5.05,[3,10,2],[5,8.6,-7]],
   [5.51,[4,10,2],[5,8.6,-7]],[5.84,[-2,10,14],[1,6,0]],
   [6.22,[x+2,2.7,4.9],[x+.25,1.72,1.32]],[6.58,[x+2,2.7,4.9],[x+.25,1.72,1.32]],
   [7.28,[1,28,18],[0,3,-2]],[8,[0,38,12],[0,1,0]]
  ]
  const j=frames.findIndex(f=>f[0]>=s)
  const [start,e1,l1]=frames[Math.max(0,j-1)],[end,e2,l2]=frames[j]
  const q=ease((s-start)/(end-start||1))
  eye.set(...e1).lerp(V(...e2),q);look.set(...l1).lerp(V(...l2),q)
  camera.position.copy(eye)
  camera.fov=aspect<1.12?59:45;camera.aspect=aspect;camera.updateProjectionMatrix()
  camera.lookAt(look)
  renderer.render(scene,camera)
 }}
}
