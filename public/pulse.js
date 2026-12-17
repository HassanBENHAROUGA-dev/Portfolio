import icons from './icons.js'
import './space.js'
const $=s=>document.querySelector(s)
const fr=document.documentElement.lang==='fr'
const t=(a,b)=>fr?b:a
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const btn=$('.controls button')
let paused=motion.matches
function sync(){
 document.body.classList.toggle('still',paused)
 btn.textContent=paused?'▶':'Ⅱ'
 btn.setAttribute('aria-label',paused?t('Play animation','Lancer l’animation'):t('Pause animation','Suspendre l’animation'))
}
btn.onclick=()=>{paused=!paused;sync()}
motion.onchange=()=>{paused=motion.matches;sync()}
sync()

document.querySelector('nav a').href='#galaxy'
document.querySelector('nav a').textContent=t('Galaxy','Galaxie')
$('.controls span').textContent=''

$('#profil .actions').insertAdjacentHTML('beforeend',`<a download href="${$('.resume').href}">${t('Download PDF','Télécharger le PDF')} ↓</a>`)
$('#experience').insertAdjacentHTML('afterend',`<section class="play"><div><small>// 04</small><h2>${t('Test your skills','Teste tes connaissances')}<span>.</span></h2></div><button class="quiz">${t('Tech quiz','Quiz tech')} ↗</button></section>`)
import('./quiz.js')
const stack=[
 ['Openjdk','Java','#ff9165'],['Spring','Spring Boot','#7fd657'],['Angular','Angular','#ff3863'],
 ['Services','Microservices'],['Apachekafka','Kafka']
]

const strip=$('.stack-line')
const targets=['bank','distributed','energy','commerce','energy']
strip.innerHTML=stack.map(([key,label],i)=>{
 const logo=key==='Services'
   ? '<g fill="none" stroke="currentColor" stroke-width="1.7"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/></g>'
   : key==='Openjdk'
   ? '<g fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"><path d="M4 13Q4 21 11 21T18 13ZM18 14Q24 12 21 16L17 18M3 23H19M10 10C3 6 16 6 12 1M14 11C10 8 18 7 17 4"/></g>'
   : '<path fill="currentColor" d="'+icons[key]+'"/>'

 return '<a class="planet" href="#'+targets[i]+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+logo+'</svg>'+label+'</a>'
}).join('')
strip.insertAdjacentHTML('beforebegin','<span class="scroll-hint">↓　'+t('Scroll to explore','Défile pour explorer')+'</span>')
btn.disabled=false
