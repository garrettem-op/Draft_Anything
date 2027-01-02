// Dresses one figure from the game's own plain description of a character (battle-viewer/avatars.js `spec`): colours, headgear, cape, prop, build.
// Bodies are recoloured pieces of the CC0 KayKit adventurers (data/parts.json); everything else is built from simple shapes.
import * as T from 'three';
const rgb=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]};
const dark=(h,k)=>'#'+rgb(h).map(x=>Math.min(255,x*k|0).toString(16).padStart(2,0)).join('');
const lift=h=>{const c=rgb(h),s=c[0]+c[1]+c[2];return s<150?'#34384a':h}; // near-black is lifted the way the 2D figures do it
export const TOY='#f6cf57';
const GLOW={fire:'#ff8a2a',ice:'#9fe8ff',electric:'#ffe95a',psychic:'#ff8fd8',cosmic:'#ffe9a0',water:'#6fb8ff',dark:'#9a6bff',light:'#fff8d8',energy:'#7fd4ff'};
const bytes=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
let PARTS=null,BONE=null,LO=false;
export function loadParts(j){PARTS={};for(const p of j.parts)PARTS[p.m+'|'+p.n]=p;BONE={};for(const k in j.bones)BONE[k]={i:j.bones[k][0],m:new T.Matrix4().fromArray(j.bones[k].slice(1))}}
const mesh=p=>{const l=LO?p.lo:p.hi;if(!l.d){l.d=new DataView(bytes(l.vb).buffer);l.x=new Uint16Array(bytes(l.ib).buffer)}return l};
const Z=()=>({pos:[],nor:[],col:[],si:[],sw:[],idx:[]});
// copy a piece of a base body; paint(ctx) gives [colour,mat], or null to leave the triangle out
function part(P,model,test,paint){for(const k in PARTS){const p=PARTS[k];if(p.m!==model||!test(p.n))continue;const l=mesh(p),d=l.d,base=P.pos.length/3,drop=new Uint8Array(l.v),bow=p.n==='1H_Sword_Offhand';
  for(let i=0;i<l.v;i++){const o=i*20,x=d.getInt16(o,true)/6000,y=d.getInt16(o+2,true)/6000,z=d.getInt16(o+4,true)/6000,c=d.getUint8(o+9),k=d.getUint8(o+10)/255*.72+.6;P.pos.push(x,y,z);P.nor.push(d.getInt8(o+6)/127,d.getInt8(o+7)/127,d.getInt8(o+8)/127);
   const r=paint({name:p.n,c,x,y,z,ax:Math.abs(x)});if(!r){drop[i]=1;P.col.push(0,0,0,0)}else{const q=rgb(lift(r[0]));P.col.push(Math.min(255,q[0]*k),Math.min(255,q[1]*k),Math.min(255,q[2]*k),r[1]||0)}
   for(let c=0;c<4;c++){P.si.push(d.getUint8(o+12+c));P.sw.push(d.getUint8(o+16+c))}}
  const x=l.x;for(let i=0;i<x.length;i+=3)if(!(drop[x[i]]&&drop[x[i+1]]&&drop[x[i+2]]))P.idx.push(base+x[i],base+x[i+1],base+x[i+2])}}
const V3=new T.Vector3(),QT=new T.Quaternion(),EU=new T.Euler(),SC=new T.Vector3(),PO=new T.Vector3();
function add(P,bone,geo,p,r,s,color,mat=0){const M=new T.Matrix4().compose(PO.set(...p),QT.setFromEuler(EU.set(...(r||[0,0,0]))),SC.set(...(s||[1,1,1]))),b=BONE[bone].i,m=BONE[bone].m.clone().multiply(M),base=P.pos.length/3,a=geo.attributes,v=V3,N=new T.Matrix3().getNormalMatrix(m),flip=m.determinant()<0,fixed=typeof color==='function'?null:rgb(lift(color));
 for(let i=0;i<a.position.count;i++){v.fromBufferAttribute(a.position,i);const c=fixed||rgb(lift(color(v)));v.applyMatrix4(m);P.pos.push(v.x,v.y,v.z);v.fromBufferAttribute(a.normal,i).applyMatrix3(N).normalize();P.nor.push(v.x,v.y,v.z);P.col.push(c[0],c[1],c[2],mat);P.si.push(b,0,0,0);P.sw.push(255,0,0,0)}
 const n=geo.index?geo.index.count:a.position.count,g=i=>geo.index?geo.index.getX(i):i;for(let i=0;i<n;i+=3)P.idx.push(base+g(i),base+g(i+(flip?2:1)),base+g(i+(flip?1:2)))}
// a shape placed in the standing pose; w(v) says which bones it follows
function wrap(P,geo,p,r,s,color,mat,w){const M=new T.Matrix4().compose(PO.set(...p),QT.setFromEuler(EU.set(...(r||[0,0,0]))),SC.set(...(s||[1,1,1]))),N=new T.Matrix3().getNormalMatrix(M),base=P.pos.length/3,a=geo.attributes,v=V3,c=rgb(lift(color));
 for(let i=0;i<a.position.count;i++){v.fromBufferAttribute(a.position,i).applyMatrix4(M);P.pos.push(v.x,v.y,v.z);const W=w(v);P.col.push(c[0],c[1],c[2],mat);for(let k=0;k<4;k++){P.si.push(W[k]?BONE[W[k][0]].i:0);P.sw.push(W[k]?Math.round(W[k][1]*255):0)}v.fromBufferAttribute(a.normal,i).applyMatrix3(N).normalize();P.nor.push(v.x,v.y,v.z)}
 const x=geo.index.array;for(let i=0;i<x.length;i++)P.idx.push(base+x[i])}
const mix=(a,b,k)=>k<=0?[[a,1]]:k>=1?[[b,1]]:[[a,1-k],[b,k]];
function finish(P){const V=P.pos.length/3,b=new ArrayBuffer(V*24),d=new DataView(b);let top=0;for(let i=0;i<V;i++){const o=i*24;top=Math.max(top,P.pos[i*3+1]);for(let c=0;c<3;c++){d.setInt16(o+c*2,Math.max(-32767,Math.min(32767,Math.round(P.pos[i*3+c]*6000))),true);d.setInt8(o+8+c,Math.round(P.nor[i*3+c]*127));d.setUint8(o+12+c,P.col[i*4+c])}d.setUint8(o+15,P.col[i*4+3]);for(let c=0;c<4;c++){d.setUint8(o+16+c,P.si[i*4+c]);d.setUint8(o+20+c,P.sw[i*4+c])}}
 return{v:V,t:P.idx.length/3,top,vb:b,ib:V>65535?new Uint32Array(P.idx):new Uint16Array(P.idx)}}
// simple shapes are made once and shared; armies get coarser ones
const made={},shape=(k,f)=>made[k]??=f(),D=n=>LO?Math.max(4,Math.round(n*.75)):n;
const SPH=(a=14,b=10,...r)=>{a=D(a);b=D(b);return shape('s'+[a,b,...r],()=>new T.SphereGeometry(1,a,b,...r))},CYL=(a,b,h,n=8)=>shape('c'+[a,b,h,D(n)],()=>new T.CylinderGeometry(a,b,h,D(n))),CONE=(r,h,n=6)=>shape('k'+[r,h,n],()=>new T.ConeGeometry(r,h,n)),BOX=(x,y,z)=>shape('b'+[x,y,z],()=>new T.BoxGeometry(x,y,z)),TOR=(r,t,a=5,b=20,arc)=>shape('t'+[r,t,a,D(b),arc],()=>new T.TorusGeometry(r,t,a,D(b),arc)),CAP=(r,l)=>shape('p'+[r,l,LO],()=>new T.CapsuleGeometry(r,l,LO?2:3,LO?6:8));
// a rounded box
const BLOB=(e=.45)=>shape('q'+e+LO,()=>{const g=new T.SphereGeometry(1,D(22),D(16)),p=g.attributes.position,f=x=>Math.sign(x)*Math.abs(x)**e;for(let i=0;i<p.count;i++){const x=f(p.getX(i)),y=f(p.getY(i)),z=f(p.getZ(i));p.setXYZ(i,x,y,z)}g.computeVertexNormals();return g});
// flat outlines given a little thickness, seen from both sides
const FLAT=(k,pts,h=.05)=>shape('f'+k,()=>{const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.translate(0,0,-h/2);return g});
const star=(n,a,b)=>Array.from({length:n*2},(_,i)=>{const r=i%2?b:a,q=Math.PI/2+i*Math.PI/n;return[Math.cos(q)*r,Math.sin(q)*r]});
// plates that rise from a giant's helmet, in the 2D drawing's own units: the same list as TOPS in avatars.js
const TOPS = {
    tower: [[0, [[-25, -30], [-21, -62], [21, -62], [25, -30]]], [0, [[-22.5, -51], [-21.8, -56.5], [21.8, -56.5], [22.5, -51]], 1]],
    fin: [[0, [[-5, -38], [-3.5, -65], [3.5, -65], [5, -38]], 1]],
    wings: [[1, [[22, -32], [41, -58], [35, -17], [25, -9]]]],
    horns: [[1, [[8, -42], [12, -64], [18, -64], [21, -36]]]],
    pods: [[1, [[24, -31], [37, -34], [37, -5], [24, -8]], 1]],
    steps: [[0, [[-21, -36], [-21, -51], [-11, -51], [-11, -61], [11, -61], [11, -51], [21, -51], [21, -36]]]],
    spire: [[0, [[-15, -42], [0, -70], [15, -42]]]],
    fan: [[0, [[-29, -26], [-37, -54], [-15, -49], [0, -64], [15, -49], [37, -54], [29, -26]], 1]],
    arch: [[0, [[-30, -10], [-34, -44], [-20, -60], [20, -60], [34, -44], [30, -10]], 1]],
  };
