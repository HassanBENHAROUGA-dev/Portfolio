const fr=document.documentElement.lang==='fr'
const views=['knot','studio','wave','pulse']
const local=['127.0.0.1','localhost'].includes(location.hostname)
const choice=new URLSearchParams(location.search).get('view')
const view=local && views.includes(choice)?choice:'pulse'
document.body.classList.replace('pulse',view)
const hero=document.querySelector('.hero')
if(view!=='pulse'){
 hero.parentElement.replaceWith(hero)
 hero.querySelector('.singularity').remove()
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 hero.querySelector('.stack-line').replaceWith(canvas)
 hero.querySelector('.role').textContent=fr?'Ingénieur logiciel full stack':'Full Stack Software Engineer'
}
if(local && choice){
  const picker=document.createElement('div')
  picker.className='picker'
  for(const name of views){
    const link=document.createElement('a')
    link.href='?view='+name
    link.textContent=name
    if(name===view) link.className='chosen'
    picker.append(link)
  }
  hero.append(picker)
  for(const link of document.querySelectorAll('.langs a')) link.search=location.search
}
import('./work.js')
if(view==='pulse'){
  import('./pulse.js')
}else if(view==='knot'){
  const script=document.createElement('script')
  script.src='/knot.js'
  document.head.append(script)
}else{
  const c=hero.querySelector('canvas'), btn=hero.querySelector('button')
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  let play=!media.matches, visible=true, time=0, frame, last=0, x=0,y=0,dx=0,dy=0
  let paint
  hero.onpointermove=e=>{
    const rect=hero.getBoundingClientRect()
    dx=(e.clientX-rect.left)/rect.width-.5
    dy=(e.clientY-rect.top)/rect.height-.5
  }
  hero.onpointerleave=()=>dx=dy=0
  const label=hero.querySelector('.controls span')
  if(view==='studio'){
    label.textContent='02 / STUDIO'
    const art=document.createElement('div')
    art.className='art'
    art.setAttribute('aria-hidden','true')
    art.innerHTML='<img src="/hassan.webp" alt=""><svg viewBox="0 0 400 400"><defs><path id="orbit" d="M200 200m-181 0a181 181 0 1 1 362 0a181 181 0 1 1 -362 0"/></defs><text><textPath href="#orbit" textLength="1136">JAVA ✳ SPRING BOOT ✳ REACT ✳ REDUX ✳ POSTGRESQL ✳ KAFKA ✳ ANGULAR ✳ TYPESCRIPT ✳ </textPath></text></svg>'
    c.replaceWith(art)
    const ring=art.querySelector('svg')
    paint=()=>{
      ring.style.transform='rotate('+time*8+'deg)'
      art.style.transform='perspective(850px) rotateY('+x*23+'deg) rotateX('+(-y*23)+'deg) translateY('+Math.sin(time*1.6)*6+'px)'
    }
  }else{
    label.textContent='03 / WAVE'
    hero.querySelector('h1 br').replaceWith(' ')
    const ctx=c.getContext('2d')
    paint=()=>{
      const w=c.width,h=c.height
      ctx.clearRect(0,0,w,h)
      const gradient=ctx.createLinearGradient(0,0,w,0)
      gradient.addColorStop(0,'#52eaff')
      gradient.addColorStop(.52,'#8085ff')
      gradient.addColorStop(1,'#f28aff')
      ctx.strokeStyle=gradient
      ctx.lineWidth=w/1450+.45
      const grid=[]
      for(let i=0;i<=52;i++){
        const z=i/52, row=[]
        ctx.beginPath()
        for(let j=0;j<=120;j++){
          const u=j/120-.5
          const a=u*(1+z*.55)
          const wave=Math.sin(11*a+time+z*5)+.46*Math.cos(a*22-z*7-time*1.4)
          const v=.38+.82*z*z+wave*(.048+.34*u*u)+.13*Math.sin(6*u+time)*x+.16*y
          row.push([(a+.5)*w,v*h])
          ctx.lineTo(...row[j])
        }
        ctx.globalAlpha=.23+.6*z
        ctx.stroke()
        grid.push(row)
      }
      ctx.globalAlpha=.29
      for(let j=0;j<=120;j+=2){
        ctx.beginPath()
        for(const row of grid) ctx.lineTo(...row[j])
        ctx.stroke()
      }
    }
    new ResizeObserver(()=>{
      c.width=c.clientWidth*1.5
      c.height=c.clientHeight*1.5
      paint()
    }).observe(c)
  }
  function tick(now){
    if(now-last>24){
      time+=Math.min(50,now-last)/1000
      last=now
      x+=(dx-x)*.12
      y+=(dy-y)*.12
      paint()
    }
    frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame)
    btn.textContent=play?'Ⅱ':'▶'
    btn.setAttribute('aria-label',fr?(play?'Suspendre l’animation':'Lancer l’animation'):(play?'Pause animation':'Play animation'))
    document.body.classList.toggle('paused',!play)
    if(play&&visible) frame=requestAnimationFrame(tick)
  }
  btn.onclick=()=>{play=!play;sync()}
  media.onchange=()=>{play=!media.matches;sync()}
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero)
  sync()
}
if(view!=='pulse') document.querySelector('.controls button').disabled=false
