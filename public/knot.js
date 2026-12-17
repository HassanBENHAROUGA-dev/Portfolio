const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const toggle = document.querySelector('button')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const {sin, cos, PI} = Math
const points = []
// Build rings perpendicular to the tangent of a trefoil.
for (let i=0; i<384; i++) {
  const t=i*PI/192
  const x=sin(t)+2*sin(2*t), y=cos(t)-2*cos(2*t), z=-sin(3*t)
  const dx=cos(t)+4*cos(2*t), dy=-sin(t)+4*sin(2*t), dz=-3*cos(3*t)
  const a=Math.atan2(dy,dx), b=Math.atan2(dz,Math.hypot(dx,dy))
  for(let j=0;j<68;j++){
    const u=j*PI/34+t
    const r=.69*cos(u), s=.69*sin(u)
    points.push([x-r*sin(a)-s*cos(a)*sin(b), y+r*cos(a)-s*sin(a)*sin(b), z+s*cos(b)])
  }
}
let running=!reduced.matches, visible=true, time=0, last=0, frame
let target=0, tilt=0
canvas.onpointermove=e=>target=(e.offsetX/canvas.clientWidth-.5)*.8
canvas.onpointerleave=()=>target=0
function draw(){
  const w=canvas.width, unit=w/7.9
  ctx.clearRect(0,0,w,w)
  const angle=time*.24+.42, turn=.36*sin(time*.45)+tilt
  const c=cos(angle), s=sin(angle), p=cos(turn), q=sin(turn)
  ctx.fillStyle='#bdff50'
  for(const [x,y,z] of points){
    const X=x*p+z*q, Z=z*p-x*q
    const scale=unit*(1+Z*.048)
    const size=unit*(.018+.016*(Z+2)/4)
    ctx.globalAlpha=Math.min(1,.08+.87*((Z+3)/5)**2)
    ctx.fillRect(w/2+(X*c-y*s)*scale,w/2+(X*s+y*c)*scale,size,size)
  }
}
function animate(now){
  if(now-last>=32){
    time+=Math.min(now-last,60)/1000
    last=now
    tilt+=(target-tilt)*.1
    draw()
  }
  frame=requestAnimationFrame(animate)
}
function sync(){
  cancelAnimationFrame(frame)
  toggle.textContent=running?'Ⅱ':'▶'
  const french = document.documentElement.lang === 'fr'
  toggle.setAttribute('aria-label', french
    ? (running ? 'Suspendre l’animation' : 'Lancer l’animation')
    : (running ? 'Pause animation' : 'Play animation'))
  if(running && visible) frame=requestAnimationFrame(animate)
}
toggle.onclick=()=>{running=!running;sync()}
reduced.onchange=()=>{running=!reduced.matches;sync()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)
new ResizeObserver(()=>{
  canvas.width=canvas.height=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
  draw()
}).observe(canvas)
sync()
