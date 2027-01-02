// Crowd drawing: each fighter type is one mesh drawn many times; its poses live in a texture so hundreds can move at once.
import * as T from 'three';
const bytes=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
const HEAD=`
attribute vec4 aN;attribute vec4 aCol;attribute vec4 aSI;attribute vec4 aSW;
attribute vec4 iPos;attribute vec4 iAnim;attribute vec4 iFx;
uniform sampler2D uBones;
mat4 bAt(int b,int f){vec4 a=texelFetch(uBones,ivec2(b*3,f),0),c=texelFetch(uBones,ivec2(b*3+1,f),0),d=texelFetch(uBones,ivec2(b*3+2,f),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 bMix(float b,float fa,float fb,float k){mat4 m=bAt(int(b),int(fa));if(k<.99){mat4 n=bAt(int(b),int(fb));m=m*k+n*(1.-k);}return m;}
mat4 uSkin(){float k=iAnim.z;mat4 m=bMix(aSI.x,iAnim.x,iAnim.y,k)*aSW.x;if(aSW.y>.01)m+=bMix(aSI.y,iAnim.x,iAnim.y,k)*aSW.y;
#ifdef FULL
if(aSW.z>.01)m+=bMix(aSI.z,iAnim.x,iAnim.y,k)*aSW.z;
#endif
return m/m[3][3];}
mat3 yaw(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
`;
const POS=`mat4 sk=uSkin();mat3 yw=yaw(iPos.w);vec3 pp=position.xyz*${(32767/6000).toFixed(6)};vec3 transformed=yw*((sk*vec4(pp,1.)).xyz*iAnim.w*vec3(1.+iFx.w,1.,1.+iFx.w))+iPos.xyz;`;
const NONE=new T.DataTexture(new Uint8Array(4),1,1);NONE.needsUpdate=true;
// front: the 2D drawing of this figure (figure.js front()), wrapped onto the parts marked 3 (head) and 5 (body)
// see: for somebody so big that he hides the fight (figure.thin). Below 1 he is drawn as a fine screen that shows what is behind him.
export const HOLES='if(uSee<.99){vec2 q=mod(floor(gl_FragCoord.xy),4.);float d=mod(q.x*2.+q.y*3.+mod(q.x+q.y,2.)*8.+floor(q.y*.5)*5.,16.)/16.;if(d>=uSee)discard;}';
const thin=(s,see)=>{s.uniforms.uSee=see;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uSee;').replace('void main() {','void main() {'+HOLES)};
export function crowdMaterials(bones,full,front,see){let pic=NONE;if(front){pic=new T.CanvasTexture(front);pic.colorSpace=T.SRGBColorSpace;pic.anisotropy=4}
 const u={uBones:{value:bones},uFront:{value:pic}},def=full?{FULL:1}:{};
 const m=new T.MeshStandardMaterial({roughness:.82,metalness:0});m.defines={...m.defines,...def};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+HEAD+'varying vec3 vC;varying vec4 vFx;varying float vM;varying vec3 vWN;varying vec3 vBP;varying float vBN;')
   .replace('#include <beginnormal_vertex>','mat4 sk0=uSkin();vec3 objectNormal=yaw(iPos.w)*(mat3(sk0)*aN.xyz);vWN=objectNormal;')
   .replace('#include <begin_vertex>',POS.replace('mat4 sk=uSkin();','mat4 sk=sk0;')+'vC=pow(aCol.rgb,vec3(2.2));vBP=pp;vBN=aN.z;vM=floor(aCol.a*255.+.5);vFx=iFx;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uFront;varying vec3 vC;varying vec4 vFx;varying float vM;varying vec3 vWN;varying vec3 vBP;varying float vBN;')
   .replace('#include <color_fragment>',`vec3 base=vC;if(vM>2.5){vec2 q=vec2(vBP.x,51.*.024-vBP.y)/.024;q=vM<4.?vec2(96.+q.x,54.+q.y):vec2(32.+q.x,4.+q.y);vec4 f=texture2D(uFront,vec2(q.x/128.,1.-q.y/64.));base=mix(base,f.rgb,f.a*smoothstep(.12,.42,vBN));}float cold=step(.5,vFx.y)*step(vFx.y,1.5),ven=step(1.5,vFx.y);base=mix(base,base*vec3(.45,.75,1.25)+vec3(.03,.1,.2),cold);base=mix(base,base*vec3(.7,1.2,.45),ven);diffuseColor.rgb=base;`)
   .replace('#include <roughnessmap_fragment>','float metalA=step(.5,vM)*step(vM,1.5),emi=step(1.5,vM)*step(vM,2.5);float roughnessFactor=mix(.85,.38,metalA);')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=metalA*.55;')
   .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=vC*emi*1.35+vec3(1.,.93,.8)*vFx.x*.85;
    float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);totalEmissiveRadiance+=(vec3(.55,.62,.75)*.16+vec3(1.,.72,.25)*vFx.z*.9)*rim*(.35+.65*clamp(vWN.y+.4,0.,1.));`);if(see)thin(s,see)};
 const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});d.defines={...d.defines,...def};
 d.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+HEAD).replace('#include <begin_vertex>',POS)};
 // the ink line round every figure: the same crowd drawn once more, slightly fatter and inside out
 const o=new T.MeshBasicMaterial({color:'#0c0c12',side:T.BackSide});o.defines={...def};
 o.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+HEAD).replace('#include <begin_vertex>',POS+'vec3 on=normalize(yw*(mat3(sk)*aN.xyz));transformed+=on*clamp(distance(cameraPosition,transformed)*.00075,.008,.03);');if(see)thin(s,see)};
 if(see)m.customProgramCacheKey=o.customProgramCacheKey=()=>'thin';
 return[m,d,o,pic]}
export function boneTexture(a){const d=bytes(a.data),t=new T.DataTexture(new Uint16Array(d.buffer),a.bones*3,a.frames,T.RGBAFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t}
export class Crowd{
 constructor(type,anim,tex,cap,full,ink=true){this.anim=anim;const g=this.geo=new T.InstancedBufferGeometry(),vb=typeof type.vb==="string"?bytes(type.vb).buffer:type.vb,i16=new T.InterleavedBuffer(new Int16Array(vb),12),i8=new T.InterleavedBuffer(new Int8Array(vb),24),u8=new T.InterleavedBuffer(new Uint8Array(vb),24);
  g.setAttribute('position',new T.InterleavedBufferAttribute(i16,3,0,true));g.setAttribute('normal',new T.InterleavedBufferAttribute(i8,3,8,true));g.setAttribute('aN',new T.InterleavedBufferAttribute(i8,4,8,true));g.setAttribute('aCol',new T.InterleavedBufferAttribute(u8,4,12,true));g.setAttribute('aSI',new T.InterleavedBufferAttribute(u8,4,16,false));g.setAttribute('aSW',new T.InterleavedBufferAttribute(u8,4,20,true));
  g.setIndex(new T.BufferAttribute(typeof type.ib==="string"?new Uint16Array(bytes(type.ib).buffer):type.ib,1));
  this.cap=cap;for(const k of['iPos','iAnim','iFx']){const a=this[k]=new T.InstancedBufferAttribute(new Float32Array(cap*4),4);a.setUsage(T.DynamicDrawUsage);g.setAttribute(k,a)}
  const[m,d,o,pic]=crowdMaterials(tex,full,type.front,this.see=type.thin?{value:1}:null);this.mesh=new T.Mesh(g,m);this.mesh.customDepthMaterial=d;this.mesh.frustumCulled=false;this.mesh.castShadow=this.mesh.receiveShadow=true;if(ink){const l=new T.Mesh(g,o);l.frustumCulled=false;this.mesh.add(l)}this.dispose=()=>{for(const x of[g,m,d,o])x.dispose();if(pic!==NONE)pic.dispose()};this.n=0}
 begin(){this.n=0}
 put(x,y,z,yaw,fa,fb,k,s,flash,tint,glow,wide=0){if(this.n>=this.cap)return;const i=this.n++*4,P=this.iPos.array,A=this.iAnim.array,F=this.iFx.array;P[i]=x;P[i+1]=y;P[i+2]=z;P[i+3]=yaw;A[i]=fa;A[i+1]=fb;A[i+2]=k;A[i+3]=s;F[i]=flash;F[i+1]=tint;F[i+2]=glow;F[i+3]=wide}
 end(){this.geo.instanceCount=this.n;this.mesh.visible=this.n>0;for(const k of['iPos','iAnim','iFx'])this[k].needsUpdate=true}}
const LOOP={idle:1,run:1,walk:1,idle2:1,aim:1,cheer:1};
export function frameOf(anim,name,t){const c=anim.clips[name]||anim.clips.idle,k=Math.max(0,t)/c[2]*c[1];return c[0]+Math.floor(LOOP[name]||!anim.clips[name]?k%c[1]:Math.min(k,c[1]-1))}
