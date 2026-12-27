// The battlefield: one shared description used by the simulation (movement) and the scene (drawing).
export const HX=70,HZ=48,WATER=-.3;
export const BASE=[[-54,29],[54,-29]];
export const FRONTS=[{name:'the Stone Bridge',x:0,z:0},{name:'the Old Arches',x:-24,z:-25},{name:'the Standing Stones',x:24,z:25}];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
export const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// the river runs corner to corner with a slow bend
const RIVER=[];for(let i=0;i<=60;i++){const k=i/60*2-1,z=k*(HZ+14);RIVER.push([z*.95+Math.sin(z*.085)*4.5*Math.min(1,Math.abs(z)/12),z])}
const seg=(px,pz,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((px-a[0])*dx+(pz-a[1])*dz)/(dx*dx+dz*dz),0,1);return Math.hypot(px-a[0]-dx*t,pz-a[1]-dz*t)};
const line=(x,z,L)=>{let d=1e9;for(let i=1;i<L.length;i++)d=Math.min(d,seg(x,z,L[i-1],L[i]));return d};
export const river=(x,z)=>line(x,z,RIVER);
const f1=FRONTS[1],f2=FRONTS[2];
export const ROADS=[[BASE[0],[-34,20],[-14,8],[0,0],[14,-8],[34,-20],BASE[1]],[BASE[0],[-50,4],[-40,-16],[f1.x,f1.z],[-4,-32],[24,-34],BASE[1]],[BASE[0],[-24,34],[4,32],[f2.x,f2.z],[40,16],[50,-4],BASE[1]]];
export const road=(x,z)=>Math.min(line(x,z,ROADS[0]),line(x,z,ROADS[1]),line(x,z,ROADS[2]));
export const noise=(()=>{const r=mulberry(77),g=Array.from({length:4096},r);return(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,h=(a,b)=>g[((a&63)<<6)|(b&63)],s=u*u*(3-2*u),t=v*v*(3-2*v);return(h(i,j)*(1-s)+h(i+1,j)*s)*(1-t)+(h(i,j+1)*(1-s)+h(i+1,j+1)*s)*t}})();
const D=Math.hypot(54,29),BX=54/D,BZ=-29/D;export const BRIDGE={dx:BX,dz:BZ,len:8.6,w:2.7};
const bridgeAt=(x,z)=>{const a=x*BX+z*BZ,b=-x*BZ+z*BX;return[a,b]};
export function ground(x,z){const rv=river(x,z),rd=road(x,z);let h=(noise(x*.06+9,z*.06+3)-.5)*4.2+(noise(x*.17,z*.17)-.5)*.9;h*=smooth(0,9,rd)*.75+.25;h=Math.max(h,-.12);
  h=h*smooth(3.5,11,rv)-(1-smooth(2.4,6.2,rv))*.62;
  const e=Math.max(Math.abs(x)-HX+7,(Math.abs(z)-HZ+7)*1.05,0),open=smooth(2,9,rv);h+=e>0?(e*e*.09+noise(x*.13,z*.13)*e*.8)*open:0;return h}
// coarse height grid: the simulation asks for heights thousands of times a frame
const GS=.5,GW=Math.ceil((HX+30)*2/GS)+1,GH=Math.ceil((HZ+30)*2/GS)+1,HG=new Float32Array(GW*GH),RG=new Float32Array(GW*GH);
for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=i*GS-HX-30,z=j*GS-HZ-30;HG[j*GW+i]=ground(x,z);RG[j*GW+i]=river(x,z)}
const samp=(A,x,z)=>{const u=clamp((x+HX+30)/GS,0,GW-1.01),v=clamp((z+HZ+30)/GS,0,GH-1.01),i=u|0,j=v|0,s=u-i,t=v-j,k=j*GW+i;return(A[k]*(1-s)+A[k+1]*s)*(1-t)+(A[k+GW]*(1-s)+A[k+GW+1]*s)*t};
export const land=(x,z)=>samp(HG,x,z),riverAt=(x,z)=>samp(RG,x,z);
export const deck=a=>.62+.5*(1-(a/BRIDGE.len)**2);
export function height(x,z){const g=land(x,z),[a,b]=bridgeAt(x,z);if(Math.abs(b)<BRIDGE.w&&Math.abs(a)<BRIDGE.len)return Math.max(g,deck(a));return g}
export const wet=(x,z)=>land(x,z)<WATER-.05&&height(x,z)<WATER;
// things that block the way: forests, rocks, ruins
const R=mulberry(4242),clear=(x,z,p)=>road(x,z)>p&&river(x,z)>p+2.5&&BASE.every(b=>Math.hypot(x-b[0],z-b[1])>13)&&FRONTS.every(f=>Math.hypot(x-f.x,z-f.z)>12.5);
export const FOREST=[],ROCKS=[],PILLARS=[];
for(let i=0;i<900&&FOREST.length<34;i++){const r=2.6+R()*3.6,x=(R()*2-1)*(HX-9),z=(R()*2-1)*(HZ-8);if(clear(x,z,r+2.4)&&FOREST.every(f=>Math.hypot(f.x-x,f.z-z)>f.r+r+(R()<.5?-1.2:4)))FOREST.push({x,z,r})}
for(let i=0;i<500&&ROCKS.length<26;i++){const r=.6+R()*1.1,x=(R()*2-1)*(HX-8),z=(R()*2-1)*(HZ-7);if(clear(x,z,r+1.6)&&FOREST.every(f=>Math.hypot(f.x-x,f.z-z)>f.r+r+1.4)&&ROCKS.every(f=>Math.hypot(f.x-x,f.z-z)>5))ROCKS.push({x,z,r,s:R()*9})}
for(let i=0;i<8;i++){const a=i/8*6.283+.2,x=f2.x+9*Math.cos(a),z=f2.z+9*Math.sin(a);PILLARS.push({x,z,r:.75,kind:'stone',a,h:2.6+R()*1.6})}
for(const [x,z,a,k] of [[-33,-29,.5,1],[-28,-34,.9,1],[-18,-33.5,-.3,.6],[-14.5,-20,1.8,1],[-32,-18.5,2.2,.7]])for(const s of[-1.7,1.7])PILLARS.push({x:x+Math.cos(a)*s,z:z-Math.sin(a)*s,r:.7,kind:'arch',a,h:4.2,k,first:s<0,ax:x,az:z});
export const BLOCK=[...FOREST.map(f=>({x:f.x,z:f.z,r:f.r})),...ROCKS,...PILLARS];
for(const s of[-1,1])for(let a=-BRIDGE.len+.4;a<=BRIDGE.len-.3;a+=.8)BLOCK.push({x:a*BX-s*(BRIDGE.w+.05)*BZ,z:a*BZ+s*(BRIDGE.w+.05)*BX,r:.42});
