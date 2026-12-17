// A single WebGL context is shared across the five stopovers.
// Rays intersect a unit sphere and, for the gas giant, a tilted annular plane.
const shader=`#version 300 es
precision highp float;
uniform sampler2D surface;
uniform sampler2D emblem;
uniform bool branded;
uniform float angle;
uniform float distanceZ;
uniform int world;
uniform vec3 air;
in vec2 uv;
out vec4 outPixel;
void main(){
 vec3 eye=vec3(0.,0.,distanceZ);
 vec3 ray=normalize(vec3(uv,-2.1));
 float projection=-dot(eye,ray);
 float closest=length(cross(eye,ray));
 float delta=1.-closest*closest;
 float t=delta>0.?projection-sqrt(delta):1e5;
 vec3 sun=normalize(vec3(-.92,.52,.17));
 float glow=exp(-abs(closest-1.)*23.)*.49+exp(-abs(closest-1.)*5.)*.12;
 vec3 tint=air*glow*(.54+.43*dot(normalize(vec3(uv,.001)),sun));
 float alpha=glow;
 vec3 plane=normalize(vec3(-.30,1.,.28));
 if(delta>0.){
  vec3 n=normalize(eye+t*ray);
  vec3 axis=world==2?plane:normalize(vec3(.23,1.,-.12));
  vec3 east=normalize(cross(axis,vec3(0.,0.,1.)));
  vec2 coord=vec2(atan(dot(n,east),dot(n,cross(east,axis)))/6.2831853+angle,
    asin(clamp(dot(n,axis),-1.,1.))/3.14159265+.5);
  vec3 albedo=texture(surface,coord).rgb;
  float luma=dot(albedo,vec3(.3,.55,.15));
  float lava=smoothstep(.57,.98,albedo.r);
  float aurora=smoothstep(.72,.99,albedo.g);
  if(world==0)albedo=mix(vec3(.006,.105,.055),vec3(.08,.98,.42),smoothstep(.15,.83,luma));
  if(world==1)albedo=mix(vec3(.01,.09,.3),vec3(.02,.59,1.),luma*1.6);
  if(world==2)albedo=mix(vec3(.24,.01,.04),vec3(1.,.04,.12),luma);
  if(world==3)albedo=mix(vec3(.105,.025,.22),vec3(.81,.59,1.),luma);
  if(world==4)albedo=mix(vec3(.06,.05,.35),vec3(.99,.1,.07),smoothstep(.4,.8,luma));
  float day=dot(n,sun);
  float limb=pow(1.-clamp(-dot(ray,n),0.,1.),3.);
  vec3 light=albedo*(.035+1.12*pow(max(day,0.),.72));
  light+=air*(.56*limb+.07)*smoothstep(-.34,.4,day);
  if(world==1)light+=vec3(.19,.76,1.)*lava;
  if(world==3)light+=vec3(.69,.42,1.)*aurora;
  if(world==2){
    float h=-dot(n,plane)/dot(sun,plane);
    float r=length(n+h*sun);
    if(h>0.&&r>1.25&&r<2.)light*=.58;
  }
  if(branded){
   // The relief rotates at the same angular speed as the terrain.
   float a=(angle-.36)*6.2831853;

   vec3 p=n*cos(a)+cross(axis,n)*sin(a)+axis*dot(axis,n)*(1.-cos(a));
   float width=world==0?1.54:world==1?.99:world==2?1.5:1.04;
   vec2 st=vec2(atan(p.x,p.z),-asin(clamp(p.y,-1.,1.)))/width+.5;
   if(all(greaterThan(st,vec2(0.)))&&all(lessThan(st,vec2(1.)))){
    vec2 d=vec2(.012,0.);
    float h=texture(emblem,st).a;
    float l=texture(emblem,st-d).a,r=texture(emblem,st+d).a;
    float u=texture(emblem,st-d.yx).a,v=texture(emblem,st+d.yx).a;
    vec3 right=normalize(cross(vec3(0.,1.,0.),n));
    vec3 up=cross(n,right);
    vec3 normal=normalize(n+1.6*((l-r)*right+(v-u)*up));
    float diffuse=max(0.,dot(normal,sun));
    float rim=length(vec2(l-r,u-v));
    float spec=pow(max(0.,dot(normal,normalize(sun-ray))),14.);
    vec3 alloy=mix(air,vec3(1.),.64)*(.41+.64*diffuse+.17*luma)+spec*.5;
    light*=1.-.84*max(l,u)*(1.-h);
    light=mix(light,alloy,h)+air*rim*.22;
   }
  }
  tint=light;alpha=1.;
 }
 if(world==2){
  float hit=-dot(eye,plane)/dot(ray,plane);
  vec3 q=eye+ray*hit;
  float r=length(q);
  if(hit>0.&&hit<t&&r>1.24&&r<2.04){
   float band=.42+.15*sin(r*115.)+.14*sin(r*79.)+.16*sin(r*349.);
   band*=smoothstep(1.24,1.31,r)*(1.-smoothstep(1.91,2.04,r));
   if(r>1.60&&r<1.65)band*=.1;
   float shadow=dot(q,sun)<0.&&length(cross(q,sun))<1.?.2:1.;
   tint=mix(tint,mix(vec3(.97,.08,.14),vec3(1.,.86,.83),smoothstep(1.5,2.,r))*shadow,band);
   alpha+=band*(1.-alpha);
  }
 }
 outPixel=vec4(tint,alpha)*(1.-smoothstep(.905,1.,max(abs(uv.x),abs(uv.y))));
}`
export function createPlanet(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false})
 if(!gl)return null
 const program=gl.createProgram()
 function attach(type,source){
  const part=gl.createShader(type)
  gl.shaderSource(part,source)
  gl.compileShader(part)
  if(!gl.getShaderParameter(part,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(part))
  gl.attachShader(program,part)
 }
 attach(gl.VERTEX_SHADER,`#version 300 es
 out vec2 uv;
 void main(){
  uv=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(uv,0.,1.);
 }`)
 attach(gl.FRAGMENT_SHADER,shader)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const location=name=>gl.getUniformLocation(program,name)
 const world=location('world'),angle=location('angle'),z=location('distanceZ'),air=location('air')
 const textures=[]
 const atmosphere=[[.06,1.,.4],[.05,.58,1.],[1.,.09,.12],[.72,.45,1.],[.38,.36,1.]]
 const marks=[]
 gl.uniform1i(location('emblem'),1)
 const branded=location('branded')
 return (index,img,rotation,distance,logo)=>{
  gl.activeTexture(gl.TEXTURE0)
  if(!textures[index]){
   textures[index]=gl.createTexture()
   gl.bindTexture(gl.TEXTURE_2D,textures[index])
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.generateMipmap(gl.TEXTURE_2D)
  }
  gl.viewport(0,0,canvas.width,canvas.height)
  gl.bindTexture(gl.TEXTURE_2D,textures[index])
  gl.activeTexture(gl.TEXTURE1)
  if(logo?.width&&!marks[index]){
   marks[index]=gl.createTexture()
   gl.bindTexture(gl.TEXTURE_2D,marks[index])
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,logo)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.generateMipmap(gl.TEXTURE_2D)
  }
  gl.bindTexture(gl.TEXTURE_2D,marks[index]||textures[index])
  gl.uniform1i(branded,marks[index]?1:0)
  gl.uniform1i(world,index)
  gl.uniform1f(angle,rotation)
  gl.uniform1f(z,distance)
  gl.uniform3fv(air,atmosphere[index])
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