// Bodies that are not people (body=, see drawBody in ../avatars.js). The same side view: x there runs forward here (z), 51 is the ground.
function creatureBody(P,s){const PI=Math.PI,ink='#14141a',sk=s.skin,dk=dark(sk,.74),lt=s.belly||dark(sk,1.28),eyes=s.eyes||'#f2d24a';
 const at=(x,y,w=0)=>[w*U,(51-y)*U,x*U],HIP=()=>[['hips',1]],FRONT=()=>[['hips',.5],['chest',.5]],LEG=q=>v=>v.y>.5?HIP():[['hips',.45],['lowerleg'+q,.55]];
 const put=(geo,p,r,z,col,w=HIP,m=0)=>wrap(P,geo,p,r,z&&z.map(v=>v*U),col,m,w),ball=(x,y,r,col,w,o=0)=>put(SPH(12,9),at(x,y,o),null,Array.isArray(r)?r:[r,r,r],col,w);
 // a rod between two points given as [x, y, side]
 const rod=(a,b,r0,r1,col,w=HIP)=>{const A=new T.Vector3(...at(...a)),B=new T.Vector3(...at(...b)),d=B.clone().sub(A),L=d.length(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())),m=A.add(B).multiplyScalar(.5);wrap(P,shape('rod'+(r1/r0).toFixed(2)+LO,()=>new T.CylinderGeometry(r1/r0,1,1,LO?5:8)),[m.x,m.y,m.z],[e.x,e.y,e.z],[r0*U,L,r0*U],col,0,w)};
 const spike=(x,y,o,r,h,rot,col,w)=>put(CONE(1,1,5),at(x,y,o),rot,[r,h,r],col,w),look=(x,y,o,r,w=FRONT,f=.6)=>{for(const d of[-1,1]){put(SPH(10,7),at(x,y,d*o),null,[r*f,r,r],eyes,w,1);put(SPH(7,5),at(x+r*.5,y,d*(o+r*f*.55)),null,[r*.35,r*.7,r*.45],ink,w);put(BOX(1,1,1),at(x,y-r*1.1,d*(o+.5)),[.35,0,0],[r*1.2,r*.5,r*2.6],ink,w)}};
 const tri=(...q)=>{const g=new T.BufferGeometry(),v=q.map(p=>at(...p)),f=[];for(const p of v)f.push(...p);g.setAttribute('position',new T.Float32BufferAttribute([...f,...f],3));const a=new T.Vector3(...v[1]).sub(new T.Vector3(...v[0])).cross(new T.Vector3(...v[2]).sub(new T.Vector3(...v[0]))).normalize(),m=[];for(const d of[1,-1])for(let i=0;i<4;i++)m.push(a.x*d,a.y*d,a.z*d);g.setAttribute('normal',new T.Float32BufferAttribute(m,3));g.setIndex([0,1,2,0,2,3,4,6,5,4,7,6]);return g};
 const b=s.body;
 if(b==='boulders'){[[-66,44,5],[-55,43,7.5],[-41,40,10],[-23,38,12.5],[-1,37,14],[20,30,14.5],[27,11,14],[19,-7,13.5]].forEach(([x,y,r],i)=>put(shape('rock',()=>{const g=new T.DodecahedronGeometry(1.1,0);g.setIndex([...Array(g.attributes.position.count).keys()]);return g}),at(x,y,i<5?Math.sin(i*1.5)*9:0),[i*.5,i*.8,i*.4],[r,r,r],i%2?sk:dark(sk,1.1),i<6?HIP:FRONT));
  put(BLOB(.6),at(20,-32),[.1,0,0],[19,15,28],sk,FRONT);put(BLOB(.6),at(26,-15),[.12,0,0],[16,5,21],dark(sk,.8),FRONT);for(const[x,h]of[[2,9],[13,15],[25,11]])put(BLOB(.6),at(x,-47-h*.3),[-.3,0,0],[6,h*.8,6],dark(sk,1.15),FRONT);look(40,-33,11,5,FRONT,1)}
 else if(b==='cobra'){for(const[y,w]of[[43,40],[32,31],[22,22]])put(TOR(.72,.28,8,22),at(0,y),[PI/2,0,0],[w,w,26],sk);rod([-30,44,18],[-58,36,26],6,1,sk);rod([0,24,0],[2,-16,0],10,9,sk,FRONT);
  put(BLOB(.8),at(-2,-18),[-.08,0,0],[38,29,5],sk,FRONT);put(BLOB(.8),at(2,-16),[-.08,0,0],[26,20,4.5],dk,FRONT);put(CAP(.5,1),at(6,2),[-.05,0,0],[17,22,10],lt,FRONT);for(const d of[-1,1])put(CONE(1,1,3),at(6.5,-12,d*19),[0,0,d*.6],[5,13,1.4],s.stripe||lt,FRONT);
  put(BLOB(.75),at(13,-31),[.15,0,0],[15,11,17],sk,FRONT);for(const d of[-1,1]){put(SPH(9,7),at(26,-34,d*7.5),null,[4,4,3],eyes,FRONT,1);put(SPH(6,5),at(28.5,-34,d*7.5),null,[1.2,3,1.2],ink,FRONT);spike(27,-19,d*5,1.6,9,[PI,0,0],'#f6f2e4',FRONT)}put(BOX(1,1,1),at(35,-25),[.3,0,0],[1.6,.8,12],'#d8324a',FRONT)}
 else if(b==='spider'){[[-4,-30,-62],[2,-10,-26],[12,34,44],[16,48,74]].forEach(([x,k,f],i)=>{for(const d of[-1,1]){const q=d>0?'l':'r',w=[40,52,52,38][i],L=LEG(i%2?q:q==='l'?'r':'l');rod([x,28,d*10],[k*.8,-6,d*w*.62],3.4,2.8,d>0?sk:sk,HIP);rod([k*.8,-6,d*w*.62],[f*.85,51,d*w],2.8,1,dark(sk,.9),L);ball(k*.8,-6,3,sk,HIP,d*w*.62)}});
  put(SPH(18,12),at(-30,16),[.1,0,0],[25,23,30],sk);for(const[x,y,o]of[[-40,-4,9],[-26,-6,0],[-40,-4,-9],[-16,0,8],[-16,0,-8],[-52,6,0]])put(SPH(8,6),at(x,y+2,o),null,[5,2.6,5],lt);if(s.stinger)spike(-64,20,0,4,18,[-PI/2-.2,0,0],s.stinger);if(s.fur&&!LO)for(let k=0;k<22;k++){const a=k*2.4,h=.25+.7*((k*7%22)/22);spike(-30+Math.cos(a)*29*h,16-24*Math.sqrt(1-h*h*.9),Math.sin(a)*24*h,1,9,[Math.cos(a)*h,0,-Math.sin(a)*h],s.fur)}
  put(SPH(14,10),at(14,20),null,[17,14,20],sk,FRONT);for(const d of[-1,1]){for(const[x,y,o,r]of[[31,14,4,3.6],[28,9,10,3],[22,8,13,2.2],[32,21,8,2.2]])put(SPH(8,6),at(x,y,d*o),null,[r,r,r],s.eyes||'#e8403a',FRONT,1);put(SPH(8,6),at(30,28,d*6),null,[4.5,5,5],dk,FRONT);spike(33,38,d*6,2.6,14,[PI-.25,0,0],'#e9dfca',FRONT)}}
 else if(/^(horse|hound|bear)$/.test(b)){const H=b==='horse',B=b==='bear',fire=s.tailFire,wide=H?13:B?20:12,lw=H?4.6:B?8:5,foot=s.boots||dk;
  for(const d of[-1,1])for(const[x,f]of[[-26,0],[22,1]]){const q=(d>0)===!!f?'l':'r',W=LEG(q);rod([x,24,d*wide*.62],[x-(f?0:3),42,d*wide*.62],lw*1.25,lw,sk,W);put(BLOB(.6),at(x+1.5,47.5,d*wide*.62),null,[lw*1.15,3.6,lw*1.5],foot,W)}
  put(BLOB(.8),at(-3,B?14:H?18:22),null,[wide,B?21:13.5,36],sk);put(BLOB(.8),at(18,B?15:H?17:20),null,[wide*1.06,B?19:15,17],sk,FRONT);if(s.belly)put(BLOB(.8),at(-3,B?30:H?28:31),null,[wide*.75,5,28],lt);
  const flames=(list,w)=>list.forEach(([x,y,r,h,a],i)=>{spike(x,y,i%2?2.5:-2.5,r,h,[a,0,(i%3-1)*.25],i%2?fire:dark(fire,1.18),w);spike(x,y,0,r*.6,h*.8,[a,0,0],'#ffe08a',w)});
  if(fire)flames([[-42,10,8,26,-.9],[-50,4,8,30,-1.3],[-52,14,8,30,-1.8],[-46,-2,7,24,-.5]]);else if(!B)rod([-34,16,0],[-58,-8,0],4.6,1.4,sk);else ball(-38,10,6,sk);
  if(s.wing)for(const d of[-1,1]){const W=()=>[['chest',1]];rod([12,6,d*10],[16,-34,d*34],2.6,2,dk,W);rod([16,-34,d*34],[-16,-44,d*74],2,1,dk,W);for(const[e,f]of[[[-16,-44,74],[-22,-12,54]],[[-22,-12,54],[-30,2,32]],[[-30,2,32],[-24,10,10]]])put(tri([12,6,d*10],[16,-34,d*34],[e[0],e[1],e[2]*d],[f[0],f[1],f[2]*d]),[0,0,0],null,null,s.wing,W)}if(s.seams)for(const x of[-18,-9,0,9])put(TOR(1,.06,5,18),at(x,18),null,[13.4,13.4,30],s.seams);
  if(H){rod([22,14,0],[36,-22,0],11,7.5,sk,FRONT);put(BLOB(.65),at(45,-22),[.62,0,0],[7.5,8,17],sk,FRONT);put(BLOB(.7),at(56,-12),[.62,0,0],[6.2,6,7],dark(sk,1.06),FRONT);look(44,-27,7,3.2);for(const d of[-1,1]){spike(33,-38,d*5,2.8,13,[-.1,0,-d*.15],sk,FRONT);ball(61,-12,1.2,ink,FRONT,d*3.4)}
   if(fire)flames([[32,-36,6,24,-.2],[25,-28,7,28,-.6],[18,-16,7,28,-.9],[12,-4,7,24,-1.1]],FRONT);else for(let k=0;k<5;k++)put(BLOB(.7),at(30-k*5,-32+k*9),null,[3,7,6],s.hair,FRONT)}
  else{const x=35,y=B?0:-4,r=B?20:15;rod([14,14,0],[33,y+2,0],B?17:11,B?15:10.5,sk,FRONT);put(BLOB(.85),at(x,y),null,[r,r*.9,r*.95],sk,FRONT);put(BLOB(.7),at(x+r+3,y+6),[.08,0,0],[B?8.5:6.5,B?6.5:5.4,B?11:13],s.belly||dark(sk,1.15),FRONT);ball(x+r+(B?13:15),y+2,[3.4,2.6,2.6],ink,FRONT);put(BLOB(.7),at(x+r+1,y+12),[.16,0,0],[B?7:5.2,2,B?9:11],dk,FRONT);for(const d of[-1,1]){spike(x+r+(B?9:11),y+11.5,d*3.6,1.1,5,[PI,0,0],'#f6f2e4',FRONT);if(B){ball(x-4,y-16,[6,6,3.4],sk,FRONT,d*12);ball(x-1.5,y-16,[3.4,3.4,2.4],dk,FRONT,d*12)}else if(s.ears==='floppy')put(CAP(.5,1),at(x-3,y+1,d*14),[0,0,d*.15],[6,11,12],dk,FRONT);else spike(x-4,y-20,d*8.5,4.5,22,[-.1,0,-d*.12],sk,FRONT)}look(x+r*.66,y-5,r*.48,3.4,FRONT,.8);
   if(s.mane)for(let k=0;k<9;k++){const a=(k/8-.5)*4.4;spike(x-12+Math.abs(a)*1.2,y+5-Math.cos(a)*13,Math.sin(a)*13,5,17,[-1.9,0,-a*.35],s.mane,FRONT)}}}
 else if(b==='car'){const W='#23262c';put(BLOB(.45),at(3,33),null,[25,11,62],sk);put(BLOB(.6),at(44,31),[.1,0,0],[24,8,22],sk);put(BLOB(.55),at(-4,16),null,[19,13,25],sk);put(BLOB(.5),at(-3,14),null,[19.6,7,17],'#bfe2f4');put(BLOB(.5),at(13,16),[-.55,0,0],[15,8.5,7],'#bfe2f4');put(BOX(1,1,1),at(3,33),null,[51,5,112],s.stripe||'#f2f2ee');put(BOX(1,1,1),at(-52,10),[.1,0,0],[50,2.6,13],dk);for(const d of[-1,1]){put(BOX(1,1,1),at(-52,18,d*18),null,[2.4,14,7],dk);put(SPH(10,7),at(62,28,d*15),null,[6,3.6,4],'#fff6c0',HIP,2);for(const x of[-34,36]){put(CYL(1,1,1,16),at(x,40,d*25),[0,0,PI/2],[11.5,9,11.5],W);put(CYL(1,1,1,12),at(x,40,d*29),[0,0,PI/2],[6,2.4,6],'#c4c9d2',HIP,1)}}put(BOX(1,1,1),at(64,38),null,[26,5,3],W)}
 else if(b==='droid'){const a=s.accent;put(CYL(1,1,1,20),at(0,19),null,[20,42,20],sk);put(CYL(1,1,1,20),at(0,19),[.24,0,0],[20.4,7,20.9],a);put(CYL(1,1,1,20),at(0,-4),null,[20.8,5,20.8],sk);put(SPH(18,12,0,PI*2,0,PI/2),at(0,-6),null,[20.4,20,20.4],a,FRONT);put(BLOB(.6),at(17,-13),[-.3,0,0],[11,3.6,4],ink,FRONT);put(SPH(8,6),at(20.5,-13),null,[4,2,1.6],'#8fe0ff',FRONT,2);rod([-4,-22,-8],[-8,-37,-8],1,.8,ink,FRONT);ball(-8,-39,2.8,'#e8403a',FRONT,-8);
  for(const d of[-1,1]){const W=()=>HIP();put(BLOB(.5),at(0,20,d*25),null,[4.6,19,7],sk,W);put(BLOB(.5),at(1,14,d*28.6),null,[1.6,7,4],a,W);put(BLOB(.5),at(2,46,d*25),null,[6.5,5.5,13],sk,W)}ball(0,44,[8,7,8],dark(sk,.8))}
 else if(b==='heap'){put(BLOB(.95),at(0,46),null,[56,17,38],sk);put(SPH(16,12),at(-3,30),null,[43,24,31],sk);put(SPH(16,12),at(-3,8),null,[31,29,26],sk,FRONT);const C=[s.hair,'#8a6a34',dark(sk,.7),'#b08a3c',dark(sk,1.3)];const E3=[[0,46,38,17,56],[-3,30,31,24,43],[-3,8,26,29,31]];for(let k=0;k<(LO?20:66);k++){const[ex,ey,ea,eb,ew]=E3[k%3],h=.12+.8*((k*.618)%1),t=k*2.4,q=Math.sqrt(1-h*h),fz=Math.sin(t)*q,fx=Math.cos(t)*q,x=ex+fz*ea,y=ey-h*eb;if(fz>.45&&y<34)continue;put(SPH(7,5),at(x,y,fx*ew),[fz*1.1,t,-fx*1.1],[8,2.6,5],C[k%5],k%3===2?FRONT:HIP)}
  for(const d of[-1,1]){put(SPH(12,9),at(22,2,d*10),null,[8.5,9.5,6],'#fdfbe8',FRONT);put(SPH(8,6),at(27,4,d*9),null,[3.3,3.6,2],ink,FRONT);put(BLOB(.7),at(24,-7,d*10),[0,0,d*-.2],[10,2.6,5],dk,FRONT)}put(SPH(10,8),at(27,15),null,[6,5,5],s.nose||'#c8642a',FRONT);put(SPH(12,8),at(25,29),null,[16,8,6],'#5a1a20',FRONT);put(SPH(9,6),at(29,33),null,[8,3,3.4],'#d8607a',FRONT);put(CYL(1,1,1,12),at(6,8,36),[.3,0,.2],[6,15,6],'#b8c0c8',HIP,1);put(CYL(1,1,1,12),at(6,8,36),[.3,0,.2],[6.2,7,6.2],'#c9282d')}
 else creatureMore(P,s,{at,put,ball,rod,spike,look,HIP,FRONT,LEG,sk,dk,lt,eyes,ink})}
