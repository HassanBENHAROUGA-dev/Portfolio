import {effect} from './audio.js'
﻿import {missions,t} from './missions.js'

const stacks=[
 "Java · Spring Boot · React · Redux · Azure · Kubernetes",
 "Java · Spring Boot · Angular · AG Grid · Oracle · SQL/PLSQL · Kafka · Spock · Cucumber",
 "Java · Spring Boot · Oracle · XSLT",
 "Angular · Node.js · Express · AWS · Docker · Mocha · Chai",
 "Java · Spring Boot · Spring Cloud · Angular · Spring Security · JWT · Eureka · OpenFeign · Python · Flask · Power BI"
]
export function projectDetails(i){
 const m=missions[i]
 return {
  role:m.role,
  description:m.intro+' '+m.architecture,
  stack:stacks[i]
 }
}
export function projectPanel(map,colors){
 const dialog=document.createElement('dialog')
 dialog.className='project-panel'
 dialog.setAttribute('aria-labelledby','project-title')
 dialog.innerHTML=`<div class="project-layout">
 <img class="preview-world" alt="">
 <section class="project-info">
 <button class="dismiss" aria-label="${t('Close','Fermer')}">×</button>
 <div class="project-id"><img alt=""><small></small></div>
 <h2 id="project-title"></h2>
 <strong></strong><p></p><div class="project-tools"></div>
 <a class="project-launch">${t('Explore project','Explorer le projet')}　↗</a>
 </section></div>`
 document.body.append(dialog)
 const get=s=>dialog.querySelector(s)
 get('button').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 map.querySelectorAll('.orbit-link').forEach((a,i)=>{
  a.setAttribute('aria-haspopup','dialog')
  a.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   const m=missions[i],named=!!window.previewNames
   dialog.style.setProperty('--tone',colors[i])
   get('.preview-world').src=a.querySelector('img').src
   const logo=get('.project-id img')
   logo.hidden=!named||i===4
   if(!logo.hidden)logo.src='/__mark-'+i
   get('small').textContent=(i<4?'via ':'')+m.company
   get('h2').textContent=m.name
   const details=projectDetails(i)
   get('strong').textContent=details.role
   get('p').textContent=details.description
   get('.project-tools').textContent=details.stack
   get('a').href=a.hash
   dialog.showModal()
   effect('select')
   dialog.scrollTop=0
  }
 })
 return dialog
}
