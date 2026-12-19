// Original procedural score. No samples, network requests or audio graph before opt-in.
import {t} from './missions.js'

// Fundamental, upper voices, movement rate and filtered air frequency.
const palettes={
 space:[55,82.41,110.12,164.81,246.94,.054,380],
 distributed:[73.42,110,146.83,220,369.99,.115,680],
 energy:[50,100.08,150,200,300.18,.21,950],
 bank:[65.41,98,130.9,196,293.66,.155,1450],
 access:[58.27,87.31,174.61,220,261.63,.068,490],
 commerce:[82.41,123.47,164.81,246.94,311.13,.13,830]
}
// Each gesture is a short sequence of sine glides [start, end, seconds, delay].
const cues={
 select:[[440,441,.19],[660,660,.28,.075]],
 travel:[[74,196,.78],[147,294,.63,.1]],
 city:[[165,164,.66],[247,246,.7,.12],[330,329,.6,.23]],
 credit:[[294,294,.32],[440,440,.4,.14]],
 phone:[[740,740,.2],[988,988,.23,.09]],
 tap:[[880,884,.14],[1175,1175,.18,.095]],
 send:[[280,740,.26],[395,820,.2,.13]],
 check:[[530,480,.15],[530,480,.15,.13]],
 paid:[[494,494,.28],[740,740,.36,.1],[988,988,.29,.34]],
 deny:[[330,294,.2],[247,220,.28,.14]],
 grid:[[98,102,.7],[150,149,.72,.07]],
 power:[[100,151,.62],[201,300,.54,.11]],
 agents:[[740,740,.1],[988,988,.1,.11],[830,830,.13,.22]],
 monitor:[[587,587,.26],[880,880,.33,.15]],
 delta:[[392,494,.21],[494,392,.24,.21]],
 record:[[294,330,.18]],map:[[330,660,.33],[494,660,.24,.13]],
 process:[[392,392,.12],[523,523,.12,.11]],
 transfer:[[220,440,.41],[330,660,.37,.09]],
 done:[[392,392,.4],[587,587,.52,.15]],
 request:[[349,349,.32]],open:[[174,349,.52],[261,523,.55,.09]],
 edit:[[523,523,.25],[698,698,.34,.11]],
 product:[[622,659,.16]],basket:[[415,415,.21],[622,622,.29,.09]],
 discover:[[311,622,.23],[932,932,.2,.16]],
 suggest:[[415,415,.28],[523,523,.3,.11],[622,622,.4,.22]]
}
const stages={
 distributed:['credit','phone','select','tap','send','check','payment','city'],
 energy:['grid','power','agents','monitor','delta'],
 bank:['record','map','process','check','transfer','done'],
 access:['request','check','decision',null,'decision'],
 commerce:[null,'product','basket','send','process','suggest']
}
let engine,sections=[],volume=32,enabled=false,frame=0,lastScene='',lastCue='',lastTime=-Infinity
let depth=0,velocity=0
const storageKey='portfolio-volume'
try{
 const saved=localStorage.getItem(storageKey)
 if(saved!==null&&Number.isFinite(+saved))volume=Math.max(0,Math.min(100,+saved))
}catch{}
function create(ctx){
 const gain=(dest,value)=>{
  const g=ctx.createGain()
  g.gain.value=value
  g.connect(dest)
  return g
 }
 const master=gain(ctx.destination,0),ambient=gain(master,.52),fx=gain(master,.36)
 // Two short, non-feedback reflections leave space for the next cue.
 for(const [seconds,pan] of [[.135,-.6],[.231,.6]]){
  const delay=ctx.createDelay(.3)
  delay.delayTime.value=seconds
  const room=ctx.createBiquadFilter()
  room.frequency.value=1450
  fx.connect(delay)
  delay.connect(room)
  const reflection=gain(master,seconds<.2?.14:.08)
  if(ctx.createStereoPanner){
   const position=ctx.createStereoPanner()
   position.pan.value=pan
   room.connect(position)
   position.connect(reflection)
  }else room.connect(reflection)
 }
 const move=(param,v,t=.09)=>param.setTargetAtTime(v,ctx.currentTime,t)
 const noise=ctx.createBuffer(2,ctx.sampleRate*3,ctx.sampleRate)
 for(let channel=0;channel<2;channel++){
  const data=noise.getChannelData(channel)
  for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
 }
 const wind=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),air=gain(ambient,.12)
 wind.buffer=noise
 wind.loop=true
 filter.type='lowpass'
 filter.Q.value=.75
 wind.connect(filter)
 filter.connect(air)
 wind.start()
 let current,previous,notes=[],motion=''
 function bed(key){
  const palette=palettes[key]
  const bus=gain(ambient,0),sources=[]
  const lfo=ctx.createOscillator()
  lfo.frequency.value=palette[5]
  sources.push(lfo)
  for(const [j,level] of [.13,.09,.07,.045,.028].entries()){
   const osc=ctx.createOscillator(),voice=gain(bus,level)
   osc.frequency.value=palette[j]
   const tremolo=gain(voice.gain,level*(j%2?-.42:.31))
   lfo.connect(tremolo)
   if(ctx.createStereoPanner){
    const pan=ctx.createStereoPanner()
    pan.pan.value=[0,-.32,.32,-.54,.54][j]
    osc.connect(pan)
    pan.connect(voice)
   }else osc.connect(voice)
   sources.push(osc)
  }
  sources.forEach(s=>s.start())
  move(bus.gain,1,.34)
  return {key,bus,sources}
 }
 function retire(group,fast=false){
  if(!group)return
  move(group.bus.gain,0,fast?.012:.25)
  for(const source of group.sources)source.stop(ctx.currentTime+(fast?.06:1.55))
 }
 function scene(key,fall,speed){
  if(current?.key!==key){
   retire(previous,true)
   previous=current
   retire(current)
   current=bed(key)
   motion=''
  }
  const swell=Math.max(speed,fall>.46&&fall<1?Math.sin((fall-.46)/.54*Math.PI):0)
  const dive=fall<1?Math.sin(Math.PI*fall):0
  const next=[Math.round(swell*100),Math.round(dive*100)].join('/')
  if(next===motion)return
  motion=next
  move(filter.frequency,palettes[key][6]+swell*2300+dive*320,.13)
  move(air.gain,.105+swell*.46,.15)
  move(current.sources[1].detune,-180*dive,.15)
  move(current.sources[5].detune,620*swell,.14)
  move(ambient.gain,.52+.12*dive-.16*swell,.13)
 }
 function silence(){
  for(const note of notes)retire(note,true)
  notes=[]
 }
 function play(name){
  silence()
  const bus=gain(fx,1),sources=[]
  for(const [from,to,duration,delay=0] of cues[name]){
   const at=ctx.currentTime+delay,osc=ctx.createOscillator(),env=gain(bus,0)
   osc.frequency.setValueAtTime(from,at)
   osc.frequency.exponentialRampToValueAtTime(to,at+duration)
   env.gain.setValueAtTime(0,at)
   env.gain.linearRampToValueAtTime(from>700?.09:.14,at+duration*.12)
   env.gain.exponentialRampToValueAtTime(.0001,at+duration)
   osc.connect(env)
   osc.start(at)
   osc.stop(at+duration+.01)
   sources.push(osc)
  }
  notes.push({bus,sources})
 }
 return {ctx,scene,play,silence,level:v=>move(master.gain,v/100,.025)}
}
let pending
function cue(name){
 if(!name||!enabled||document.hidden||!engine||engine.ctx.state!=='running')return
 const now=performance.now()
 if(now-lastTime<(lastCue===name?350:145))return
 lastCue=name
 lastTime=now
 try{engine.play(name)}catch{disable(true)}
}
function refresh(){
 frame=0
 if(!enabled||document.hidden||!engine)return
 try{
  const center=innerHeight*.5
  const el=sections.find(section=>{
   const r=section.getBoundingClientRect()
   return r.top<=center&&r.bottom>center
  })
  const key=el?.dataset.soundscape||'space'
  const step=el?.dataset.audioStep
  const scene=(el?.id||'space')+'/'+(step??'')
  engine.scene(key,depth,velocity)
  if(scene===lastScene)return
  clearTimeout(pending)
  const before=lastScene
  lastScene=scene
  if(!before||!el)return
  const name=step??(el.classList.contains('district')?'city':el.classList.contains('approach')?'travel':null)
  // Only the last settled scene gets a gesture, even on a multi-chapter jump.
  if(name)pending=setTimeout(()=>cue(name),90)
 }catch{disable(true)}
}
function schedule(){
 if(enabled&&!frame&&!document.hidden)frame=requestAnimationFrame(refresh)
}
export function flightAudio(entry,speed){
 depth=entry
 velocity=speed
 schedule()
}
export function storyAudio(zone,key,state){
 let name=stages[key][state.k]
 if(name==='payment')name=state.declined?'deny':'paid'
 if(name==='decision')name=state.access?'open':'deny'
 zone.dataset.audioStep=name||''
 schedule()
}
export function effect(name){
 if(!enabled)return
 clearTimeout(pending)
 cue(name)
}
let button,slider,wrap
function render(error=false){
 const text=error?t('Audio unavailable. Retry','Son indisponible. Réessayer'):enabled?t('Mute sound','Couper le son'):t('Enable sound','Activer le son')
 button.title=text
 button.setAttribute('aria-label',text)
 button.setAttribute('aria-pressed',String(enabled))
 wrap.classList.toggle('audible',enabled)
 slider.disabled=!enabled
}
function disable(error=false){
 enabled=false
 clearTimeout(pending)
 cancelAnimationFrame(frame)
 frame=0
 lastScene=lastCue=''
 lastTime=-Infinity
 const old=engine
 engine=null
 if(old){
  try{old.level(0)}catch{}
  setTimeout(()=>old.ctx.close().catch(()=>{}),110)
 }
 render(error)
}
function resume(){
 const active=engine
 if(!active)return
 try{
  active.ctx.resume().then(()=>{
   if(engine!==active||document.hidden)return
   active.level(volume)
   schedule()
  }).catch(()=>{if(engine===active)disable(true)})
 }catch{disable(true)}
}
function toggle(){
 if(enabled)return disable()
 let ctx
 try{
  const Context=window.AudioContext||window.webkitAudioContext
  ctx=new Context()
  engine=create(ctx)
  enabled=true
  render()
  wrap.classList.remove('folded')
  button.focus({preventScroll:true})
  // Keep resume in the activation handler for mobile Safari.
  resume()
 }catch{
  if(ctx&&!engine)ctx.close().catch(()=>{})
  disable(true)
 }
}
export function installAudio(missions){
 wrap=document.createElement('div')
 wrap.className='sound-control'
 wrap.innerHTML=`<button type="button"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="silent" d="m16 10 5 5m0-5-5 5"/><path class="waves" d="M16 9q3 3 0 6M19 6q6 6 0 12"/></svg></button>
 <label>${t('Volume','Volume')} <input type="range" min="0" max="100" value="${volume}" aria-label="Volume"></label>`
 document.body.append(wrap)
 button=wrap.querySelector('button')
 slider=wrap.querySelector('input')
 button.onclick=toggle
 slider.oninput=()=>{
  volume=Number(slider.value)
  try{localStorage.setItem(storageKey,String(volume))}catch{}
  engine?.level(volume)
 }
 wrap.onkeydown=e=>{
  if(e.key==='Tab')wrap.classList.remove('folded')
  if(e.key==='Escape'){
   button.focus({preventScroll:true})
   wrap.classList.add('folded')
  }
 }
 wrap.onfocusin=()=>wrap.classList.remove('folded')
 wrap.onpointerenter=()=>wrap.classList.remove('folded')
 new IntersectionObserver(([entry])=>wrap.classList.toggle('at-home',entry.isIntersecting)).observe(document.querySelector('header'))
 render()
 for(const {key} of missions){
  for(const id of ['approach-'+key,key+'-story',key+'-city',key]){
   const section=document.getElementById(id)
   if(section){
    section.dataset.soundscape=key
    sections.push(section)
   }
  }
 }
 addEventListener('resize',schedule,{passive:true})
 addEventListener('scroll',()=>{
  if(enabled&&document.activeElement===button)wrap.classList.add('folded')
  schedule()
 },{passive:true})
 document.addEventListener('visibilitychange',()=>{
  if(!enabled)return
  if(!document.hidden){resume();return}
  clearTimeout(pending)
  cancelAnimationFrame(frame)
  frame=0
  lastScene=''
  try{
   engine.silence()
   engine.level(0)
   const active=engine
   active.ctx.suspend().catch(()=>{if(engine===active)disable(true)})
  }catch{disable(true)}
 })
 addEventListener('pagehide',()=>disable())
}