// The smaller beasts: grub, cocoon, bird, critter, jelly, fish, tadpole, crab, seal, snail, moth.
function creatureMore(P,s,{at,put,ball,rod,spike,look,HIP,FRONT,LEG,sk,dk,lt,eyes,ink}){const PI=Math.PI,b=s.body,F=FRONT,A=s.face==='angry'||s.claws,cream='#f6f2e4';
 // a thin sheet through points [x, y, side], seen from both sides and lit from above on both: wings, fins and tails
 const sheet=(pts,col,w=F)=>{const n=pts.length,v=pts.map(p=>new T.Vector3(...at(...p))),nn=new T.Vector3();for(let i=1;i<n-1;i++)nn.add(v[i].clone().sub(v[0]).cross(v[i+1].clone().sub(v[0])));nn.normalize();const pos=[],nor=[],idx=[];for(const d of[1,-1])for(const q of v){pos.push(q.x+nn.x*d*.02,q.y+nn.y*d*.02,q.z+nn.z*d*.02);const m=new T.Vector3(nn.x*d,nn.y*d+.9,nn.z*d).normalize();nor.push(m.x,m.y,m.z)}
  const c=[...v.keys()],q2=flat(v,nn),tri=T.ShapeUtils.triangulateShape(q2,[]);for(let[x,y,z]of tri){if((q2[y].x-q2[x].x)*(q2[z].y-q2[x].y)<(q2[y].y-q2[x].y)*(q2[z].x-q2[x].x))[y,z]=[z,y];idx.push(x,y,z,n+x,n+z,n+y)}for(const i of c){const j=(i+1)%n;idx.push(i,n+i,j,j,n+i,n+j)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);wrap(P,g,[0,0,0],null,null,col,0,w)};
 const flat=(v,n)=>{const a=v[1].clone().sub(v[0]).normalize(),e=n.clone().cross(a);return v.map(q=>new T.Vector2(q.dot(a),q.dot(e)))};
 const gaze=(x,y,o,r,w=F)=>{if(A)return look(x,y,o,r,w);for(const d of[-1,1]){put(SPH(10,7),at(x,y,d*o),null,[r*.6,r,r],eyes,w,1);put(SPH(7,5),at(x+r*.5,y,d*(o+r*.35)),null,[r*.35,r*.7,r*.45],ink,w)}};
 if(b==='grub'){for(const[x,y,r,w]of[[-47,41,9,HIP],[-34,39,11,HIP],[-18,37,13,HIP],[-1,33,14,HIP],[11,21,14.5,F]]){ball(x,y,r,sk,w);for(const d of[-1,1]){ball(x,y+r-2,4,s.boots||dk,w,d*r*.5);ball(x,y+1,[r*.3,r*.42,r*.42],lt,w,d*r*.82)}}
  if(s.stinger)spike(-62,36,0,4,20,[-PI/2+.3,0,0],s.stinger);if(s.hornCol)spike(20,-30,0,6,26,[.1,0,0],s.hornCol,F);if(s.earTip)for(const d of[-1,1])rod([18,-18,d*6],[22,-38,d*17],4,1.4,s.earTip,F);ball(21,-3,19,sk,F);gaze(33,-7,10.5,6);ball(40,3,s.nose?5.5:2.4,s.nose||dk,F)}
 else if(b==='cocoon'){put(SPH(16,12),at(0,8),null,[24,42,22],sk);put(SPH(16,12),at(2,-22),null,[23,23,21],sk,F);for(const[y,r]of[[0,23.5],[14,23],[27,18.5]])put(TOR(1,.07,5,20),at(0,y),[PI/2+.15,0,0],[r,r,r],dk);look(20,-24,9,6.5);for(const d of[-1,1])put(BLOB(.7),at(17,8,d*13),[.1,0,d*.7],[5,15,4],dk,F)}
 else if(b==='bird'){const two=s.heads===2,big=s.claws,wing=s.wing||dk,leg=s.boots||'#e0a03a',beak=s.nose||'#e0a03a',crest=s.tuft;
  const head=(x,y,r,o=0)=>{ball(x,y,r,sk,F,o);if(s.belly)ball(x+r*.35,y+r*.45,[r*.75,r*.5,r*.7],lt,F,o);put(CONE(1,1,5),at(x+r*1.35,y+r*.15,o),[PI/2+(big?.25:.1),0,0],[r*.42,r*1.15,r*.45],beak,F);for(const d of[-1,1]){put(SPH(10,7),at(x+r*.55,y-r*.25,o+d*r*.72),null,[r*.16,r*.27,r*.27],eyes,F,1);put(SPH(7,5),at(x+r*.66,y-r*.25,o+d*r*.82),null,[r*.1,r*.18,r*.15],ink,F);if(A)put(BOX(1,1,1),at(x+r*.55,y-r*.55,o+d*r*.75),[.35,0,0],[r*.35,r*.13,r*.75],ink,F)}if(crest)for(const[q,h,t]of[[.2,1,-.3],[-.3,1.2,-.7],[-.75,1,-1.2]])spike(x+r*q-r*.25,y-r*1.1+(q<-.5?r*.5:0),o,r*.28,r*h*1.2,[t,0,0],crest,F)};
  for(const d of[-1,1]){const L=LEG(d>0?'l':'r');rod([0,28,d*(two?9:7)],[two?3:1,49,d*(two?9:7)],two?3.4:2.6,2.2,leg,L);put(BLOB(.6),at(5,49.5,d*(two?9:7)),null,[4.5,1.8,8],leg,L)}
  if(two){ball(0,16,[19,19,25],sk);for(const[o,x,y]of[[-11,6,-30],[11,12,-38]]){rod([4,6,o*.5],[x,y+6,o],5.5,4,s.belly||sk,F);head(x+2,y,11,o)}}
  else{put(SPH(16,12),at(-2,14),[-.5,0,0],[19,20,29],sk);put(SPH(14,10),at(10,14),[-.3,0,0],[15,18,20],lt,F);head(20,-16,big?14:16);sheet([[-20,10,-5],[-60,18,-13],[-54,23,-4],[-64,26,0],[-54,23,4],[-60,18,13],[-20,10,5]],wing,HIP);if(s.ruff)for(const q of[-2,-1,0,1,2])spike(24-Math.abs(q)*3,2,q*6,5,14,[PI,0,0],s.ruff,F);
   for(const d of[-1,1])sheet((big?[[10,2,12],[14,-16,40],[6,-26,74],[-8,-18,78],[-12,-14,66],[-22,-8,68],[-24,-4,52],[-32,2,50],[-26,6,30],[-22,10,14]]:[[10,2,14],[12,-8,34],[2,-10,54],[-10,-4,50],[-14,0,40],[-22,4,38],[-20,10,14]]).map(([x,y,o])=>[x,y,o*d]),wing,()=>[['chest',1]])}}
 else if(b==='critter'){const foot=s.boots||sk,t=s.earTip||dk;for(const d of[-1,1])for(const[x,f]of[[-24,0],[14,1]]){const W=LEG((d>0)===!!f?'l':'r');rod([x,30,d*10],[x,45,d*10],6.5,5.5,sk,W);put(BLOB(.7),at(x+3,47.5,d*10),null,[6.5,3.6,9],foot,W);if(s.claws)for(const q of[-3,3])spike(x+13,48.5,d*10+q,1.4,7,[PI/2,0,0],cream,W)}
  put(SPH(16,12),at(-8,22),null,[18,18,31],sk);if(s.belly)put(SPH(14,10),at(-4,27),null,[15,14.5,26],lt);
  if(s.tails>1){const p=[[-34,20],[-54,10],[-60,-10],[-48,-30],[-28,-36]];for(let i=0;i<4;i++){rod([...p[i],0],[...p[i+1],0],8-i*.4,8,s.tuft||dk);ball(...p[i+1],8,s.tuft||dk)}}else if(s.tuft){rod([-34,22,0],[-50,6,0],6,9,s.tuft);put(SPH(10,8),at(-52,-6),[.2,0,0],[8,17,9],s.tuft)}else if(s.tail){rod([-34,22,0],[-54,16,0],3,2.4,s.tailBands||sk);rod([-54,16,0],[-60,-6,0],2.4,1.2,s.tailBands||sk)}
  if(s.dorsal)for(const[x,y]of[[-30,7],[-16,2],[-2,1]])spike(x,y,0,6,16,[-.5,0,0],s.dorsal);if(s.stripe)for(const x of[-28,-17,-6])put(TOR(1,.07,5,18),at(x,22),null,[x===-28?14.5:x===-17?17.6:18.6,x===-28?14.5:x===-17?17.6:18.6,30],s.stripe);if(s.facets)for(const x of[-30,-20,-9,2])put(TOR(1,.05,5,18),at(x,22),null,[x===-30?13:x===-20?17:18.5,x===-30?13:x===-20?17:18.5,26],s.facets);if(s.patch)for(const[x,y,o]of[[-24,10,10],[-10,6,-9],[-14,20,17.5],[2,12,14],[-26,16,-14]])ball(x,y,4.5,s.patch,HIP,o);
  if(s.mane)for(let k=0;k<11;k++){const a=k/11*PI*2;spike(22,6-Math.cos(a)*17,Math.sin(a)*17,6,15,[-.9*Math.cos(a)-.2,0,-a],s.mane,F);ball(20,6-Math.cos(a)*11,8,s.mane,F,Math.sin(a)*11)}
  ball(29,6,[18,17,18],sk,F);if(s.face==='bill')put(BLOB(.7),at(54,11),[.05,0,0],[9,3.6,13],s.nose,F);else{ball(43,12,[10,7.5,9],s.belly||sk,F);ball(51.5,9,[3.4,2.6,2.6],s.nose||ink,F);if(s.face==='teeth')put(BOX(1,1,1),at(49,20),null,[7,9,2.4],cream,F);if(s.face==='fangs')for(const d of[-1,1])spike(48,20,d*4,1.7,9,[PI,0,0],cream,F)}
  if(s.hornCol)spike(44,-15,0,4.5,20,[.35,0,0],s.hornCol,F);for(const d of[-1,1]){if(s.ears==='long'){put(SPH(10,8),at(24,-26,d*9),[-.1,0,-d*.2],[7,20,4],sk,F);put(SPH(10,8),at(26.5,-25,d*9),[-.1,0,-d*.2],[4,14,2.6],t,F)}else if(s.ears==='round'){put(SPH(10,8),at(24,-13,d*14),null,[10,10,3.6],sk,F);put(SPH(10,8),at(26.5,-13,d*14),null,[5.6,5.6,2.4],t,F)}else if(s.ears==='pointy'){spike(26,-19,d*11,7,22,[0,0,-d*.2],sk,F);spike(28.5,-17,d*11,4,14,[0,0,-d*.2],t,F)}if(s.whisk)for(const q of[-1,1])rod([45,12+q*2,d*7],[40,11+q*5,d*24],.8,.5,s.whisk,F)}gaze(42,-1,9.5,4.8)}
 else if(b==='jelly'){const n=s.tentacles>1?s.tentacles:4;for(let i=0;i<n;i++){const a=i/n*PI*2+.4,X=Math.cos(a),O=Math.sin(a),c=i%2?dk:s.belly||sk,W=LEG(O>0?'l':'r');rod([X*18,10,O*18],[X*32,30,O*32],4.6,3.8,c);rod([X*32,30,O*32],[X*36,50,O*36],3.8,1.6,c,W)}put(SPH(18,12,0,PI*2,0,PI*.6),at(0,0),null,[35,40,33],sk,F);put(SPH(16,8),at(0,8),null,[32,8,30],dk,F);if(s.orb)for(const d of[-1,1])ball(18,-24,6.5,s.orb,F,d*19);if(s.orb)ball(20,-32,5.5,s.orb,F);if(s.hornCol)for(const d of[-1,1])spike(4,8,d*36,6,20,[0,0,-d*PI/2-d*.3],s.hornCol,F);gaze(31,0,12,6)}
 else if(b==='fish'){const fin=s.wing||lt;ball(8,7,[18,20,34],sk,F);ball(12,13,[15.5,15.5,29],lt,F);sheet([[-20,7,0],[-44,-20,3],[-68,-20,6],[-56,0,0],[-62,6,0],[-56,10,0],[-68,28,-6],[-42,26,-3]],fin,HIP);sheet([[-14,-8,0],[-14,-32,0],[2,-38,0],[20,-26,0],[22,-8,0]],fin);sheet([[-4,22,0],[-12,42,0],[2,44,0],[12,24,0]],fin);for(const d of[-1,1])sheet([[12,12,d*15],[-12,12,d*32],[-16,26,d*30],[0,24,d*16]],fin);if(s.patch)for(const[x,y,o]of[[-12,-4,12],[6,-11,6],[-8,-5,-11],[10,-6,-13]])ball(x,y,6,s.patch,F,o);if(s.hornCol)spike(34,-20,0,4.5,24,[.5,0,0],s.hornCol,F);ball(42,11,[5.5,4.5,3.5],s.nose||'#f2a8a0',F);gaze(29,1,12,5.4)}
 else if(b==='tadpole'){ball(6,12,29,sk,F);ball(16,18,[21,20,21.5],s.belly||lt,F);sheet([[-16,16,0],[-40,4,0],[-70,-8,0],[-70,20,0],[-48,38,0],[-14,32,0]],s.wing||lt,HIP);for(const d of[-1,1]){const W=LEG(d>0?'l':'r');rod([6,36,d*12],[6,46,d*12],6,5,sk,W);put(BLOB(.7),at(11,48,d*12),null,[7,3.4,10],sk,W);}ball(37,5,[6,3,3.5],s.nose||'#f2a8a0',F);gaze(24,-12,12,6.6)}
 else if(b==='crab'){const dome=s.shellCol,cap=s.hatCol;for(const d of[-1,1])[[-22,-40],[-4,-8],[12,20]].forEach(([x,f],i)=>{const W=LEG((i%2)^(d>0)?'l':'r');rod([x,30,d*14],[(x+f)/2,24,d*34],4.4,3.8,s.boots||sk);rod([(x+f)/2,24,d*34],[f,50,d*44],3.8,1.4,s.boots||sk,W)});
  if(dome){put(SPH(18,12,0,PI*2,0,PI*.55),at(0,32),null,[40,42,48],dome,F);put(SPH(16,8),at(0,35),null,[37,7,45],ink,F);for(const d of[-1,1])put(SPH(8,6),at(44,30,d*11),null,[4,4,4],eyes,F,2)}
  else{put(SPH(16,12),at(-6,24),null,[25,16,31],sk);ball(20,22,[19,14,17],sk,F);for(const d of[-1,1]){rod([24,30,d*14],[44,26,d*22],4.6,4.6,sk,F);put(SPH(10,8),at(52,18,d*22),[.5,0,0],[6,11,7],sk,F);spike(60,8,d*19,2.6,12,[.9,0,0],dk,F);spike(55,4,d*25,2.6,12,[.1,0,0],dk,F);if(s.face==='teeth')spike(36,33,d*4,1.8,8,[PI,0,0],cream,F)}gaze(33,16,8,5.6)}
  const shroom=(x,y,o,r,a)=>{rod([x,y+r*.6,o],[x,y-r*.2,o],r*.3,r*.3,'#efe2c4');put(SPH(16,8,0,PI*2,0,PI/2),at(x,y,o),[a,0,0],[r,r*.85,r],cap);put(SPH(14,6),at(x,y,o),[a,0,0],[r*.95,r*.12,r*.95],'#efe2c4');for(let k=0;k<6;k++){const t=k*1.05,h=.62;ball(x+Math.cos(t)*r*h,y-r*.66,[r*.2,r*.1,r*.2],s.patch||'#f2c81e',HIP,o+Math.sin(t)*r*h)}ball(x,y-r*.83,[r*.2,r*.08,r*.2],s.patch||'#f2c81e',HIP,o)};if(cap)s.shell===2?shroom(-8,0,0,42,0):(shroom(-14,8,-12,14,0),shroom(-14,8,12,14,0))}
 else if(b==='seal'){put(SPH(16,12),at(-16,36),[-.12,0,0],[20,15,36],sk);rod([6,34,0],[20,-8,0],20,15,sk,F);rod([14,34,0],[26,2,0],15,11,lt,F);ball(22,-12,[20,20,20],sk,F);ball(37,-5,[12,8.5,9],s.belly||lt,F);ball(46,-9,[4,3,3],ink,F);if(s.hornCol)spike(28,-37,0,5,18,[.2,0,0],s.hornCol,F);gaze(36,-17,10.5,5);for(const d of[-1,1]){spike(42,7,d*4,1.8,10,[PI,0,0],cream,F);const W=LEG(d>0?'l':'r');sheet([[14,28,d*17],[10,48,d*38],[-8,50,d*40],[-2,32,d*17]],dk,W);sheet([[-46,40,d*3],[-74,44,d*20],[-76,49,d*12],[-50,48,0]],dk,HIP)}}
 else if(b==='snail'){for(let i=0;i<8;i++){const a=i/8*PI*2+.4,X=10+Math.cos(a)*14,O=Math.sin(a)*14,e=10+Math.cos(a)*38,f=Math.sin(a)*36;rod([X,32,O],[(X+e)/2,42,(O+f)/2],5,4.4,sk);rod([(X+e)/2,42,(O+f)/2],[e,49,f],4.4,1.8,sk,LEG(O>0?'l':'r'))}
  put(SPH(18,14),at(-8,4),null,[19,31,31],s.shellCol);for(const d of[-1,1])for(let k=0;k<(LO?8:26);k++){const a=k*.42,r=25-k*.9;ball(-8+Math.cos(a+.6)*r,4+Math.sin(a+.6)*r,2.2,dark(s.shellCol,.6),HIP,d*19*Math.sqrt(Math.max(0,1-(r/31)**2)))}if(s.dorsal)for(const a of[-2.9,-2.35,-1.8,-1.25])spike(-8+Math.cos(a)*34,4+Math.sin(a)*34,0,4.5,13,[Math.PI/2+a,0,0],s.dorsal);ball(20,23,[19,16,19],sk,F);gaze(34,18,9.5,6)}
 else if(b==='moth'){const wing=s.wing||lt;for(const[x,y,r]of[[-10,36,8.5],[-6,26,11],[0,12,13]])ball(x,y,r,sk,r>12?F:HIP);ball(4,-13,18,sk,F);for(const d of[-1,1]){sheet([[-4,10,d*8],[0,-26,d*34],[-4,-42,d*62],[-8,-28,d*70],[-8,0,d*56],[-4,18,d*24]],wing,()=>[['chest',1]]);sheet([[-6,16,d*8],[-10,22,d*40],[-12,40,d*42],[-12,44,d*26],[-8,28,d*8]],dark(wing,.86),()=>[['chest',1]]);if(s.patch)put(SPH(8,6),at(-5,-24,d*54),null,[6,6,2.5],s.patch,()=>[['chest',1]]);rod([6,-28,d*6],[12,-48,d*15],1.5,1.2,ink,F);ball(12,-48,3.4,s.earTip||dk,F,d*15)}gaze(17,-15,9.5,7.4)}}
