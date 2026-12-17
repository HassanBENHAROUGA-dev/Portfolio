// Extract the foreground of each locally supplied mark, without its square background.
export function relief(img,i){
 const mask=document.createElement('canvas')
 const size=256
 mask.width=mask.height=size
 const ctx=mask.getContext('2d')
 const source=i===1?img.height:img.width
 ctx.drawImage(img,0,0,source,img.height,6,6,244,244)
 const pixels=ctx.getImageData(0,0,size,size),data=pixels.data
 for(let j=0;j<data.length;j+=4){
  const g=data[j+1],r=data[j],a=data[j+3]
  const x=(j/4)%size-128,y=Math.floor(j/4/size)-128
  let value=i===3?(g-126)/65:(184-g)/118
  if(i===1)value=Math.hypot(x,y)<116?Math.max(1-a/255,r/255):0
  else value*=a/255
  if(i===3&&Math.abs(x)>116)value=0
  data[j]=data[j+1]=data[j+2]=255
  data[j+3]=255*value
 }
 ctx.putImageData(pixels,0,0)
 const metal=document.createElement('canvas')
 metal.width=metal.height=size
 const face=metal.getContext('2d')
 face.shadowColor='#000'
 face.shadowBlur=6
 face.shadowOffsetY=6
 face.drawImage(mask,0,0)
 face.globalCompositeOperation='source-atop'
 const gradient=face.createLinearGradient(0,0,70,230)
 gradient.addColorStop(0,'#fff')
 gradient.addColorStop(.55,'#dcf6ff')
 gradient.addColorStop(1,'#7896af')
 face.fillStyle=gradient
 face.fillRect(0,0,size,size)
 document.querySelector('[data-crest="'+i+'"]')?.setAttribute('href',metal.toDataURL())
 return mask
}
