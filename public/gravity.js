// Schwarzschild null rays. u = Schwarzschild radius / distance.
// Tabulate u(phi) once per impact parameter rather than integrating per pixel.
function rayTable(){
 const width=1536,height=768,table=new Float32Array(width*height)
 const step=2*Math.PI/(height-1)
 for(let i=1;i<width;i++){
  let u=0,v=(width-1)/(i*22)
  for(let j=1;j<height;j++){
   v+=step*.5*u*(1.5*u-1)
   u+=step*v
   v+=step*.5*u*(1.5*u-1)
   if(u<=0)break
   if(u>=1){for(;j<height;j++)table[j*width+i]=1;break}
   table[j*width+i]=u
  }
 }
 return table
}
const fragment=`#version 300 es
precision highp float;
uniform highp sampler2D rays;
uniform sampler2D turbulence;
uniform vec2 size;
uniform float time, dive;
out vec4 color;
float ray(float b,float angle){
 vec2 s=vec2(b/22.,angle/6.2831853)*vec2(1535.,767.);
 ivec2 i=ivec2(s);
 vec2 f=fract(s);
 return mix(mix(texelFetch(rays,i,0).r,texelFetch(rays,i+ivec2(1,0),0).r,f.x),
 mix(texelFetch(rays,i+ivec2(0,1),0).r,texelFetch(rays,i+ivec2(1),0).r,f.x),f.y);
}
float noise(vec2 p){return texture(turbulence,p/256.).r;}
float disk(float u,float theta,float side){
 if(u<.047||u>.35)return 0.;
 float r=1./u;
 float x=log(r);
 float a=theta+.48*time*pow(4.*u,1.5)+3.*x;
 vec2 p=vec2(sin(a),cos(a));
 float warp=noise(p*3.+x*14.)-.5;
 float radial=x*50.+warp*2.7;
 float clouds=noise(vec2(radial,p.x*5.)+p.y*2.)*.5+
 noise(vec2(radial*2.7,p.y*9.)+p.x*4.)*.32+
 noise(vec2(radial*8.,p.x*17.)+p.y*8.)*.18;
 float filaments=pow(max(0.,clouds),2.)*3.+.24;
 float light=pow(4.6*u,2.4)*smoothstep(2.94,3.8,r)*(1.-smoothstep(11.,21.,r));
 return light*filaments*(1.+side*.35);
}
void main(){
 vec2 p=(gl_FragCoord.xy-.5*size)*22./size.x;
 p=mat2(.991,-.134,.134,.991)*p;
 float b=max(.001,length(p));
 float a=atan(.098+.16*dive,-p.y/b);
 float u=ray(b,a);
 float v=ray(b,a+3.14159265);
 float theta=atan(cos(a),p.x/b*sin(a));
 float brightness=disk(u,theta,-p.x/b)+disk(v,theta+3.14159265,-p.x/b)*.78;
 float ring=abs(b-2.599);
 float glow=.34*exp(-ring*3.)+.32*exp(-ring*12.)+1.6*exp(-ring*100.);
 glow+=exp(-abs(p.y+.53)*1.8-abs(p.x)*.18)*.34;
 glow*=smoothstep(2.2,2.6,b);
 float hot=brightness*1.35+glow;
 vec3 light=1.-exp(-hot*vec3(1.95,.89,.38));
 light+=vec3(.12,.25,.5)*smoothstep(1.,4.,hot);
 float edge=(1.-smoothstep(8.,11.,b))*(1.-smoothstep(.76,1.,abs(gl_FragCoord.y/size.y*2.-1.)));
 // Artistic aberration and a second image of the sky around the photon ring.
 float bend=dive*1.6/max(.13,ring);
 vec2 sky=vec2(atan(p.y,p.x)*12.,b*6.+bend);
 vec2 star=fract(sky)-.5;
 float spark=step(.93,noise(floor(sky)))*exp(-dot(star,star)*70.);
 float arc=spark*dive*smoothstep(2.59,2.77,b);
 light=light*(1.+dive*.36)+vec3(.92,.97,1.)*arc;
 hot+=arc;
 float coverage=max(1.-smoothstep(2.54,2.65,b),min(1.,hot*4.))*edge;
 color=vec4(light*edge,coverage);
}`
export function createDisk(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false,preserveDrawingBuffer:false})
 if(!gl)return null
 const debug=gl.getExtension('WEBGL_debug_renderer_info')
 const software=debug&&/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
 if(software)canvas.classList.add('software')
 const program=gl.createProgram()
 function attach(type,src){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,src)
  gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 attach(gl.VERTEX_SHADER,`#version 300 es
 void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`)
 attach(gl.FRAGMENT_SHADER,fragment)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 function texture(unit,name,w,h,data,filter){
  gl.activeTexture(gl.TEXTURE0+unit)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filter)
  gl.texImage2D(gl.TEXTURE_2D,0,unit?gl.R8:gl.R32F,w,h,0,gl.RED,unit?gl.UNSIGNED_BYTE:gl.FLOAT,data)
  gl.uniform1i(gl.getUniformLocation(program,name),unit)
 }
 texture(0,'rays',1536,768,rayTable(),gl.NEAREST)
 texture(1,'turbulence',256,256,crypto.getRandomValues(new Uint8Array(65536)),gl.LINEAR)
 const size=gl.getUniformLocation(program,'size'),time=gl.getUniformLocation(program,'time')
 const dive=gl.getUniformLocation(program,'dive')
 return (seconds,depth=0)=>{
  gl.uniform1f(dive,depth)
  gl.viewport(0,0,canvas.width,canvas.height)
  gl.uniform2f(size,canvas.width,canvas.height)
  gl.uniform1f(time,seconds)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