// sunglasses: the same list as SHADES in avatars.js
const SHADES = {
    classic: [[2.5, -5.5], [20, -7.5], [22.5, -5.5], [21.5, 1], [17, 6.5], [9, 7], [4, 3]],
    slim: [[3, -3], [20.5, -6], [22, -4], [18, 2.5], [8, 4], [4, 1.5]],
    wrap: [[0, -5], [12, -6.5], [26, -8], [26.5, -3], [20, 5], [9, 5.5], [3, .5], [0, 0]],
    round: [...Array(14)].map((_, i) => [11 + Math.cos(i / 7 * Math.PI) * 7.5, Math.sin(i / 7 * Math.PI) * 7.5]),
  };
// kind: suit (knight), slim (rogue), robe (mage), brawn (barbarian)
export function figure(s,o={}){LO=!!o.lo;const P=Z(),H=(...a)=>add(P,'head',...a),Rh=(...a)=>add(P,'handslotr',...a),Lh=(...a)=>add(P,'handslotl',...a),Ch=(...a)=>add(P,'chest',...a),Hi=(...a)=>add(P,'hips',...a),PI=Math.PI;
 if(s.body){creatureBody(P,s);return finish(P)}
 const horse=s.face==='seahorse',drake=s.face==='dragon',coil=horse||drake&&!!s.serpent,reptile=s.face==='lizard'||drake&&!coil,beast=s.species==='creature',robo=s.species==='robot',plush=beast||robo,skin=!s.skin||s.skin==='#f6cf57'?TOY:s.skin,fsk=s.face==='skull'?'#efeee6':skin,hg=s.headgear,out=s.outfit,helm=s.helm||out,hair=s.hair||'#4a3222',bare=s.bare,covered=!plush&&(hg==='helmet'||hg==='fullmask'||s.face==='metalmask');
 // The 2D figure's own measures: 1 unit there is U here, feet at 51, head centre at -20.5.
 const human=!plush,bulk=Math.max(.8,Math.min(1.5,s.bulk||1)),HW=torsoWidth(s),torso=human?(bare?skin:out):(s.bare||out===skin?skin:out),ink='#0c0c12';
 const legs=s.legs||(bare||plush?skin:dark(out,.62)),boots=s.boots||(human?ink:dark(skin,.75)),hands=s.gloves||(s.claws&&beast?dark(skin,.8):skin),sleeve=s.sleeves||(bare||s.sleeveless||plush?skin:out),fat=Math.min(1.25,bulk);
 for(const[x,q]of[[1,'l'],[-1,'r']]){
  if(s.ride){const b=[['hips',1]];wrap(P,CAP(.5,1),[x*.27,.42,.16],[PI/2-.25,0,0],[.25,.26,.25],legs,0,()=>b);wrap(P,CAP(.5,1),[x*.31,.24,.34],[-.2,0,0],[.21,.2,.21],legs,0,()=>b);wrap(P,BLOB(.62),[x*.32,.08,.4],null,[.12,.085,.2],boots,0,()=>b)}
  else if(!s.tentacles&&!s.ghostly&&!coil&&!s.gown){wrap(P,BLOB(.6),[x*.17,.27,0],null,[.13*Math.min(1.15,fat),.2,.14],legs,0,v=>mix('lowerleg'+q,'upperleg'+q,(v.y-.22)/.14));wrap(P,BLOB(.62),[x*.17,.075,.045],null,[.155,.085,.215],boots,0,()=>[['foot'+q,1]])}
  if(horse||coil&&s.noArms)continue;
  wrap(P,CAP(.5,1),[x*.47,1.09,0],[0,0,PI/2],[.27*fat,.33,.27*fat],sleeve,0,v=>mix('upperarm'+q,'lowerarm'+q,(v.x*x-.38)/.14));
  if(s.bell)wrap(P,shape('bell'+LO,()=>new T.CylinderGeometry(1,.55,1,LO?8:14,2)),[x*.6,1.05,0],[0,0,-x*PI/2],[.2,.34,.19],sleeve,0,v=>mix('upperarm'+q,'lowerarm'+q,(v.x*x-.38)/.14));
  wrap(P,SPH(12,9),[x*.83,1.09,0],null,[.135,.135,.135],hands,0,()=>[['hand'+q,1]])}
 wrap(P,SPH(10,7),[0,1.12,0],null,[.24,.15,.19],human&&/^(helmet|fullmask|cowl)$/.test(hg)?helm:skin,0,()=>[['chest',1]]);
 const by=v=>v.y>.72?mix('spine','chest',(v.y-.72)/.2):mix('hips','spine',(v.y-.42)/.24);
 wrap(P,BLOB(.55),[0,.68,0],null,[HW,.4,.25+Math.max(0,bulk-1)*.16],torso,5,by);
 if(bare&&human)wrap(P,BLOB(.55),[0,.4,0],null,[HW*1.03,.13,.265+Math.max(0,bulk-1)*.16],out,5,by);
 if(s.robe&&s.gown)wrap(P,shape('gown'+LO,()=>new T.CylinderGeometry(.62,1.5,1,LO?10:18,4,true)),[0,.32,0],null,[HW,.66,.34],s.robe,0,v=>mix('hips','spine',(v.y-.45)/.2));else if(s.robe||s.ghostly){const c=s.robe||out;wrap(P,shape('skirt'+LO,()=>new T.CylinderGeometry(.8,1.25,1,LO?10:18,3,true)),[0,.27,0],null,[HW,.5,.27],c,5,v=>mix('hips','spine',(v.y-.4)/.2))}
 // ---- head: the same rounded box as in 2D. Its front carries the 2D drawing itself (mat 3), so faces, masks and fringes are identical.
 const hs=s.hairStyle,showHair=!hg||/headband|tiara|halo|crown|dome/.test(hg),shut=hg==='helmet'||hg==='fullmask';
 const Q=(geo,p,r,z,c,m=3)=>H(geo,p,r,z,c,m); // p from the head's own middle
 const cap=(c,g=1,y=.13,z=-.06)=>Q(BLOB(.74),[0,.476+y,z],null,[.672*g,.5*g,.565*g],c);
 Q(BLOB(.74),[0,.476,0],null,[.648,.588,.54],shut?helm:s.face==='skull'?'#f2f2ee':skin);
 if(s.jaw)Q(BLOB(.5),[0,.13,.1],null,[.56,.27,.45],skin);
 for(const[dx,dy,r]of HEADS[s.heads]||[]){const R=r*U,X=dx*U,Y=.476-dy*U;Q(SPH(14,10),[X,Y,-.04],null,[R,R,R*.9],skin);for(const d of[-1,1])Q(SPH(6,5),[X+d*R*.36,Y,R*.8-.04],null,[R*.16,R*.16,R*.1],ink)}
 // A head of fire: tongues of flame all round and over the top.
 if(s.face==='flame')for(const[k,c,z]of[[0,dark(skin,.8),-.2],[1,skin,0],[2,hair,.16]])for(let j=0,n=9-k*2;j<n;j++){const a=(j/(n-1)-.5)*(k===2?1.9:3.1),L=(1.05-Math.abs(a)*.2+(j%2?.28:0))*(1-k*.14);Q(CONE(.24,L,6),[Math.sin(a)*.56,.52+Math.cos(a)*(.62+L*.12),z],[k?-.12:-.3,0,-a*.72],null,c,0)}
 if(s.face==='mandibles')for(const x of[-1,1])H(CONE(.1,.5,6),[x*.3,.08,.5],[2.6,0,x*.9],null,dark(skin,1.1));
 if(s.lure){H(shape('lure'+LO,()=>new T.TubeGeometry(new T.CatmullRomCurve3([[0,1,.1],[0,1.45,.2],[0,1.6,.6],[0,1.35,.92]].map(p=>new T.Vector3(...p))),LO?5:10,.04,6)),[0,0,0],null,null,skin);H(SPH(10,8),[0,1.27,.95],null,[.12,.12,.12],s.lure,2)}
 if(s.face==='galvan')for(const x of[-1,1])H(SPH(14,10),[x*.31,.57,.44],null,[.29,.32,.14],s.eyes||'#7fd84a'),H(SPH(10,6),[x*.31,.57,.565],null,[.17,.055,.03],ink);
 if(s.face==='angler')for(let k=-3;k<=3;k++){H(CONE(.045,.34,5),[k*.13,.2,.6],[PI,0,0],null,'#f6f2e4');if(k<3)H(CONE(.042,.3,5),[k*.13+.065,.02,.58],null,null,'#f6f2e4')}
 if(s.face==='eyeless')for(let k=-3;k<=3;k++)H(CONE(.055,Math.abs(k)===2?.28:.18,5),[k*.14,.36,.57],[PI,0,0],null,'#f6f2e4');
 if(s.rod){Ch(CYL(.07,.07,.72,10),[0,.02,.36],[0,0,PI/2],null,s.rod,1);for(const x of[-1,1])Ch(CYL(.11,.11,.12,10),[x*.36,.02,.36],[0,0,PI/2],null,dark(s.rod,.78),1)}
 if(showHair){
  if(/^(short|side|bun|long|ponytail|buns|pigtails|flat|braid)$/.test(hs))cap(hair);
  if(hs==='long'||hs==='braid'){for(const x of[-1,1])Q(CAP(.5,1),[x*.61,.2,-.08],[0,0,x*.06],[.2,.5,.42],hair);Q(BLOB(.7),[0,.16,-.36],null,[.6,.62,.24],hair)}
  if(hs==='ponytail'){Q(SPH(10,8),[0,.72,-.62],null,[.16,.16,.16],hair);Q(CAP(.5,1),[0,.4,-.76],[-.25,0,0],[.27,.42,.27],hair)}
  if(hs==='buns')for(const x of[-1,1])Q(SPH(12,9),[x*.52,1.0,-.05],null,[.21,.21,.21],hair);
  if(hs==='pigtails')for(const x of[-1,1])Q(CAP(.5,1),[x*.79,.3,-.05],[0,0,x*.25],[.3,.36,.3],hair);
  if(hs==='bun')Q(SPH(12,9),[0,1.22,-.12],null,[.2,.2,.2],hair);
  if(hs==='afro'){for(let k=0;k<9;k++){const a=PI*.92+(k+.5)/9*PI*1.16;Q(SPH(10,8),[Math.cos(a)*.58,.69-Math.sin(a)*.55,-.08],null,[.3,.3,.42],hair)}Q(SPH(16,12),[0,.72,-.24],null,[.76,.66,.5],hair)}
  if(hs==='mohawk')for(let k=0;k<7;k++){const a=-.5+k*.42;Q(BLOB(.6),[0,.476+Math.cos(a)*.7,-Math.sin(a)*.64],[-a,0,0],[.12,.3,.17],hair)}
  if(hs==='spiky'){cap(hair);for(let k=0;k<6;k++){const x=(-24.5+k*9.8)*U;for(const[z,h,t]of LO?[[-.1,1,-.1]]:[[.12,1,.12],[-.22,.95,-.35]])Q(CONE(.2,(.72+(k%2?.12:0))*h,6),[x*1.02,1.16-Math.abs(x)*.3+(z<0?-.08:0),z],[t,0,-x*.5],null,hair)}for(let k=0;k<4;k++)Q(CONE(.17,.42,5),[(k-1.5)*.28,.55,-.56],[-2.1,0,0],null,hair)}
  if(/^(curly|fuzzy|leaves)$/.test(hs)){const b=hs==='fuzzy'?.16:.205;cap(hair);for(let k=0;k<7;k++){const a=PI+(k+.5)/7*PI;for(const z of LO?[-.08]:[.14,-.16,-.42])Q(SPH(9,7),[Math.cos(a)*(.52-Math.abs(z)*.2),.66-Math.sin(a)*(.47-(z<-.3?.1:0)),z],null,[b,b,b],hair)}if(!LO)for(let k=0;k<6;k++)Q(SPH(9,7),[(k%3-1)*.34,.62-(k/3|0)*.3,-.52],null,[b*1.05,b*1.05,b*1.05],hair)}
  if(hs==='mane')for(let k=0;k<14;k++){const a=k/14*PI*2;Q(SPH(9,7),[Math.cos(a)*.68,.476-Math.sin(a)*.62,-.1],null,[.2,.2,.3],dark(skin,.7))}}
 // hats, helms, bands
 const dome=(c,y=0)=>Q(BLOB(.78),[0,.62+y,-.02],null,[.7,.48,.6],c);
 if(hg==='hood'){Q(BLOB(.74),[0,.5,-.1],null,[.735,.68,.6],helm);Q(CONE(.4,.5,10),[0,.72,-.62],[-2,0,0],null,helm)}
 if(hg==='racer'){const c=s.trim||'#c9282d';Q(BLOB(.74),[0,.6,-.07],null,[.71,.56,.57],helm);Q(BLOB(.7),[0,.98,-.02],null,[.11,.23,.5],c);H(BLOB(.74),[0,.86,-.02],null,[.725,.07,.63],'#3a3a42');for(const x of[-1,1]){H(SPH(12,9),[x*.27,.87,.56],null,[.24,.17,.13],s.visor||'#ffb02e',1);H(CYL(.19,.19,.14,12),[x*.72,.5,-.02],[0,0,PI/2],[1.3,1,1],c)}}
 if(hg==='cowl'){Q(BLOB(.74),[0,.52,-.05],null,[.678,.58,.57],helm);if(s.cowlEars)for(const x of[-1,1])Q(CONE(.15,.52,5),[x*.46,1.13,-.03],[0,0,x*-.2],[1,1,.7],helm)}
 if(hg==='fullmask'&&s.cowlEars)for(const x of[-1,1])Q(CONE(.16,.34,5),[x*.39,1.04,-.03],[0,0,x*-.2],[1,1,.7],helm);
 if(hg==='helmetopen'){Q(BLOB(.74),[0,.56,-.05],null,[.69,.6,.58],helm);if(s.crest)crest(s.crest)}
 if(hg==='helmet'&&s.crest)crest(s.crest);
 if(hg==='helmet'&&s.top)for(const t of String(s.top).split('+'))(TOPS[t]||[]).forEach(([side,pts,trim],i)=>{for(const d of side?[-1,1]:[1])H(FLAT('top'+t+i+d,(d<0?[...pts].reverse():pts).map(p=>[p[0]*d*U,.476+(-20.5-p[1])*U]),t==='pods'?.42:trim&&i?.5:.34),[0,0,t==='arch'||t==='fan'?-.2:-.03],null,null,trim?s.trim||'#8d95a2':helm)});
 function crest(c){for(let k=0;k<6;k++){const a=-.55+k*.42;Q(BLOB(.6),[0,.476+Math.cos(a)*.74,-Math.sin(a)*.68],[-a,0,0],[.09,.22,.17],c)}}
 if(hg==='wizard'){H(CONE(.42,1.12,LO?8:14),[.03,1.44,-.04],[-.06,0,-.07],null,helm);H(SPH(20,8),[0,.98,0],null,[.82,.09,.78],helm)}
 if(hg==='twopoint'){const b=s.hatCol||dark(helm,.6);dome(helm,.06);H(SPH(20,8),[0,.86,-.01],null,[.72,.1,.62],b);for(const x of[-1,1]){H(shape('hatpoint'+LO,()=>new T.CylinderGeometry(.1,.36,1,LO?8:14,3)),[x*.72,1.04,0],[0,0,-x*(PI/2-.12)],[1,1,.95],helm);H(CONE(.1,.36,7),[x*1.27,1.24,0],[0,0,-x*.5],null,s.trim||'#c4c9d2',1)}}
 if(hg==='cap'){dome(helm);Q(BLOB(.7),[.05,.74,.52],[.12,0,0],[.44,.07,.3],dark(helm,.8),0)}
 if(hg==='crown'){H(CYL(.45,.45,.2,16),[0,1.02,-.02],null,null,'#e0b82e',1);for(let k=0;k<7;k++){const a=PI/2+k/7*PI*2;H(CONE(.13,.34,4),[Math.cos(a)*.42,1.24,Math.sin(a)*.42-.02],null,null,'#e0b82e',1)}}
 if(hg==='tiara'){H(TOR(.6,.05,5,24),[0,.72,-.03],[PI/2,0,0],[1.06,.9,1.4],helm);H(CONE(.14,.3,4),[0,.94,.46],[-.3,0,0],[1.5,1,.5],helm)}
 if(hg==='headband')H(BLOB(.74),[0,.79,-.01],null,[.655,.075,.545],helm);
 if(hg==='halo')H(TOR(.42,.055,6,26),[0,1.34,-.02],[PI/2-.12,0,0],null,'#ffe27a',2);
 if(hg==='tophat'){H(CYL(.33,.31,.6,18),[0,1.36,-.02],null,null,helm);H(SPH(20,8),[0,1.05,-.02],null,[.6,.07,.6],helm)}
 if(hg==='cowboy'){const c=helm||'#8a5a30';H(BLOB(.65),[0,1.2,-.02],null,[.33,.26,.36],c);H(SPH(20,8),[0,1.04,-.02],null,[.82,.08,.7],c)}
 if(hg==='horned'){dome(helm);for(const x of[-1,1])H(shape('horn'+x+LO,()=>new T.TubeGeometry(new T.CatmullRomCurve3([[.36,1.0,.1],[.62,1.2,.1],[.72,1.5,.06],[.6,1.86,0]].map(p=>new T.Vector3(p[0]*x,p[1],p[2]))),LO?5:9,.075,6)),[0,0,0],null,null,s.hornCol||helm)}
 if(hg==='tricorn'){H(SPH(14,8),[0,1.05,-.02],null,[.45,.32,.45],helm);for(let k=0;k<3;k++){const a=PI/2+k*PI*2/3+PI;H(BLOB(.6),[Math.cos(a)*.42,1.08,-.02-Math.sin(a)*.42],[.25,a+PI/2,0],[.62,.18,.05],helm)}}
 if(hg==='beret')H(BLOB(.8),[.1,1.08,-.05],[0,0,-.18],[.62,.24,.58],helm);
 if(hg==='turban'){H(BLOB(.85),[0,1.0,-.02],null,[.72,.32,.64],helm);H(TOR(.55,.13,6,20),[0,.9,-.02],[PI/2-.2,.12,0],[1.12,1,1],dark(helm,1.1));H(SPH(8,6),[0,1.0,.62],null,[.085,.085,.05],s.accent||'#c9282d')}
 if(hg==='dome')H(TOR(.7,.05,6,26),[0,-.04,0],[PI/2,0,0],null,'#aeb8c4',1);
 if(hg==='vizier'){for(const x of[-1,1]){H(BLOB(.8),[x*.5,1.22,0],[0,0,x*.18],[.56,.42,.46],helm);H(shape('trim'+x+LO,()=>new T.TubeGeometry(new T.CatmullRomCurve3([[.1,1.0,.52],[.3,1.28,.5],[.58,1.5,.4],[.84,1.3,.36],[.7,.92,.46]].map(p=>new T.Vector3(p[0]*x,p[1],p[2]))),LO?6:12,.04,5)),[0,0,0],null,null,'#e0b82e',1);if(s.drape)H(BLOB(.7),[x*.56,.3,-.05],null,[.17,.62,.4],s.drape)}H(BLOB(.8),[0,.98,0],null,[.66,.24,.6],helm);H(SPH(10,8),[0,1.0,.6],null,[.16,.2,.07],'#e0b82e',1);H(SPH(8,6),[0,1.0,.66],null,[.09,.13,.04],s.accent||'#c9282d');if(s.crest)H(CONE(.16,.62,6),[0,1.6,.12],[-.1,0,0],[1,1,.4],s.crest)}
 // what stands out from the face
 const f=s.face,bc=hair;
 if(!shut){
  if(f==='beard'||f==='longbeard'){Q(BLOB(.74),[0,.17,.09],null,[.6,.26,.53],bc);if(f==='longbeard'){H(CONE(.46,.95,LO?7:12),[0,-.32,.42],[PI+.12,0,0],[1.05,1,.5],bc)}}
  if(f==='schemer'){H(CONE(.12,.32,6),[0,.3,.58],[.25,0,0],[1,1,1.1],dark(skin,.9));H(CONE(.13,.55,7),[0,-.12,.5],[PI-.35,0,0],null,bc)}
  if(f==='moustache'){for(const x of[-1,1])H(SPH(10,7),[x*.17,.15,.54],[0,0,x*-.3],[.2,.1,.09],bc);H(SPH(10,8),[0,.27,.58],null,[.11,.11,.1],dark(skin,.9))}
  if(f==='tusks')for(const x of[-1,1])H(CONE(.06,.26,5),[x*.26,.14,.53],[-.1,0,0],null,'#f2f2ee');
  if(f==='nose')H(SPH(12,9),[0,.22,.56],null,[.17,.135,.15],s.nose||'#e0589a');
  if(/^(muzzle|panda|longmuzzle)$/.test(f)){const L=f==='longmuzzle';Q(SPH(16,12),[0,L?.1:.15,.42],null,[L?.27:.29,L?.29:.205,L?.36:.26],s.belly||dark(skin,1.28));H(SPH(10,7),[0,.24,L?.72:.64],null,[.1,.072,.06],ink)}
  if(f==='pig')Q(CYL(.24,.24,.24,16),[0,.18,.52],[PI/2,0,0],[1,1,.7],dark(skin,.86));
  // horns=prow: eyeless, one great horn curving up and back from the brow, jaw wide open, tongue out (see prowHead in ../avatars.js).
  const prow=drake&&s.horns==='prow';
  if(prow){const hc=s.hornCol||'#1c1a22',t='#e9dfca',tube=(k,pts,r,n,end=.12)=>shape(k+LO,()=>{const m=LO?5:n,q=LO?5:7,g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),m,r,q),p=g.attributes.position,w=g.parameters.path;for(let i=0;i<=m;i++){const c=w.getPointAt(i/m),z=1-(1-end)*i/m;for(let j=0;j<=q;j++){const e=i*(q+1)+j;p.setXYZ(e,c.x+(p.getX(e)-c.x)*z,c.y+(p.getY(e)-c.y)*z,c.z+(p.getZ(e)-c.z)*z)}}g.computeVertexNormals();return g});
   H(BLOB(.6),[0,.44,.66],[-.1,0,0],[.44,.25,.58],skin);H(BLOB(.6),[0,-.2,.5],[.85,0,0],[.34,.11,.52],dark(skin,.82));H(BLOB(.7),[0,.08,.48],[.35,0,0],[.33,.24,.4],'#7a1630');H(tube('ptong',[[0,-.02,.6],[0,.1,.85],[0,-.06,1.02],[0,-.3,1.06],[0,-.36,1.22],[0,-.24,1.32]],.085,10,.3),[0,0,0],null,[1.3,1,1],'#d8507e');
   H(tube('phorn',[[0,.9,.5],[0,1.22,.56],[0,1.52,.4],[0,1.68,.06],[0,1.68,-.34]],.19,10,.06),[0,0,0],null,null,hc);H(CONE(.1,.3,5),[0,1.3,.72],[1.1,0,0],null,hc);
   for(const x of[-1,1]){H(CONE(.085,1,6),[x*.72,.52,-.34],[-1.3,0,-x*.5],null,hc);H(CONE(.06,.55,5),[x*.62,.2,-.2],[-1.75,0,-x*.5],null,hc);H(CONE(.05,.24,5),[x*.22,1.02,.3],[-.4,0,-x*.2],null,hc);for(let k=0;k<5;k++)H(CONE(.045,.2,4),[x*(.37-.06*k),.24+.015*k,.62+k*.14],[PI-.25,0,0],null,t);for(let k=0;k<3;k++)H(CONE(.04,.17,4),[x*(.29-.07*k),-.16-.14*k,.64+k*.12],[.5,0,0],null,t)}}
  if((f==='lizard'||drake&&!s.soft)&&!prow){const M=drake?H:Q;M(BLOB(.6),[0,.25,.66],[.1,0,0],[.42,.21,.6],skin);M(BLOB(.6),[0,-.04,.56],[.2,0,0],[.35,.11,.5],dark(skin,.85));H(BLOB(.7),[0,.08,.6],[.12,0,0],[.33,.07,.5],'#7a2230');for(const x of[-1,1]){for(let k=0;k<4;k++)H(CONE(.045,.13,4),[x*(.36-.045*k),.08,.5+k*.2],[PI,0,0],null,'#f6f2e4');H(SPH(6,5),[x*.14,.4,1.16],null,[.035,.03,.03],ink)}}
  if((horse||drake)&&!prow){const big=horse||s.soft;for(const x of[-1,1]){H(SPH(12,9),[x*.27,.52,.56],[0,x*.3,0],[.13,big?.15:.1,.07],big?'#ffffff':s.eyes||'#f2d24a');if(big){H(SPH(9,7),[x*.265,.515,.62],null,[.07,.1,.03],s.eyes||(horse?'#b03a3a':ink));H(SPH(7,6),[x*.262,.515,.645],null,[.035,.055,.02],ink)}else{H(SPH(9,7),[x*.265,.515,.62],null,[.032,.085,.03],ink);H(BOX(.32,.075,.14),[x*.27,.64,.58],[.1,x*.25,x*.38],null,dark(skin,.7))}}}
  if(drake){const hc=s.hornCol||'#e8e0c8',kind=s.horns||(s.soft?'small':'swept');
   if(s.soft){Q(BLOB(.75),[0,.2,.62],[.08,0,0],[.33,.2,.46],skin);for(const x of[-1,1])H(SPH(6,5),[x*.12,.29,1.04],null,[.03,.028,.03],ink)}
   for(const x of[-1,1]){
    if(kind==='swept'||kind==='small'){const L=kind==='swept'?1:.6;H(CONE(.15*(.6+L*.4),1.0*L,7),[x*.36,1.0+.18*L,-.12-.34*L],[-.95,0,-x*.22],null,hc);}
    if(kind==='antlers'){H(CYL(.045,.07,.85,6),[x*.32,1.3,-.22],[-.45,0,-x*.3],null,hc);H(CYL(.03,.045,.4,5),[x*.52,1.45,-.22],[-.2,0,-x*1.0],null,hc);H(CYL(.03,.045,.36,5),[x*.4,1.62,-.18],[.5,0,-x*.1],null,hc)}
    if(kind==='feelers')H(CYL(.025,.045,.75,5),[x*.2,1.25,-.18],[-.55,0,-x*.2],null,skin);
    if(kind==='fins')H(FLAT('fin',[[0,.2],[.34,.3],[.2,.08],[.36,-.02],[.18,-.1],[.24,-.28],[0,-.16]],.05),[x*.5,.65,-.05],[0,x*.5,0],[x*1.5,1.5,1],hc);
    if(!s.soft&&!prow)for(const y of[.1,.4])H(CONE(.09,.42,5),[x*.7,y,-.28],[-1.1,0,-x*.9],null,s.dorsal||hc);
    if(s.whisk)H(CYL(.012,.028,.9,5),[x*.55,.42,.95],[.3,0,-x*1.15],null,s.whisk)}
   if(kind==='fins'&&s.orb)H(CONE(.07,.4,6),[0,1.1,.42],[.35,0,0],null,'#f2f2ee');
   if(s.mane)for(let k=0;k<9;k++){const a=(k/8-.5)*3.6;H(CONE(.2,.75,5),[Math.sin(a)*.6,.45+Math.cos(a)*.55,-.42],[-.9*Math.cos(a)-.2,0,-a*.75],[1,1,.6],s.mane)}}
  if(horse){const fc=s.spikes?skin:s.dorsal||s.belly||skin;H(CYL(.13,.2,.72,10),[0,.14,.85],[PI/2+.12,0,0],null,skin);H(CYL(.2,.15,.14,10),[0,.1,1.24],[PI/2+.12,0,0],null,skin);H(CYL(.13,.13,.03,10),[0,.09,1.315],[PI/2+.12,0,0],null,'#2a2030');for(let k=0;k<5;k++){const a=(k/4-.5)*2.7;H(CONE(.13,s.spikes?.7:.45,4),[Math.sin(a)*.66,.45+Math.cos(a)*.7,-.1],[-.25,0,-a],[1,1,.45],fc)}}
  if(f==='turtle')Q(CONE(.3,.42,8),[0,.13,.62],[PI/2+.55,0,0],[1.25,1,.62],s.belly||dark(skin,1.2));
  if(f==='snout')Q(BLOB(.65),[0,.12,.56],null,[.265,.17,.27],dark(skin,1.18));
  if(f==='beak')H(CONE(.2,.5,7),[0,.18,.7],[PI/2+.3,0,0],[1,1,.75],'#f0a02c');
  if(f==='bill'){H(BLOB(.8),[0,.17,.66],[.08,0,0],[.34,.09,.3],'#f0a02c');H(BLOB(.8),[0,.08,.6],[.16,0,0],[.27,.06,.24],'#d98a1c')}
  if(f==='trunk')for(let k=0;k<8;k++)H(SPH(10,8),[k>5?(k-5)*.06:0,.27-k*.1,.56+Math.sin(k*.45)*.13],null,[.16-k*.008,.11,.15-k*.008],skin);
  if(f==='horn')H(CONE(.13,.5,7),[0,.38,.62],[.9,0,0],null,'#e8e0c8');
  if(f==='shades'&&hg!=='cowl'){const L=SHADES[s.shades]||SHADES.classic,vc=s.visor||'#1d2130',key=s.shades||'classic',at=(pts,d)=>{const q=pts.map(([x,y])=>[x*d*U,-y*U]);return d<0?q.reverse():q};
   for(const x of[-1,1]){H(FLAT('shade'+key+x,at(L,x),.07),[0,.405,.545],[0,x*.1,0],null,vc,1);H(FLAT('glint'+x,[[.27,.1],[.34,.1],[.25,-.07],[.18,-.07]].map(p=>[p[0]-.02,p[1]]),.012),[x<0?-.5:0,.405,.59],[0,x*.1,0],null,'#c8d2e0',2);H(BOX(.045,.06,.52),[x*.645,.5,.24],null,null,'#14161e')}
   H(BOX(.2,.045,.05),[0,.48,.56],null,null,'#14161e')}
  if(f==='goggles')for(const x of[-1,1])Q(CYL(.206,.206,.12,16),[x*.264,.405,.53],[PI/2,0,0],null,s.visor||'#bfe9ff');
  if(f==='cyborg')H(CYL(.18,.18,.1,12),[.264,.405,.51],[PI/2,0,0],null,'#8d8d95',1),H(SPH(8,6),[.264,.405,.57],null,[.08,.08,.03],'#ff4b4b',2)}
 ears(s.ears);
 if(s.ears==='human')for(const x of[-1,1])H(SPH(10,8),[x*.65,.4,-.02],null,[.12,.12,.1],skin);
 if(s.ears==='elf'||s.ears==='elfbig'){const b=s.ears==='elfbig'?1.75:1;for(const x of[-1,1])H(CONE(.14,.42*b,6),[x*(.62+.17*b),.46+.03*b,-.03],[0,0,x*-1.2],[1,1,.5],skin)}
 extras();
 // ---- cape, collar, extras
 if(s.back==='cape')wrap(P,shape('cape'+LO,()=>{const g=new T.CylinderGeometry(1,1.55,1,LO?6:12,3,true,PI*.5,PI),n=g.attributes.position.count,p=[...g.attributes.position.array],m=[...g.attributes.normal.array],x=[...g.index.array];const c=new T.BufferGeometry();c.setAttribute('position',new T.Float32BufferAttribute([...p,...p.map((v,i)=>i%3===1?v:v*.94)],3));c.setAttribute('normal',new T.Float32BufferAttribute([...m,...m.map(v=>-v)],3));for(let i=0,L=x.length;i<L;i+=3)x.push(x[i]+n,x[i+2]+n,x[i+1]+n);c.setIndex(x);return c}),[0,.585,-.06],[.1,0,0],[HW*1.04,.9,.3],s.cape||dark(out,.7),0,v=>mix('hips','chest',(v.y-.35)/.45));
 if(o.collar)for(const x of[-1,1])H(SPH(10,6),[x*.42,-.02,-.2],[0,x*-.5,x*-.5],[.12,.42,.34],o.collar);
 if(o.chestLight)Ch(SPH(8,6),[0,.12,.32],null,[.075,.075,.05],o.chestLight,2);
 if(s.scarf){for(let k=0;k<3;k++)Ch(TOR(.27,.075,5,14),[0,.24+k*.05,.02],[PI/2,0,0],null,s.scarf[k%2]);for(let k=0;k<4;k++)Ch(BOX(.13,.09,.05),[.12,.16-k*.09,.33],null,null,s.scarf[k%2])}
 if(s.fur)for(let k=0;k<10;k++){const a=k/10*PI*2;Ch(BLOB(.7),[Math.cos(a)*.36,.27,Math.sin(a)*.25],[0,-a,0],[.16,.15,.14],k%2?s.fur:dark(s.fur,1.15))}
 if(s.back==='jet'){for(const x of[-1,1])Ch(CYL(.09,.12,.42),[x*.14,.1,-.36],null,null,s.jet||'#6a7078',1)}
 if(o.pauldron)for(const x of[-1,1])Ch(SPH(10,7),[x*.36,.22,0],null,[.2,.17,.22],o.pauldron,1);
 // ---- weapons
 const pr=(o.prop!==undefined?o.prop:s.prop),pc=s.propCol,ST='#a4abb4',WD='#6a452c',GR='#33363e',knight=(n,b,f)=>part(P,'Knight',q=>q===n,f||(v=>v.c===11?[pc||ST,1]:[WD,0]));
 if(pr==='sword'||pr==='shield'&&o.sword)knight(o.big?'2H_Sword':'1H_Sword','handslotr');
 if(pr==='swords'){knight('1H_Sword','handslotr');knight('1H_Sword_Offhand','handslotl')}
 if(pr==='shield'||o.shield){const c=o.shield||[ST,WD];knight(o.shieldShape||'Round_Shield','handslotl',v=>v.c===11?[c[0],1]:v.c===13?[c[1],1]:[c[2]||WD,0])}
 if(pr==='axe')part(P,'Barbarian',q=>q==='2H_Axe',v=>v.c===11||v.c===16?[ST,1]:v.c===18?[pc||'#6a2a22',0]:[WD,0]);
 if(pr==='axe1')part(P,'Barbarian',q=>q==='1H_Axe',v=>v.c===11?[ST,1]:[WD,0]);
 if(pr==='knife'||s.knife&&o.prop===undefined)part(P,'Rogue',q=>q==='Knife',v=>v.c===11?[ST,1]:[GR,0]);
 if(pr==='staff'&&s.propCol&&s.species!=='human'){Rh(CYL(.05,.05,2,8),[0,.25,0],null,null,'#3a2026',1);for(const y of[-.62,1.12])Rh(CYL(.066,.066,.28,8),[0,y,0],null,null,s.propCol,1)}else if(pr==='staff'&&s.moon){const t=1.38,at=y=>[-y*Math.sin(t),y*Math.cos(t),0];Rh(CYL(.035,.045,2.1,7),at(.3),[0,0,t],null,'#3a3038');Rh(shape('moon'+LO,()=>new T.TorusGeometry(.27,.065,6,LO?14:24,PI*1.5).rotateZ(PI*.75).rotateY(PI/2)),at(1.72),[0,0,t],null,s.propCol||'#8d95a2',1);Rh(SPH(10,8),at(1.36),null,[.11,.11,.11],s.moon,2)}else if(pr==='staff'||pr==='cobra'){Rh(CYL(.035,.045,2,7),[0,.25,0],null,null,pr==='cobra'?'#c99a2e':s.staffCol||WD,pr==='cobra'?1:0);if(pr==='cobra'){Rh(SPH(9,7),[0,1.24,.02],null,[.2,.16,.09],'#c99a2e',1);Rh(SPH(8,6),[0,1.4,.07],[.4,0,0],[.09,.1,.13],'#e0b84a',1);for(const x of[-1,1])Rh(SPH(6,4),[x*.05,1.43,.16],null,[.025,.03,.02],'#ff3a3a',2)}else{Rh(SPH(10,8),[0,1.32,0],null,[.11,.13,.11],o.gem||'#eaf4ff',2);Rh(TOR(.16,.03,5,12),[0,1.32,0],null,null,s.staffCol||WD)}}
 if(pr==='wand')Rh(CYL(.012,.03,.62,6),[0,.36,0],null,null,'#7a4a2c');
 if(pr==='hammer'){Rh(CYL(.035,.04,.7),[0,.25,0],null,null,'#5a3e26');Rh(BOX(.46,.28,.28),[0,.68,0],null,null,'#9aa2ac',1);for(const x of[-1,1])Rh(BOX(.05,.32,.32),[x*.2,.68,0],null,null,'#7c848e',1)}
 if(pr==='saber'||pr==='saber2'){const c=dark(s.saber||'#58b8ff',.62),L=pr==='saber2'?1:1.15;Rh(CYL(.035,.035,pr==='saber2'?.5:.28),[0,0,0],null,null,'#8a929e',1);Rh(CAP(.04,L),[0,(pr==='saber2'?.28:.18)+L/2,0],null,null,c,2);if(pr==='saber2')Rh(CAP(.04,L),[0,-.28-L/2,0],null,null,c,2)}
 if(pr==='gun'){const c=o.gunCol||GR;Rh(BOX(.1,.2,.12),[0,-.02,-.02],[.2,0,0],null,c,1);Rh(BOX(.12,.15,o.pistol?.42:.95),[0,.12,o.pistol?.14:.2],null,null,c,1);Rh(CYL(.035,.035,o.pistol?.2:.4),[0,.13,o.pistol?.42:.82],[PI/2,0,0],null,dark(c,1.6),1);if(!o.pistol)Rh(BOX(.07,.08,.3),[0,.24,.1],null,null,dark(c,1.4),1)}
 if(pr==='raycannon'){const c=pc||'#5a6478',g=s.saber||'#5dffe0',R=[PI/2,0,0];Rh(BOX(.1,.24,.13),[0,-.02,-.02],[.2,0,0],null,dark(c,.6),1);Rh(BLOB(.5),[0,.2,-.05],null,[.15,.17,.5],c,1);Rh(BOX(.14,.3,.4),[0,.14,-.66],null,null,dark(c,.7),1);Rh(CYL(.06,.06,.5,10),[0,.43,0],R,null,dark(c,.7),1);Rh(CYL(.11,.11,.85,12),[0,.2,.8],R,null,dark(c,1.25),1);for(const z of[.55,.78,1.01])Rh(TOR(.15,.045,6,16),[0,.2,z],null,null,g,2);Rh(CYL(.25,.13,.3,14),[0,.2,1.33],R,null,c,1);Rh(CYL(.19,.19,.04,14),[0,.2,1.48],R,null,g,2)}
 if(pr==='cannon'){Rh(CYL(.2,.17,.62,12),[0,0,.02],[0,0,0],null,o.gunCol||'#3f8a5a',1);Rh(TOR(.17,.045,5,14),[0,.32,.02],[PI/2,0,0],null,'#d8dde2',1)}
 if(pr==='bow'){const g=new T.TorusGeometry(.72,.028,5,18,PI*.95);Lh(g,[0,0,-.38],[0,-PI/2,PI*.025-PI/2],[1,1,1],WD);Lh(CYL(.006,.006,1.4,4),[0,0,-.36],null,null,'#e8e0d0');Ch(CYL(.1,.08,.55,8),[-.12,.12,-.34],[0,0,.4],null,WD);for(const x of[0,.05,-.05])Ch(CONE(.04,.14,4),[-.25+x,.42,-.34],null,null,'#d8e8d0')}
 if(pr==='spear'||pr==='trident'){const c=pc||(pr==='trident'?'#e0b84a':ST);Rh(CYL(.03,.03,2.3,7),[0,.3,0],null,null,pr==='trident'?c:WD,pr==='trident'?1:0);if(pr==='spear')Rh(CONE(.075,.38,4),[0,1.6,0],null,[1,1,.45],c,1);else{Rh(BOX(.42,.06,.06),[0,1.42,0],null,null,c,1);for(const x of[-1,0,1])Rh(CONE(.045,x?.36:.48,5),[x*.19,1.6+(x?0:.06),0],null,null,c,1)}}
 if(pr==='club'){const c=pc||WD;Rh(CYL(o.mace?.05:.12,.05,1.0),[0,.42,0],null,null,c,o.mace?1:0);if(o.mace){Rh(SPH(10,8),[0,1.05,0],null,[.2,.24,.2],c,1);for(let k=0;k<6;k++){const a=k/6*PI*2;Rh(CONE(.07,.3,4),[Math.cos(a)*.22,1.08,Math.sin(a)*.22],[Math.sin(a)*1.2,0,-Math.cos(a)*1.2],null,c,1)}}}
 if(pr==='whip')for(const[r,y]of[[.2,-.16],[.17,-.13]])Rh(TOR(r,.022,5,18),[0,y,.08],[0,PI/2,0],null,'#ffd25a',2);
 if(s.claws)for(const b of['handslotr','handslotl'])for(const x of[-1,0,1])add(P,b,plush?CONE(.035,.2,4):CONE(.022,.6,4),[x*.075,plush?.12:.32,.02],null,null,plush?'#f2eee0':'#cfd6de',plush?0:1);
 if(pr==='psi')for(const f of[Rh,Lh])f(FLAT('psi',[[-.05,0],[.05,0],[.045,.62],[0,.85],[-.045,.62]],.04),[0,.1,0],[0,PI/2,0],null,'#6fe8ff',2);
 if(pr==='broom'){Rh(CYL(.04,.04,1.9,7),[0,.35,0],null,null,'#7a4a28');Rh(CYL(.07,.19,.55,8),[0,-.82,0],null,null,s.propCol||'#c8a05a');Rh(TOR(.09,.03,5,10),[0,-.58,0],[PI/2,0,0],null,'#4a3222')}
 if(pr==='guitar'){const g=s.propCol||'#c8763a';Rh(BLOB(.5),[0,-.18,.05],null,[.14,.52,.5],g,1);Rh(BLOB(.5),[0,.14,.05],null,[.13,.4,.38],g,1);Rh(CYL(.08,.08,.02,12),[.075,-.02,.05],[0,0,PI/2],null,'#1c1c24');Rh(BOX(.05,.8,.07),[0,.66,.05],null,null,'#4a3222');Rh(BOX(.06,.18,.13),[0,1.12,.05],null,null,g)}
 if(pr==='trumpet'){const g=s.propCol||'#e0b82e',R=[PI/2,0,0];Rh(CYL(.03,.03,.8,7),[0,.1,.15],R,null,g,1);Rh(BOX(.06,.16,.24),[0,.06,.1],null,null,g,1);Rh(CYL(.16,.035,.26,12),[0,.1,.62],R,null,g,1)}
 if(pr==='sax'){const g=s.propCol||'#e0b82e';Rh(CYL(.045,.07,.75,8),[0,.1,0],null,null,g,1);Rh(CYL(.03,.04,.2,7),[0,.5,-.07],[-1,0,0],null,g,1);Rh(BLOB(.5),[0,-.3,.09],null,[.16,.17,.3],g,1);Rh(CYL(.15,.07,.34,12),[0,-.1,.22],[.25,0,0],null,g,1)}
 if(pr==='fish'){const g=s.propCol||'#7fb0c8';Rh(BLOB(.5),[0,.25,0],null,[.14,.62,.3],g,1);Rh(CYL(.02,.17,.2,4),[0,-.12,0],null,[.4,1,1],g,1);for(const x of[-.06,.06])Rh(BLOB(1),[x,.43,.05],null,[.035,.035,.035],'#f4f4f4')}
 if(pr==='harp'){const g=s.propCol||'#e0b82e',bar=(x0,y0,x1,y1,r,col,m)=>Rh(CYL(1,1,1,6),[0,(y0+y1)/2,(x0+x1)/2],[Math.atan2(x1-x0,y1-y0),0,0],[r,Math.hypot(x1-x0,y1-y0),r],col,m);bar(-.1,-.35,-.1,.6,.05,g,1);bar(-.1,.6,.2,.68,.05,g,1);bar(.2,.68,.48,.48,.05,g,1);bar(.48,.48,-.1,-.35,.06,g,1);for(const[q,a,b]of[[0,.6,-.18],[.12,.62,-.02],[.24,.6,.14],[.36,.52,.3]])bar(q,a,q,b,.01,'#f4f4f4',1)}
 if(pr==='scythe'){Rh(CYL(.035,.035,2.2,7),[0,.3,0],null,null,'#5a4030');Rh(FLAT('scythe',[[0,.12],[-.35,.16],[-.7,.02],[-.98,-.3],[-.7,-.12],[-.35,-.04],[0,-.04]],.04),[0,1.32,0],[0,PI/2,0],null,'#d8dee8',1)}
 if(pr==='balloon'){Rh(CYL(.01,.01,1.1,4),[0,.55,0],null,null,'#f0f0f0');Rh(SPH(14,10),[0,1.4,0],null,[.3,.36,.3],'#d8262c')}
 if(o.glowFists)for(const b of['handslotr','handslotl'])add(P,b,SPH(9,7),[0,.02,.0],null,[.155,.155,.155],dark(o.glowFists,.6),2);
 if(o.flag){const pole=CYL(.03,.03,2.6,5);Ch(pole,[-.16,1,-.3],null,null,'#604630');Ch(CONE(.07,.2,5),[-.16,2.38,-.3],null,null,'#d6aa50',1);const f=new T.PlaneGeometry(.8,.95,4,4),p=f.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin((x+.4)*5)*.06);if(y<-.4)p.setY(i,y-(.22-Math.abs(x)*.5))}for(const k of[1,-1]){if(k<0){const ix=f.index.array;for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]]}f.computeVertexNormals();Ch(f,[.26,1.78,-.3],null,null,v=>v.y>.1?o.flag[1]:o.flag[0])}}
 return finish(P);
 function ears(e){const b=dark(skin,.8),pink=dark(skin,1.3);
  if(e==='side')for(const x of[-1,1]){H(SPH(12,8),[x*.6,.52,-.02],null,[.2,.22,.1],skin);H(SPH(10,7),[x*.62,.52,.06],null,[.12,.14,.06],s.earTip||pink)}
  if(e==='round')for(const x of[-1,1]){H(SPH(12,8),[x*.42,.97,-.04],null,[.2,.2,.1],skin);H(SPH(10,7),[x*.42,.97,.04],null,[.12,.12,.06],pink)}
  if(/^(pointy|cat|pointed)$/.test(e)){if(plush||e!=='pointed')for(const x of[-1,1]){H(CONE(.17,.44,4),[x*.34,1.13,-.03],[0,PI/4,x*-.28],[1,1,.6],skin);H(CONE(.1,.28,4),[x*.33,1.1,.05],[0,PI/4,x*-.28],[1,1,.5],pink)}else for(const x of[-1,1])H(CONE(.09,.3,5),[x*.62,.52,-.04],[0,0,x*-.9],[1,1,.5],skin)}
  if(e==='tallcat')for(const x of[-1,1]){H(CONE(.17,.85,5),[x*.38,1.3,-.03],[0,0,x*-.24],[1,1,.45],skin);H(CONE(.1,.6,5),[x*.375,1.25,.045],[0,0,x*-.24],[1,1,.4],s.earTip||pink)}
  if(e==='long')for(const x of[-1,1]){H(SPH(10,10),[x*.22,1.38,-.06],[-.1,0,x*-.16],[.12,.46,.08],v=>s.earTip&&v.y>.42?s.earTip:skin);if(!s.earTip)H(SPH(9,8),[x*.22,1.36,.0],[-.1,0,x*-.16],[.065,.34,.05],pink)}
  if(e==='floppy')for(const x of[-1,1])H(SPH(10,8),[x*.58,.42,-.02],[0,0,x*.22],[.09,.34,.17],s.earTip||b);
  if(e==='bigfloppy')for(const x of[-1,1])H(SPH(12,9),[x*.76,.5,-.08],[0,x*.35,x*.12],[.34,.44,.06],b);
  if(e==='antenna')for(const x of robo?[0]:[-1,1]){H(CYL(.022,.022,.36,5),[x*.2,1.14,0],[0,0,x*-.25],null,dark(skin,.6));H(SPH(8,6),[x*.25,1.34,0],null,[.075,.075,.075],robo?'#ff6a5a':dark(skin,1.2),robo?2:0)}
  if(e==='fin')for(const x of[-1,1])H(FLAT('fin',[[0,.2],[.34,.3],[.2,.08],[.36,-.02],[.18,-.1],[.24,-.28],[0,-.16]],.05),[x*.5,.5,-.05],[0,x*.5,0],[x,1,1],skin===TOY?'#4aa8d8':dark(skin,.8));
  if(e==='horns'&&plush)for(const x of[-1,1]){H(CONE(.1,.34,6),[x*.34,1.02,.02],[.1,0,x*-.6],null,s.hornCol||'#e6dcc0');H(CONE(.066,.32,6),[x*.47,1.22,.02],[.1,0,x*.05],null,s.hornCol||'#e6dcc0')}
  if(e==='trumpet')for(const x of[-1,1]){H(CYL(.09,.05,.22,8),[x*.56,.84,-.02],[0,0,x*-.9],null,skin);H(CYL(.06,.06,.03,8),[x*.655,.915,-.02],[0,0,x*-.9],null,dark(skin,.5))}
  if(e==='stalks')for(const[x,y,r]of[[.3,1.42,.12],[-.3,1.42,.12],[.78,1.25,.2],[-.78,1.25,.2]]){const X=x*.5,Y=.9,L=Math.hypot(x-X,y-Y);H(CYL(.05,.07,L,6),[(x+X)/2,(y+Y)/2,.1],[0,0,-Math.atan2(x-X,y-Y)],null,skin);H(SPH(12,9),[x,y,.12],null,[r,r,r],s.eyes||'#f08a2a');H(SPH(8,6),[x,y,.12+r*.85],null,[r*.42,r*.42,r*.25],'#16161c')}
  if(e==='frog')for(const x of[-1,1]){H(SPH(12,9),[x*.26,.99,.12],null,[.19,.19,.19],skin);H(SPH(11,8),[x*.26,1.01,.2],null,[.15,.15,.13],'#fbfbf4');H(SPH(7,5),[x*.25,1.01,.325],null,[.055,.07,.03],'#16161c')}
  }
 // what grows from the body: wings, tail, shell, tentacles, a second pair of arms, a badge on the chest
 function extras(){
  // ride=hoverbike: see the same bike in ../avatars.js. It hangs from the hips, nose forward.
  if(s.ride){const c=s.rideCol||'#e0b02e',t=s.rideTrim||'#3a3f4c',g=s.rideGlow||'#5dffe0',B=(geo,p,r,z,col,m=0)=>wrap(P,geo,p,r,z,col,m,()=>[['hips',1]]),R=[PI/2,0,0];
   B(BLOB(.6),[0,.24,-.05],null,[.2,.15,1.05],c);B(BLOB(.6),[0,.34,.85],[.42,0,0],[.25,.19,.5],c);B(CONE(.22,.6,8),[0,.2,1.48],[PI/2+.1,0,0],[1,1,.6],c);B(BLOB(.6),[0,.4,-.3],null,[.19,.07,.45],t);
   B(CYL(.2,.24,.42,12),[0,.28,-1.05],R,null,'#8d95a2',1);B(CYL(.17,.17,.04,12),[0,.28,-1.28],R,null,'#ff8a2a',2);B(CONE(.14,.55,8),[0,.28,-1.55],[-PI/2,0,0],null,'#ffb04a',2);
   B(BOX(.05,.5,.36),[0,.62,-.98],[-.45,0,0],null,t);B(BLOB(.7),[0,.6,.92],[-.6,0,0],[.2,.24,.04],g,1);B(SPH(10,8),[0,.26,1.42],null,[.1,.09,.1],g,2);
   B(CYL(.03,.03,.8,8),[0,.62,.62],[0,0,PI/2],null,'#8d95a2',1);B(CYL(.03,.03,.34,8),[0,.5,.7],[.5,0,0],null,'#8d95a2',1);
   for(const z of[-.72,.82]){B(SPH(14,8),[0,.07,z],null,[.42,.09,.3],t);B(CYL(.3,.26,.04,14),[0,-.01,z],null,null,g,2)}}
  // A dragon's wings: skin between three long finger bones.
  if(drake&&s.back==='wings'||s.back==='batwings'){const w=s.wing||dark(skin,.78),z=s.soft?.75:1.15;for(const x of[-1,1]){Ch(FLAT('dwing',[[0,.1],[.35,.72],[.72,1.1],[1.25,.95],[1.6,.42],[1.32,.42],[1.42,-.05],[1.06,.1],[.98,-.34],[.62,-.12],[.4,-.5],[0,-.22]],.05),[x*.1,.16,-.34],[0,x*.24,0],[x*z,z,1],w);for(const[bx,by]of[[1.42,-.05],[.98,-.34],[.4,-.5]]){const dx=bx-.72,dy=by-1.1,L=Math.hypot(dx,dy);Ch(CYL(.018,.035,L,5),[x*(.1+z*(.72+dx/2)),.16+z*(1.1+dy/2),-.34-.24*z*(.72+dx/2)+.03],[0,0,x*(Math.atan2(dx,-dy))],[1,z,1],dark(w,.65))}Ch(CONE(.05,.24,5),[x*(.1+.72*z),.2+1.18*z,-.34-.17*z],null,null,'#e8e0c8')}}
  else if(s.back==='wings'||s.wings){const w=s.wing||(skin===TOY?'#ece6d6':dark(skin,.86));for(const x of[-1,1]){Ch(FLAT('wing',[[0,.1],[.3,.62],[.95,.86],[1.2,.6],[1.02,.4],[1.06,.12],[.78,.08],[.74,-.2],[.48,-.16],[.36,-.42],[0,-.2]],.05),[x*.1,.12,-.33],[0,x*.22,0],[x,1,1],w)}}
  // A serpent's body: a thick coil that lies on the ground round the figure, thinner towards the tail. A seahorse's curls in under it.
  if(coil){const n=LO?14:26,at=u=>{if(horse){if(u<.45){const q=u/.45;return[0,-.04-.3*Math.sin(q*PI/2),-.02+.3*q*q]}const q=(u-.45)/.55,a=q*5.2,r=.19*(1-q*.6);return[0,-.15-Math.cos(a)*r,.3+Math.sin(a)*r]}const a=-.5+u*5.4,r=.34+.62*u;return[Math.sin(a)*r*.95,-.22-.02*u+(u>.86?(u-.86)*3.2:0),-.12-Math.cos(a)*r*.8+.1]},wd=u=>horse?.25*(1-u)**1.5+.05:.25*(1-u*u*.8);
   for(let k=0;k<=n;k++){const u=k/n,[x,y,z]=at(u),w=wd(u);Hi(SPH(9,7),[x,y,z],null,[w,w,w],k%2?skin:dark(skin,.94));const m=horse?0:s.mane||s.dorsal;if(m&&k%2&&k<n)Hi(CONE(.09,.3*(1-u*.5),4),[x,y+w+.05,z],null,[.6,1,1],m)}
   const[ex,ey,ez]=at(1);if(s.tuft||s.mane)for(const a of[-.6,0,.6])Hi(CONE(.09,.42,5),[ex+Math.sin(a)*.15,ey+.2,ez],[0,0,-a],null,s.tuft||s.mane);if(s.orb){const[a,b,c]=at(.92);Hi(SPH(10,8),[a,b+.12,c],null,[.12,.12,.12],s.orb,1);Ch(SPH(10,8),[0,.2,.3],null,[.11,.11,.09],s.orb,1)}
   if(horse)Ch(FLAT('hfin',[[0,.3],[-.5,.42],[-.4,.18],[-.62,.02],[-.4,-.08],[-.48,-.32],[0,-.25]],.05),[0,0,-.22],[0,-PI/2,0],[1,1,1],s.dorsal||s.belly||skin)}
  const many=drake&&!coil&&s.tentacles>1?s.tentacles:0;
  if(reptile&&!many){for(let k=0;k<9;k++){const u=k/8,r=.3*(1-u)+.05,z=-.25-1.35*u,y=.02-.2*Math.sin(u*PI*.8)+.34*Math.max(0,u-.6);Hi(SPH(10,8),[.22*u*u,y,z],null,[r,r,r*1.15],dark(skin,.95));if(s.dorsal&&k&&k<8)Hi(CONE(.12,.42*(1-u)+.12,4),[.22*u*u,y+r+.04,z],[-.5,0,0],[.5,1,1],s.dorsal,1)}}
  if(drake&&!coil&&!many){if(s.tailFire){Hi(SPH(9,7),[.22,.34,-1.68],null,[.17,.26,.17],s.tailFire,2);Hi(CONE(.13,.4,7),[.22,.64,-1.68],null,null,'#ffd45a',2)}else if(!s.soft)Hi(CONE(.17,.42,4),[.24,.36,-1.72],[-1.1,0,0],[1,1,.35],s.dorsal||dark(skin,.7))}
  // A stiff tapering tail with bands (XLR8), or one that ends in a blade (Stinkfly).
  const stiff=(s.tailBands||s.stinger)&&!reptile&&!coil;
  if(stiff){for(let k=0;k<9;k++){const u=k/8,r=.17*(1-u)+.045;Hi(SPH(9,7),[0,.05+.5*u*u,-.22-1.1*u],null,[r,r,r*1.35],s.tailBands&&k%2?s.tailBands:skin)}if(s.stinger)Hi(CONE(.13,.6,4),[0,.86,-1.38],[-.35,0,0],[.4,1,1],s.stinger,1)}
  if(s.back==='insect')for(const x of[-1,1])for(const[a,L]of[[.55,1.25],[-.2,1.05]])Ch(SPH(14,8),[x*(.12+Math.cos(a)*L*.5),.16+Math.sin(a)*L*.5,-.36],[0,x*.22,x*a],[L*.52,.2,.025],s.wing||'#dff0c8',1);
  if(s.starry&&!LO)for(const[b,p]of[['upperarml',0],['upperarmr',0],['lowerarml',0],['lowerarmr',0]])add(P,b,SPH(5,4),[.02,.14,.14],null,[.028,.028,.028],s.starry,2);
  if(s.starry&&!LO)for(let k=0;k<14;k++){const a=.9+k/13*4.5,y=-.1-.5*((k*7)%5)/5;Ch(SPH(5,4),[Math.sin(a)*(HW+.01),.2+y,Math.cos(a)*.3],null,[.03,.03,.03],s.starry,2)}
  if(s.watch){add(P,'handslotl',CYL(.16,.16,.13,12),[0,-.13,-.02],null,null,'#23262c',1);add(P,'handslotl',CYL(.1,.1,.08,12),[0,-.13,.15],[PI/2,0,0],null,'#8d95a2',1);add(P,'handslotl',CYL(.062,.062,.1,10),[0,-.13,.16],[PI/2,0,0],null,s.watch,2)}
  if(s.tail&&!stiff&&!reptile&&!coil)Hi(shape('tail',()=>new T.TubeGeometry(new T.CatmullRomCurve3([[0,.08,-.2],[.05,-.04,-.5],[.14,.08,-.82],[.16,.42,-.95],[.06,.66,-.86]].map(p=>new T.Vector3(...p))),10,.062,6)),[0,0,0],null,null,dark(skin,.95));if(s.tail&&!stiff&&!reptile&&!coil)Hi(SPH(8,6),[.06,.68,-.85],null,[.09,.12,.09],s.earTip||dark(skin,.8));
  if(s.tails)for(let k=0;k<s.tails;k++){const a=s.tails>1?(k/(s.tails-1)-.5)*2.7:0,L=1.6-.35*Math.abs(a)/1.35,x=Math.sin(a),y=Math.cos(a);Hi(SPH(8,8),[x*L*.5,.1+y*L*.5,-.42],[.25,0,-a],[.15,L*.56,.13],k%2?dark(skin,.9):skin);Hi(CONE(.11,.34,7),[x*L*1.02,.1+y*L*1.02,-.55],[.25,0,-a],null,s.earTip||dark(skin,.6))}
  if(s.dorsal&&!coil){const q=drake?.55:1;for(const[y,z,h]of[[.38,-.36,.75],[.04,-.44,.95],[-.3,-.4,.7]])for(const x of[-.17,0,.17])Ch(CONE(.2*q,h*q*(x?.7:1),4),[x,y,z-.14],[-.75,0,-x*2.2],[1,1,.4],s.dorsal,1);H(CONE(.2,.62,4),[0,1,-.4],[-.6,0,0],[q,q,.4],s.dorsal,1)}
  // Long tentacles that lie on the ground round a dragon's body and curl up at the tips: tentacles=<how many>.
  for(let k=0;k<many;k++){const a=k/many*PI*2+.2,z=k%2?1:1.25;Hi(shape('tentL'+LO,()=>{const n=LO?6:12,r=LO?5:7,g=new T.TubeGeometry(new T.CatmullRomCurve3([[.1,.12,0],[.3,-.12,.05],[.55,-.27,-.05],[.9,-.3,.1],[1.2,-.2,-.04],[1.36,.08,.06]].map(p=>new T.Vector3(...p))),n,.14,r),p=g.attributes.position,q=g.parameters.path;
   for(let i=0;i<=n;i++){const c=q.getPointAt(i/n),w=1-.75*i/n;for(let j=0;j<=r;j++){const m=i*(r+1)+j;p.setXYZ(m,c.x+(p.getX(m)-c.x)*w,c.y+(p.getY(m)-c.y)*w,c.z+(p.getZ(m)-c.z)*w)}}g.computeVertexNormals();return g}),[0,0,0],[0,a,0],[z,1,z],k%2?dark(skin,.84):skin)}
  if(s.tentacles&&!many)for(let k=0;k<7;k++){const a=k/7*PI*2;Hi(shape('tent'+LO,()=>new T.TubeGeometry(new T.CatmullRomCurve3([[.12,.1,0],[.24,-.12,0],[.32,-.28,0],[.52,-.35,0],[.66,-.27,0]].map(p=>new T.Vector3(...p))),LO?6:10,.085,6)),[0,0,0],[0,a+.2,0],null,k%2?dark(skin,.88):skin)}
  if(s.shell){const sh=s.shell>1?1.6:1;Ch(SPH(16,12),[0,-.18,-.24-(sh-1)*.22],null,[.44*sh,.5*sh,.27*sh],s.shellCol||dark(skin,.55));Ch(TOR(.42,.05,5,20),[0,-.18,-.14-(sh-1)*.22],null,[sh,1.12*sh,1],dark(skin,.8))}
  if(s.arms4>1)for(const x of[-1,1]){Ch(CAP(.12,.34),[x*(HW+.2),-.22,.12],[.45,0,x*.95],null,sleeve);Ch(SPH(9,7),[x*(HW+.45),-.42,.25],null,[.15,.15,.15],s.gloves||skin)}
  else if(s.arms4)for(const x of[-1,1]){const c=plush||bare?skin:sleeve;Ch(CAP(.08,.26),[x*.42,-.16,.06],[.5,0,x*.75],null,c);Ch(SPH(8,6),[x*.55,-.31,.16],null,[.1,.1,.1],s.gloves||skin)}
  if(s.comb)for(let k=0;k<4;k++)H(SPH(7,5),[0,1.08+Math.sin(k*1.1)*.06,.26-k*.17],null,[.06,.14,.11],'#d63a34');
  if(s.horn)H(CONE(.13,.85,9),[0,1.28,.08],[-.22,0,0],null,s.hornCol||s.helm||'#e6dcc0');
  if(s.ruff)for(const x of[-1,1])for(const[a,l]of[[-.12,.42],[.28,.5],[.68,.46],[1.05,.36]])Ch(CONE(.13,l+.25,5),[x*(.28+Math.cos(a)*l*.55),.24+Math.sin(a)*l*.5,-.1],[0,0,x*(a-PI/2)],[1,1,.45],s.ruff);
  if(s.shoulders)for(const x of[-1,1]){Ch(SPH(10,7),[x*.36,.2,0],null,[.17,.12,.17],s.shoulders);Ch(CONE(.1,.42,7),[x*.52,.36,0],[0,0,-x*.75],null,s.shoulders)}
  if(s.spikes&&!horse)for(let k=0;k<7;k++){const a=(k/6-.5)*2.5;H(CONE(.07,.42,5),[Math.sin(a)*.46,.9+Math.cos(a)*.22,-.05],[0,0,-a*.7],null,s.helm||'#e6dcc0')}
 }}
