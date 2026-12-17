const http=require('node:http')
const fs=require('node:fs')
let revision=Date.now(),timer
fs.watch('public',{recursive:true},()=>{
  clearTimeout(timer)
  timer=setTimeout(()=>{revision=Date.now()},350)
})
function watchPreview(version){
  setInterval(async()=>{
    if(document.hidden)return
    try{
      const r=await fetch('/__revision',{cache:'no-store'})
      if(r.ok && Number(await r.text())!==version)location.reload()
    }catch{}
  },1500)
}
const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',pdf:'application/pdf',webp:'image/webp',woff2:'font/woff2'}
http.createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store')
  if(req.url==='/__revision')return res.end(String(revision))
  const path=new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html')
  const mark=path.match(/^\/__mark-([0-4])$/)
  if(mark){
    const file=['pluxee','rte-france','hsbc','association-foyer-afj','mdb-monogram'][mark[1]]
    res.setHeader('Content-Type',file==='rte-france'?'image/png':'image/jpeg')
    return fs.createReadStream(file+'.png').on('error',()=>res.writeHead(404).end()).pipe(res)
  }
  if(!/^\/(fr\/)?[\w-]+\.\w+$/.test(path)||!fs.existsSync('public'+path)){
    res.writeHead(404).end()
    return
  }
  res.setHeader('Content-Type',types[path.split('.').pop()]||'text/plain')
  if(path.endsWith('.html')){
    const names=['Pluxee','RTE','HSBC · BELLE','AFJ']
    const html=fs.readFileSync('public'+path,'utf8')
    res.end(html.replace('</head>','<script>window.previewNames='+JSON.stringify(names)+';('+watchPreview+')('+revision+')</script></head>'))
    return
  }
  fs.createReadStream('public'+path).pipe(res)
}).listen(4174,'127.0.0.1')