// sensible defaults for what the plain description leaves open: which base body, a glow in the hands, one-handed or two-handed gun
// Extra heads (heads=2, 3 or 6): the same list as in ../avatars.js.
const HEADS={2:[[43,2,21]],3:[[-36,9,18],[36,9,18]],6:[[-37,12,15],[37,12,15],[-24,-30,14],[24,-30,14],[0,-40,13]]};
export const U=.024,torsoWidth=s=>Math.min(.44,15*U*Math.max(.8,Math.min(1.5,s.bulk||1)));
// The front of the figure as the game draws it in 2D: head on the right half, body on the left. draw = avatars.js draw().
export function front(s,draw){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),q={skin:TOY,face:'plain',ears:'none',bulk:1,...s,height:1.12,back:null,prop:null,tail:0,shell:0,tentacles:0,heads:0,lure:null,flat:1,arms4:0,comb:0,spikes:0,horn:0,ghostly:0,shoulders:null,ruff:null,gown:0,bell:0,top:null,crest:null,twin:null,claws:0};
 const half=(x,o,f)=>{g.save();g.beginPath();g.rect(x,0,256,256);g.clip();f();draw(g,o,0,0,100,{bust:x>0});g.restore()};
 // 64 x 64 units each: the body from y -4 to 60, the head from -54 to 10 (a bust is drawn 21 lower)
 half(0,{...q,ride:null,prop:null,aura:null,face:'plain',headgear:null,hairStyle:'none',ears:'none',robe:s.gown?null:s.robe||null,...(s.gown?{legs:s.robe,boots:s.robe}:{})},()=>{g.translate(128,16+22.5*4);g.scale(4.6*torsoWidth(s)/(15*U*q.bulk),4.7);g.translate(0,-24)});
 half(256,{...q,cracks:s.horns==='prow'?0:q.cracks,ears:'none',eyes:/^(dragon|seahorse)$/.test(s.face)?null:s.eyes,face:/^(dragon|seahorse)$/.test(s.face)?'none':s.face==='lizard'?'angry':s.face==='turtle'?'plain':q.face,aura:s.aura==='psychic'?'psychic':null,headgear:/halo|dome/.test(s.headgear||'')?null:s.headgear},()=>{g.translate(384,216-84);g.scale(4,4)});return c}
export function auto(s){const o={},hg=s.headgear||'',p=s.prop||'';
 if(s.species==='human'&&!s.bare){o.kind=s.ghostly||/^(staff|wand|cobra)$/.test(p)||hg==='wizard'||hg==='hood'&&/saber|^$/.test(p)||s.face==='longbeard'&&s.height>.85||hg==='turban'?'robe':/helmet/.test(hg)||s.bulk>1.18||/axe|hammer|shield|club|spear/.test(p)?'suit':'slim';
  if(/helmet/.test(hg))o.metal=1;if(p==='gun'&&hg!=='helmet')o.pistol=1}
 if(s.aura&&GLOW[s.aura]&&/staff/.test(p)&&!s.moon)o.gem=GLOW[s.aura];if(s.wings)o.wings=1;return o}
