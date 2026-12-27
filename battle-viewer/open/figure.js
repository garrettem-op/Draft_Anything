// Dresses one figure from the game's own plain description of a character (battle-viewer/avatars.js `spec`): colours, headgear, cape, prop, build.
// Bodies are recoloured pieces of the CC0 KayKit adventurers (data/parts.json); everything else is built from simple shapes.
import * as T from 'three';
const rgb=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]};
const dark=(h,k)=>'#'+rgb(h).map(x=>Math.min(255,x*k|0).toString(16).padStart(2,0)).join('');
const lift=h=>{const c=rgb(h),s=c[0]+c[1]+c[2];return s<120?'#'+c.map(x=>Math.min(255,x+16|0).toString(16).padStart(2,0)).join(''):h};
export const TOY='#efc06a';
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
// kind: suit (knight), slim (rogue), robe (mage), brawn (barbarian)
export function figure(s,o={}){LO=!!o.lo;const P=Z(),H=(...a)=>add(P,'head',...a),Rh=(...a)=>add(P,'handslotr',...a),Lh=(...a)=>add(P,'handslotl',...a),Ch=(...a)=>add(P,'chest',...a),Hi=(...a)=>add(P,'hips',...a),PI=Math.PI;
 const beast=s.species==='creature',robo=s.species==='robot',plush=beast||robo,skin=!s.skin||s.skin==='#f6cf57'?TOY:s.skin,fsk=s.face==='skull'?'#efeee6':skin,hg=s.headgear,out=s.outfit,helm=s.helm||out,hair=s.hair||'#4a3222',bare=s.bare,covered=!plush&&(hg==='helmet'||hg==='fullmask'||s.face==='metalmask');
 const kind=o.kind||(bare?'brawn':'suit'),model={suit:'Knight',slim:'Rogue',robe:'Mage',brawn:'Barbarian'}[kind];
 const legs=s.legs||(bare?out:kind==='robe'?dark(out,.7):dark(out,.72)),boots=s.boots||(bare?skin:'#4a3524'),gloves=s.gloves||(covered?out:null),sleeve=s.sleeveless||bare?skin:s.sleeves||out,belt=s.belt||(bare?dark(out,.7):'#5a3a26'),chest=s.chest||(bare?skin:out),metal=o.metal?1:0,torso=bare?skin:out;
 const BELT={Knight:[6,10],Barbarian:[3,10],Mage:[3,5,16,18],Rogue:[3,5]}[model],TRIM={Knight:[7,9],Barbarian:[7],Mage:[4],Rogue:[9]}[model];
 if(plush)body();else if(bare)bareBody();else part(P,model,n=>/_(Arm|Leg|Body)/.test(n)&&!(s.tentacles&&/_Leg/.test(n)),v=>{
  if(/_Arm/.test(v.name)){if(v.ax>.7)return[gloves||skin,gloves?metal:0];if(gloves&&v.ax>.52)return[gloves,metal];return[sleeve,sleeve===skin?0:metal]}
  if(/_Leg/.test(v.name))return v.y<.27?[boots,boots===skin?0:metal]:[legs,0];
  if(BELT.includes(v.c)&&v.y<.7)return[belt,v.c===3?1:0];
  if(model==='Barbarian'&&v.c===7)return bare||!s.fur?[s.shoulders||torso,0]:[s.fur,0];
  if(v.y<.5)return[kind==='robe'?out:legs,0];
  if(chest!==torso&&v.z>.08&&v.ax<.24&&v.y>.62&&v.y<1.16)return[chest,metal];
  if(TRIM.includes(v.c)&&s.trim)return[s.trim,1];
  return[torso,torso===skin?0:metal]});
 // animals, puppets, monsters and robots: a rounded toy body in their own colour
 function body(){const cloth=s.bare||out===skin?null:out,arm=s.sleeves||skin,leg=s.legs||skin,m=robo||metal?1:0,foot=s.boots||dark(skin,robo?.7:.78),belly=s.belly||dark(skin,1.2),tor=cloth||skin,fat=Math.max(0,(s.bulk||1)-1.1)*.5;
  part(P,robo?'Knight':'Barbarian',n=>/_Arm/.test(n)||!s.tentacles&&/_Leg/.test(n),v=>/_Arm/.test(v.name)?[v.ax>.7?s.gloves||(robo?dark(skin,.75):skin):arm,m]:[v.y<.27?foot:leg,m]);
  if(robo){Ch(BLOB(.5),[0,-.08,0],null,[.31,.33,.27],tor,1);Hi(BLOB(.6),[0,.12,0],null,[.25,.17,.21],dark(skin,.62),1);Ch(BLOB(.4),[0,.0,.24],null,[.15,.13,.05],s.belly||s.accent||dark(skin,.6),0);return}
  Ch(SPH(16,12),[0,-.06,0],null,[.31+fat*.4,.33,.27+fat*.4],tor);Hi(SPH(16,12),[0,.17,0],null,[.31+fat,.29,.27+fat],s.legs||tor);
  Ch(SPH(14,10),[0,-.24,.085+fat*.5],null,[.225+fat*.8,.33,.24+fat*.4],s.shell?s.belly||'#e8d49a':cloth?s.chest||dark(cloth,1.12):belly);if(s.belt)Hi(TOR(.29+fat,.035,5,20),[0,.22,0],[PI/2,0,0],[1,.92,1],s.belt)}
 // bare-chested fighters: broad shoulders, a waist, shorts or a kilt
 function bareBody(){part(P,'Barbarian',n=>/_Arm/.test(n)||!s.tentacles&&/_Leg/.test(n),v=>/_Arm/.test(v.name)?[v.ax>.7||gloves&&v.ax>.52?gloves||skin:sleeve,0]:[v.y<.27?boots:legs,0]);
  Ch(BLOB(.75),[0,.0,0],null,[.31,.22,.225],skin);Ch(SPH(14,10),[0,-.2,0],null,[.25,.3,.205],skin);for(const x of[-1,1])Ch(SPH(10,8),[x*.125,.02,.15],null,[.14,.12,.09],dark(skin,1.05));if(s.chest)Ch(BLOB(.6),[0,-.02,.06],null,[.2,.2,.21],s.chest);
  Hi(BLOB(.7),[0,.1,0],null,[.27,.15,.225],out);Hi(TOR(.265,.045,5,18),[0,.22,0],[PI/2,0,0],[1,.85,1],belt)}
 // ---- head: ovals for full masks and helmets, a real face for everybody else
 const eyes=(c,w,h,m=2,y=.42,z=.5)=>{for(const x of[-1,1])H(SPH(8,6),[x*.2,y,z],[0,x*.35,x*.16],[w,h,.07],c,m)};
 const shell=(c,m)=>H(SPH(20,14),[0,.5,0],null,[.56,.585,.555],c,m);
 if(covered){shell(helm,metal||hg==='helmet'?1:0);
  if(s.face==='metalmask'){H(SPH(20,8,0,PI*2,0,PI*.52),[0,.44,-.03],null,[.64,.68,.66],helm,1);H(CYL(.63,.78,.34,18),[0,.28,-.06],null,[1,1,.95],helm,1);eyes('#3a0a0a',.14,.09,0,.45,.55);for(let k=0;k<4;k++)H(BOX(.3-.02*k,.03,.05),[0,.12+k*.055,.54],null,null,'#9aa0aa',1);H(CONE(.12,.16,4),[0,.34,.58],null,null,'#2a2c34',1)}
  else if(hg==='helmet'){const vc=s.visor||'#bfe9ff',vs=s.visorShape||'wide';
   if(vs==='grill'){eyes(vc,.15,.12,0,.46,.5);for(let k=-2;k<3;k++)H(BOX(.03,.24-Math.abs(k)*.05,.05),[k*.065,.17,.52],null,null,'#aab2bc',1)}
   else if(vs==='eyes'){if(o.facePlate)H(SPH(16,10),[0,.4,.14],null,[.44,.46,.46],o.facePlate,1);eyes(o.eye||'#e8fbff',.13,.045,2,.44,o.facePlate?.55:.52)}
   else if(vs==='T'){H(BOX(.74,.13,.12),[0,.5,.5],null,null,vc,0);H(BOX(.13,.42,.12),[0,.27,.5],null,null,vc,0)}
   else if(vs==='dots')eyes(vc,.09,.09);else H(SPH(16,10),[0,.47,.13],null,[.47,.22,.47],vc,o.glowVisor?2:1);
   if(o.ridge)H(BOX(.12,.2,.85),[0,1.02,-.04],[-.05,0,0],null,o.ridge,1);if(s.crest)H(BOX(.09,.3,.9),[0,1.14,-.08],null,null,s.crest);if(o.spikes||s.spikes)for(let k=0;k<7;k++){const a=(k/6-.5)*2.5;H(CONE(.07,.5,5),[Math.sin(a)*.42,1.12+Math.cos(a)*.1,-.05],[0,0,-a*.42],null,helm,1)}}
  else{if(s.patch&&s.patch!==helm)eyes(s.patch,.2,.15,0,.42,.485);eyes(o.eye||'#ffffff',.14,.095,o.eyeGlow?2:0,.42,.51)}
  if(s.cowlEars)for(const x of[-1,1])H(CONE(.12,.3,5),[x*.32,1.03,-.02],[0,0,x*-.22],null,helm)}
 else{const bald=s.bald||s.hairStyle==='none'&&hg!=='cowl'||/fuzzy|mane|leaves|mohawk|afro/.test(s.hairStyle),H0=hg==='hood'?'Rogue_Hooded':bald||hg==='cowl'?'Barbarian':'Knight';
  if(plush)muzzle();else part(P,H0,n=>/_Head/.test(n),v=>v.c===2?['#16161c',0]:v.c===0?[fsk,0]:v.c===9?[helm,0]:v.c===1?(H0==='Rogue_Hooded'?[hair,0]:H0==='Barbarian'?null:(hg&&/wizard|cap|helmetopen|vizier/.test(hg)&&v.y>1.78)?[helm,0]:[hair,0]):[hair,0]);
  const hs=s.hairStyle;if(!plush&&H0==='Barbarian'){H(SPH(20,12,0,PI*2,0,PI*.56),[0,.6,-.03],null,[.5,.5,.485],hg==='cowl'?helm:fsk);H(SPH(16,10),[0,.2,.06],null,[.45,.27,.42],fsk);if(!/skull|grin|smile|fangs|ghost/.test(s.face))H(BOX(.22,.03,.05),[0,.17,.475],null,null,dark(fsk,.55))}
  if(!hg||/headband|tiara|halo|crown|dome/.test(hg)){extraHair(hs);if(plush&&/^(long|short|side|flat|braid)$/.test(hs))H(SPH(18,8,0,PI*2,0,PI*.45),[0,.56,-.05],[-.25,0,0],[.6,.56,.58],hair)}
  if(!bald&&hg!=='cowl'&&hg!=='hood'){
   if(hs==='long'||hs==='braid'){H(SPH(14,10),[0,.34,-.3],null,[.5,.62,.27],hair);H(SPH(10,8),[0,-.12,-.33],null,[.36,.36,.17],hair)}
   if(hs==='curly'&&!/helmetopen/.test(hg))for(let k=0;k<11;k++){const a=k/11*PI*2;H(SPH(7,5),[Math.cos(a)*.44,.72-(Math.sin(a)<0?.2:0),Math.sin(a)*.36-.12],null,[.2,.22,.2],hair)}
   if(hs==='curly'&&o.longCurls)for(let k=0;k<7;k++)H(SPH(7,5),[(k-3)*.15,.1-(k%2)*.12,-.34],null,[.18,.3,.16],hair);
   if(hs==='spiky')for(const[x,y,z,rx,rz,h]of[[0,1.15,.05,.25,0,.5],[.24,1.08,.05,.2,-.5,.5],[-.24,1.08,.05,.2,.5,.5],[.44,.85,-.02,0,-1.1,.5],[-.44,.85,-.02,0,1.1,.5],[0,1.05,-.3,-.8,0,.5],[.25,.95,-.34,-.9,-.5,.45],[-.25,.95,-.34,-.9,.5,.45],[.14,1,.38,1,-.2,.34],[-.16,.98,.38,1,.25,.34]])H(CONE(.2,h*(o.spike||1),5),[x,y,z],[rx,0,rz],null,hair);
   if(hs==='pigtails')for(const x of[-1,1]){H(SPH(8,6),[x*.6,.62,-.08],null,[.15,.15,.15],hair);H(CONE(.15,.55,6),[x*.72,.3,-.08],[PI,0,x*-.2],null,x<0?hair:s.hair2||hair)}
   if(hs==='buns')for(const x of[-1,1])H(SPH(10,7),[x*.58,.42,-.03],null,[.14,.22,.22],hair);
   if(hs==='bun'||hs==='ponytail')H(SPH(9,7),[0,.98,-.36],null,[.2,.2,.2],hair)}
  // faces
  const bc=s.beard||hair;if(s.face==='beard'){H(SPH(14,8),[0,.1,.25],null,[.45,.22,.33],bc);H(SPH(8,6),[0,.2,.5],null,[.21,.055,.1],bc)}
  if(s.face==='longbeard'){H(SPH(14,8),[0,.08,.27],null,[.46,.28,.32],bc);H(SPH(12,9),[0,-.28,.4],null,[.33,.5,.18],bc);H(SPH(8,6),[0,.21,.51],null,[.23,.07,.11],bc)}
  if(/moustache|mustache|schemer/.test(s.face))for(const x of[-1,1])H(SPH(8,6),[x*.12,.21,.52],[0,0,x*-.25],[.15,.065,.08],bc);if(s.face==='schemer')H(CONE(.07,.3,6),[0,-.05,.5],[PI-.3,0,0],null,bc);
  face(s.face);ears(s.ears);
  if(/angry|tusks/.test(s.face))for(const x of[-1,1])H(BOX(.26,.075,.07),[x*.2,.55,.51],[0,0,x*.42],null,dark(skin,.35));
  if(s.face==='clown'){H(SPH(10,6),[0,.17,.51],null,[.2,.06,.06],'#b3202c');for(const x of[-1,1])H(SPH(8,6),[x*.2,.41,.475],null,[.13,.15,.05],s.hair2||'#38406a')}
  if(s.face==='glasses')for(const x of[-1,1])H(TOR(.15,.028,5,14),[x*.2,.4,.54],null,null,'#20202a',0);
  if(s.face==='eyepatch')H(SPH(8,6),[.2,.42,.5],null,[.14,.13,.07],'#15151c');
  if(s.ears==='elf'||s.ears==='elfbig'){const b=s.ears==='elfbig'?1.9:1;for(const x of[-1,1])H(CONE(.1*b,.36*b,5),[x*(.55+.13*b),.46+.05*b,-.04],[0,0,x*-1.15],[1,1,.55],skin)}
  if(s.ears==='horns'&&!plush)for(let k=0;k<8;k++){const a=k/8*PI*2;H(CONE(.055,.2,5),[Math.cos(a)*.36,1.0,Math.sin(a)*.36-.05],[Math.sin(a)*.6,0,-Math.cos(a)*.6],null,'#e6dcc0')}
  if(s.patch&&s.face==='angry')for(const x of[-1,1]){H(SPH(8,6),[x*.36,.36,.33],[0,x*.7,x*.5],[.1,.24,.06],s.patch);H(BOX(.09,.3,.06),[x*.14,.86,.36],[-.75,0,x*.2],null,s.patch)}
  if(s.stripe)H(SPH(8,6),[.2,.5,.455],[0,0,.15],[.055,.36,.09],s.stripe);
  // hats, helms, bands
  if(hg==='cowl'){H(SPH(20,12,0,PI*2,0,PI*.53),[0,.47,-.02],null,[.595,.64,.59],helm);H(SPH(18,10,PI*.0,PI,PI*.42,PI*.5),[0,.47,-.02],[0,PI*.5,0],[.59,.6,.585],helm);
   H(SPH(18,10,PI*.5,PI,PI*.3,PI*.55),[0,.45,-.03],[0,PI/2,0],[.59,.62,.585],helm);eyes('#ffffff',.13,.07,0,.43,.565);if(s.cowlEars)for(const x of[-1,1])H(CONE(.12,o.earH||.36,5),[x*.34,1.06,-.02],[0,0,x*(o.earH>.5?-.7:-.16)],null,o.earCol||helm)}
  if(hg==='wizard')part(P,'Mage',n=>n==='Mage_Hat',v=>[v.c===9?helm:dark(helm,.55),v.c===3?1:0]);
  if(hg==='cap'){H(SPH(18,10,0,PI*2,0,PI*.5),[0,.62,-.04],null,[.6,.52,.6],helm);if(o.floppy){H(CONE(.42,1.0,8),[0,.72,-.62],[-1.9,0,0],null,helm)}else H(SPH(12,6),[0,.68,.45],[.15,0,0],[.42,.05,.32],helm)}
  if(hg==='helmetopen'){H(SPH(20,10,0,PI*2,0,PI*.5),[0,.56,-.03],null,[.62,.6,.62],helm,1);H(TOR(.61,.04,5,24),[0,.57,-.03],[PI/2,0,0],null,s.crest||o.helmTrim||dark(helm,.7),1);for(const x of[-1,1])H(SPH(8,6),[x*.52,.3,.1],null,[.1,.32,.24],helm,1);H(SPH(12,8,0,PI,PI*.3,PI*.4),[0,.4,-.05],[0,PI,0],[.6,.6,.6],helm,1);H(BOX(.1,.3,.07),[0,.5,.6],null,null,helm,1);if(o.crest||s.crest)H(BOX(.1,.34,1.0),[0,1.2,-.06],null,null,o.crest||s.crest)}
  if(/tiara|crown|horned/.test(hg)){H(TOR(.575,.045,5,24),[0,.72,-.03],[PI/2,0,0],[1,.98,1],helm,1);if(hg!=='horned')H(CONE(.12,hg==='crown'?.3:.24,4),[0,.84,.54],[-.1,0,0],[1.3,1,.4],helm,1);if(hg==='crown')for(let k=1;k<8;k++){const a=PI/2+k/8*PI*2;H(CONE(.08,.24,4),[Math.cos(a)*.56,.84,Math.sin(a)*.55-.03],null,null,helm,1)}
   if(hg==='horned'){H(BOX(.3,.22,.08),[0,.78,.52],[-.25,0,0],null,helm,1);for(const x of[-1,1]){H(CYL(.06,.09,.4),[x*.33,1.0,.34],[.5,0,x*.25],null,s.hornCol||helm,1);H(CONE(.062,.6,6),[x*.3,1.38,.24],[-.65,0,x*-.12],null,s.hornCol||helm,1)}}}
  if(hg==='headband')H(TOR(.57,.05,5,22),[0,.7,-.03],[PI/2,0,0],null,helm);
  if(hg==='halo')H(TOR(.4,.045,6,24),[0,1.38,-.05],[PI/2-.12,0,0],null,'#ffe27a',2);
  if(hg==='tophat'){H(CYL(.37,.34,.62,16),[0,1.24,-.03],null,null,helm);H(CYL(.6,.6,.05,18),[0,.95,-.03],null,null,helm);H(CYL(.355,.355,.09,16),[0,1.02,-.03],null,null,s.accent||'#c9282d')}
  if(hg==='cowboy'){H(SPH(14,8),[0,1.0,-.03],null,[.4,.36,.46],helm);H(SPH(18,8),[0,.86,-.03],null,[.86,.08,.7],helm);for(const x of[-1,1])H(SPH(10,6),[x*.72,.95,-.03],[0,0,x*.6],[.2,.05,.5],helm);H(CYL(.42,.44,.08,16),[0,.92,-.03],null,[1,1,1.12],dark(helm,.55))}
  if(hg==='beret'){H(SPH(16,8),[.08,.98,-.05],[0,0,-.18],[.64,.2,.6],helm);H(CYL(.02,.02,.1,5),[.05,1.2,-.05],null,null,helm)}
  if(hg==='turban'){H(SPH(18,10),[0,.92,-.04],null,[.64,.34,.62],helm);H(TOR(.5,.14,6,20),[0,.8,-.04],[PI/2-.2,.12,0],null,dark(helm,1.12));H(SPH(8,6),[0,.92,.56],null,[.08,.1,.05],s.accent||'#c9282d',2)}
  if(hg==='tricorn'){H(SPH(14,8),[0,.95,-.03],null,[.42,.3,.44],helm);for(let k=0;k<3;k++){const a=PI/2+k*PI*2/3+PI;H(BOX(.95,.26,.07),[Math.cos(a)*.42,.98,-.03-Math.sin(a)*.42],[.25,a+PI/2,0],null,helm)}}
  if(hg==='dome'){H(TOR(.6,.06,6,26),[0,-.04,0],[PI/2,0,0],null,'#aeb8c4',1);for(const r of[0,PI/2])H(TOR(.72,.018,4,24,PI),[0,.45,0],[0,r,0],null,'#cfefff',2)}
  if(hg==='mask')H(SPH(16,8,0,PI,PI*.35,PI*.3),[0,.46,-.02],[0,PI,0],[.58,.6,.58],helm);
  if(plush&&hg==='helmet')H(SPH(18,10,0,PI*2,0,PI*.5),[0,.6,-.05],null,[.63,.6,.62],helm,1);
  if(plush&&hg==='hood'){H(SPH(18,12,0,PI*2,0,PI*.6),[0,.55,-.1],[-.35,0,0],[.67,.66,.66],helm)}
  if(hg==='vizier'){H(SPH(18,10),[0,.86,-.02],null,[.66,.3,.62],helm);H(SPH(14,8),[0,1.1,-.02],null,[.42,.24,.42],helm);H(SPH(8,6),[0,.9,.6],null,[.09,.11,.05],s.crest||'#c9282d',2);H(CONE(.14,.55,5),[0,1.38,.36],[-.35,0,0],[1,1,.35],s.crest||'#c9282d')}}
 extras();
 // ---- cape, collar, extras
 if(s.back==='cape')part(P,'Knight',n=>n==='Knight_Cape',()=>[s.cape||out,0]);
 if(o.collar)for(const x of[-1,1])H(SPH(10,6),[x*.42,-.02,-.2],[0,x*-.5,x*-.5],[.12,.42,.34],o.collar);
 if(o.chestLight)Ch(SPH(8,6),[0,.12,.32],null,[.075,.075,.05],o.chestLight,2);
 if(s.scarf){for(let k=0;k<3;k++)Ch(TOR(.27,.075,5,14),[0,.24+k*.05,.02],[PI/2,0,0],null,s.scarf[k%2]);for(let k=0;k<4;k++)Ch(BOX(.13,.09,.05),[.12,.16-k*.09,.33],null,null,s.scarf[k%2])}
 if(s.back==='jet'){for(const x of[-1,1])Ch(CYL(.09,.12,.42),[x*.14,.1,-.36],null,null,s.jet||'#6a7078',1)}
 if(o.pauldron)for(const x of[-1,1])Ch(SPH(10,7),[x*.36,.22,0],null,[.2,.17,.22],o.pauldron,1);
 // ---- weapons
 const pr=(o.prop!==undefined?o.prop:s.prop),pc=s.propCol,ST='#a4abb4',WD='#6a452c',GR='#33363e',knight=(n,b,f)=>part(P,'Knight',q=>q===n,f||(v=>v.c===11?[pc||ST,1]:[WD,0]));
 if(pr==='sword'||pr==='shield'&&o.sword)knight(o.big?'2H_Sword':'1H_Sword','handslotr');
 if(pr==='swords'){knight('1H_Sword','handslotr');knight('1H_Sword_Offhand','handslotl')}
 if(pr==='shield'||o.shield){const c=o.shield||[ST,WD];knight(o.shieldShape||'Round_Shield','handslotl',v=>v.c===11?[c[0],1]:v.c===13?[c[1],1]:[c[2]||WD,0])}
 if(pr==='axe')part(P,'Barbarian',q=>q==='2H_Axe',v=>v.c===11||v.c===16?[ST,1]:v.c===18?[pc||'#6a2a22',0]:[WD,0]);
 if(pr==='axe1')part(P,'Barbarian',q=>q==='1H_Axe',v=>v.c===11?[ST,1]:[WD,0]);
 if(pr==='knife')part(P,'Rogue',q=>q==='Knife',v=>v.c===11?[ST,1]:[GR,0]);
 if(pr==='staff'||pr==='cobra'){Rh(CYL(.035,.045,2,7),[0,.25,0],null,null,pr==='cobra'?'#c99a2e':s.staffCol||WD,pr==='cobra'?1:0);if(pr==='cobra'){Rh(SPH(9,7),[0,1.24,.02],null,[.2,.16,.09],'#c99a2e',1);Rh(SPH(8,6),[0,1.4,.07],[.4,0,0],[.09,.1,.13],'#e0b84a',1);for(const x of[-1,1])Rh(SPH(6,4),[x*.05,1.43,.16],null,[.025,.03,.02],'#ff3a3a',2)}else{Rh(SPH(10,8),[0,1.32,0],null,[.11,.13,.11],o.gem||'#eaf4ff',2);Rh(TOR(.16,.03,5,12),[0,1.32,0],null,null,s.staffCol||WD)}}
 if(pr==='wand')Rh(CYL(.012,.03,.62,6),[0,.36,0],null,null,'#7a4a2c');
 if(pr==='hammer'){Rh(CYL(.035,.04,.7),[0,.25,0],null,null,'#5a3e26');Rh(BOX(.46,.28,.28),[0,.68,0],null,null,'#9aa2ac',1);for(const x of[-1,1])Rh(BOX(.05,.32,.32),[x*.2,.68,0],null,null,'#7c848e',1)}
 if(pr==='saber'||pr==='saber2'){const c=s.saber||'#58b8ff',L=pr==='saber2'?1:1.15;Rh(CYL(.035,.035,pr==='saber2'?.5:.28),[0,0,0],null,null,'#8a929e',1);Rh(CAP(.04,L),[0,(pr==='saber2'?.28:.18)+L/2,0],null,null,c,2);if(pr==='saber2')Rh(CAP(.04,L),[0,-.28-L/2,0],null,null,c,2)}
 if(pr==='gun'){const c=o.gunCol||GR;Rh(BOX(.1,.2,.12),[0,-.02,-.02],[.2,0,0],null,c,1);Rh(BOX(.12,.15,o.pistol?.42:.95),[0,.12,o.pistol?.14:.2],null,null,c,1);Rh(CYL(.035,.035,o.pistol?.2:.4),[0,.13,o.pistol?.42:.82],[PI/2,0,0],null,dark(c,1.6),1);if(!o.pistol)Rh(BOX(.07,.08,.3),[0,.24,.1],null,null,dark(c,1.4),1)}
 if(pr==='cannon'){Rh(CYL(.2,.17,.62,12),[0,0,.02],[0,0,0],null,o.gunCol||'#3f8a5a',1);Rh(TOR(.17,.045,5,14),[0,.32,.02],[PI/2,0,0],null,'#d8dde2',1)}
 if(pr==='bow'){const g=new T.TorusGeometry(.72,.028,5,18,PI*.95);Lh(g,[0,0,-.38],[0,-PI/2,PI*.025-PI/2],[1,1,1],WD);Lh(CYL(.006,.006,1.4,4),[0,0,-.36],null,null,'#e8e0d0');Ch(CYL(.1,.08,.55,8),[-.12,.12,-.34],[0,0,.4],null,WD);for(const x of[0,.05,-.05])Ch(CONE(.04,.14,4),[-.25+x,.42,-.34],null,null,'#d8e8d0')}
 if(pr==='spear'||pr==='trident'){const c=pc||(pr==='trident'?'#e0b84a':ST);Rh(CYL(.03,.03,2.3,7),[0,.3,0],null,null,pr==='trident'?c:WD,pr==='trident'?1:0);if(pr==='spear')Rh(CONE(.075,.38,4),[0,1.6,0],null,[1,1,.45],c,1);else{Rh(BOX(.42,.06,.06),[0,1.42,0],null,null,c,1);for(const x of[-1,0,1])Rh(CONE(.045,x?.36:.48,5),[x*.19,1.6+(x?0:.06),0],null,null,c,1)}}
 if(pr==='club'){const c=pc||WD;Rh(CYL(o.mace?.05:.12,.05,1.0),[0,.42,0],null,null,c,o.mace?1:0);if(o.mace){Rh(SPH(10,8),[0,1.05,0],null,[.2,.24,.2],c,1);for(let k=0;k<6;k++){const a=k/6*PI*2;Rh(CONE(.07,.3,4),[Math.cos(a)*.22,1.08,Math.sin(a)*.22],[Math.sin(a)*1.2,0,-Math.cos(a)*1.2],null,c,1)}}}
 if(pr==='whip')for(const[r,y]of[[.2,-.16],[.17,-.13]])Rh(TOR(r,.022,5,18),[0,y,.08],[0,PI/2,0],null,'#ffd25a',2);
 if(s.claws)for(const b of['handslotr','handslotl'])for(const x of[-1,0,1])add(P,b,plush?CONE(.035,.2,4):CONE(.022,.6,4),[x*.075,plush?.12:.32,.02],null,null,plush?'#f2eee0':'#cfd6de',plush?0:1);
 if(pr==='psi')for(const f of[Rh,Lh])f(FLAT('psi',[[-.05,0],[.05,0],[.045,.62],[0,.85],[-.045,.62]],.04),[0,.1,0],[0,PI/2,0],null,'#6fe8ff',2);
 if(pr==='scythe'){Rh(CYL(.035,.035,2.2,7),[0,.3,0],null,null,'#5a4030');Rh(FLAT('scythe',[[0,.12],[-.35,.16],[-.7,.02],[-.98,-.3],[-.7,-.12],[-.35,-.04],[0,-.04]],.04),[0,1.32,0],[0,PI/2,0],null,'#d8dee8',1)}
 if(pr==='balloon'){Rh(CYL(.01,.01,1.1,4),[0,.55,0],null,null,'#f0f0f0');Rh(SPH(14,10),[0,1.4,0],null,[.3,.36,.3],'#d8262c')}
 if(o.glowFists)for(const b of['handslotr','handslotl'])add(P,b,SPH(9,7),[0,.02,.0],null,[.15,.15,.15],o.glowFists,2);
 if(o.flag){const pole=CYL(.03,.03,2.6,5);Ch(pole,[-.16,1,-.3],null,null,'#604630');Ch(CONE(.07,.2,5),[-.16,2.38,-.3],null,null,'#d6aa50',1);const f=new T.PlaneGeometry(.8,.95,4,4),p=f.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin((x+.4)*5)*.06);if(y<-.4)p.setY(i,y-(.22-Math.abs(x)*.5))}for(const k of[1,-1]){if(k<0){const ix=f.index.array;for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]]}f.computeVertexNormals();Ch(f,[.26,1.78,-.3],null,null,v=>v.y>.1?o.flag[1]:o.flag[0])}}
 return finish(P);
 // the head of an animal, puppet, monster or robot
 function muzzle(){const f=s.face,big=f==='ghost'||f==='alien',lite=s.belly||dark(skin,1.25),black='#16161c';
  if(robo){H(BLOB(.42),[0,.47,0],null,[.5,.44,.45],skin,1);if(f==='robot'||f==='plain'){H(BLOB(.4),[0,.52,.4],null,[.38,.15,.09],'#1c2430');for(const x of[-1,1])H(SPH(8,6),[x*.18,.52,.49],null,[.075,.075,.04],'#6fe8ff',2);H(BOX(.22,.035,.04),[0,.24,.45],null,null,dark(skin,.5))}else dots();return}
  H(SPH(22,16),[0,.5,0],null,[.56,.55,.52],skin);if(s.ears!=='frog'){if(f==='panda')for(const x of[-1,1])H(SPH(10,8),[x*.21,.54,.42],[0,x*.4,x*.5],[.15,.19,.08],s.patch||dark(skin,.35));if(big)eyes(black,.14,.18,0,.5,.47);else dots()}
  if(/^(muzzle|panda|horn)$/.test(f)){H(SPH(14,10),[0,.3,.44],null,[.26,.18,.18],lite);H(SPH(8,6),[0,.39,.61],null,[.085,.06,.05],s.nose||black);H(BOX(.16,.022,.03),[0,.22,.6],null,null,black)}
  if(f==='longmuzzle'){H(SPH(14,10),[0,.32,.58],null,[.19,.155,.36],lite);H(SPH(8,6),[0,.39,.93],null,[.09,.075,.07],s.nose||black);H(BOX(.03,.022,.34),[.13,.24,.72],[0,-.25,0],null,black);H(BOX(.03,.022,.34),[-.13,.24,.72],[0,.25,0],null,black)}
  if(f==='snout'){H(BLOB(.7),[0,.33,.56],null,[.25,.16,.33],skin);H(BLOB(.7),[0,.2,.5],null,[.21,.07,.3],lite);for(const x of[-1,1]){H(SPH(6,5),[x*.1,.44,.83],null,[.035,.03,.03],black);H(CONE(.035,.1,4),[x*.16,.21,.76],[PI,0,0],null,'#fbf8ec');H(BOX(.2,.05,.06),[x*.2,.7,.44],[0,0,x*.35],null,dark(skin,.7))}}
  if(f==='horn'){H(CONE(.11,.55,7),[0,.98,.36],[.55,0,0],null,s.hornCol||'#f2ead0')}
  if(f==='nose'||s.nose&&/plain|smile|none|frog/.test(f)){H(SPH(12,9),[0,.42,.56],null,[.13,.12,.13],s.nose||dark(skin,.6));mouth('#5a1c22')}
  if(f==='beak'){H(CONE(.19,.52,7),[0,.38,.68],[PI/2+.18,0,0],[1,1,.8],s.beak||'#f0a030');H(CONE(.14,.3,6),[0,.26,.56],[PI/2+.1,0,0],[1,1,.6],dark(s.beak||'#f0a030',.75))}
  if(f==='bill'){H(SPH(14,8),[0,.34,.66],[.08,0,0],[.27,.07,.3],s.beak||'#f0a030');H(SPH(12,8),[0,.25,.6],[.16,0,0],[.22,.05,.24],dark(s.beak||'#f0a030',.78))}
  if(f==='trunk')for(let k=0;k<7;k++)H(SPH(9,7),[0,.4-k*.115,.54+Math.sin(k*.5)*.13+(k===6?.06:0)],null,[.135-k*.009,.1,.13-k*.009],k%2?dark(skin,.92):skin);
  if(f==='pig'){H(CYL(.17,.18,.16,12),[0,.36,.54],[PI/2,0,0],[1.15,1,1],s.nose||dark(skin,1.15));for(const x of[-1,1])H(SPH(6,5),[x*.07,.36,.625],null,[.035,.05,.02],dark(skin,.4))}
  if(f==='frog'){H(SPH(14,8),[0,.27,.3],null,[.42,.1,.28],lite);H(BOX(.56,.03,.05),[0,.31,.53],null,null,black)}
  if(f==='fangs'){H(SPH(12,8),[0,.24,.44],null,[.25,.11,.1],'#3a1216')}
  if(/^(plain|smile|cheeks|domino|cyborg|tusks|angry|alien)$/.test(f)&&!s.nose)mouth(dark(skin,.35))}
 function mouth(c){H(TOR(.14,.02,4,12,PI),[0,.27,.505],[.12,0,PI],[1,.7,1],c)}
 function dots(){for(const x of[-1,1]){H(SPH(9,7),[x*.21,.53,.45],[0,x*.4,0],[.09,.12,.06],s.eyes||'#16161c',s.eyes?2:0);H(SPH(5,4),[x*.21+.03,.58,.505],null,[.026,.032,.02],'#ffffff')}}
 function face(f){const black='#16161c',m=s.mask||(s.headgear==='fullmask'?helm:null);
  if(f==='goggles'){H(TOR(.56,.035,5,22),[0,.44,-.02],[PI/2,0,0],null,'#3a3a42');for(const x of[-1,1]){H(CYL(.155,.155,.09,14),[x*.2,.44,.51],[PI/2,0,x*-.1],null,'#4a4a54',1);H(SPH(10,6),[x*.2,.44,.55],null,[.12,.12,.035],s.visor||'#bfe9ff',1)}}
  if(f==='shades'){H(BLOB(.6),[0,.44,.49],null,[.42,.1,.07],s.visor||'#15151c',1);for(const x of[-1,1])H(BOX(.04,.05,.5),[x*.5,.47,.22],[0,x*.12,0],null,'#15151c')}
  if(f==='domino'){H(SPH(18,8,0,PI,PI*.4,PI*.17),[0,.42,-.03],[0,PI,0],[.59,.62,.59],s.mask||s.helm||'#1c1c24');if(!plush)eyes('#ffffff',.1,.08,0,.42,.545);}
  if(f==='mask')H(SPH(18,8,0,PI,PI*.52,PI*.3),[0,.44,-.02],[0,PI,0],[.585,.6,.585],s.mask||s.helm||'#2a2a32');
  if(f==='scar')H(BOX(.035,.36,.04),[.23,.44,.51],[0,.3,.2],null,'#b5483c');
  if(f==='cyborg'){H(CYL(.17,.17,.08,12),[.2,.44,.47],[PI/2,0,0],null,'#8d959f',1);H(SPH(8,6),[.2,.44,.53],null,[.08,.08,.03],'#ff4b4b',2);H(SPH(10,8,0,PI*2),[.33,.5,.2],null,[.26,.32,.3],'#9aa2ac',1)}
  if(f==='skull'){eyes(black,.14,.15,0,.42,.485);H(CONE(.05,.1,3),[0,.27,.52],null,[1,1,.5],black);for(let k=-2;k<3;k++)H(BOX(.022,.1,.04),[k*.07,.13,.48],null,null,black)}
  if(f==='ghost'&&!plush)eyes(black,.12,.15,0,.42,.49);if(f==='ghost')H(SPH(8,6),[0,.18,.5],null,[.07,.09,.04],black);
  if(f==='tusks'){for(const x of[-1,1])H(CONE(.045,.2,5),[x*.16,.23,.52],[-.15,0,x*-.12],null,'#f6f0dc');H(BOX(.3,.035,.05),[0,.15,.5],null,null,'#2a1614')}
  if(f==='fangs'){if(!plush)H(BOX(.22,.05,.05),[0,.18,.49],null,null,'#3a1216');for(const x of[-1,1])H(CONE(.035,.14,4),[x*(plush?.13:.08),plush?.25:.12,.54],[PI,0,0],null,'#fbf8ec')}
  if(f==='smile'&&!plush)H(TOR(.14,.022,4,12,PI),[0,.24,.5],[.1,0,PI],null,'#7a2a22');
  if(f==='grin'){H(SPH(12,7),[0,.18,.47],null,[.23,.085,.06],'#ffffff');for(let k=-2;k<3;k++)H(BOX(.012,.13,.02),[k*.075,.18,.53],null,null,'#5a5a60')}
  if(!plush&&(f==='nose'||s.nose))H(SPH(10,8),[0,.3,.55],null,[.1,.09,.1],s.nose||dark(skin,.85));
  if(!plush&&f==='pig'){H(CYL(.13,.14,.13,12),[0,.3,.53],[PI/2,0,0],null,dark(skin,.9))}
  if(f==='cheeks')for(const x of[-1,1])H(SPH(9,6),[x*.36,.33,.37],[0,x*.8,0],[.095,.095,.04],'#e0453a')}
 function ears(e){const b=dark(skin,.8),pink=dark(skin,1.3);
  if(e==='round')for(const x of[-1,1]){H(SPH(12,8),[x*.42,.97,-.04],null,[.2,.2,.1],skin);H(SPH(10,7),[x*.42,.97,.04],null,[.12,.12,.06],pink)}
  if(/^(pointy|cat|pointed)$/.test(e)){if(plush||e!=='pointed')for(const x of[-1,1]){H(CONE(.17,.44,4),[x*.34,1.13,-.03],[0,PI/4,x*-.28],[1,1,.6],skin);H(CONE(.1,.28,4),[x*.33,1.1,.05],[0,PI/4,x*-.28],[1,1,.5],pink)}else for(const x of[-1,1])H(CONE(.09,.3,5),[x*.62,.52,-.04],[0,0,x*-.9],[1,1,.5],skin)}
  if(e==='long')for(const x of[-1,1]){H(SPH(10,10),[x*.22,1.38,-.06],[-.1,0,x*-.16],[.12,.46,.08],v=>s.earTip&&v.y>.42?s.earTip:skin);if(!s.earTip)H(SPH(9,8),[x*.22,1.36,.0],[-.1,0,x*-.16],[.065,.34,.05],pink)}
  if(e==='floppy')for(const x of[-1,1])H(SPH(10,8),[x*.58,.42,-.02],[0,0,x*.22],[.09,.34,.17],s.earTip||b);
  if(e==='bigfloppy')for(const x of[-1,1])H(SPH(12,9),[x*.76,.5,-.08],[0,x*.35,x*.12],[.34,.44,.06],b);
  if(e==='antenna')for(const x of robo?[0]:[-1,1]){H(CYL(.022,.022,.36,5),[x*.2,1.14,0],[0,0,x*-.25],null,dark(skin,.6));H(SPH(8,6),[x*.25,1.34,0],null,[.075,.075,.075],robo?'#ff6a5a':dark(skin,1.2),robo?2:0)}
  if(e==='fin')for(const x of[-1,1])H(FLAT('fin',[[0,.2],[.34,.3],[.2,.08],[.36,-.02],[.18,-.1],[.24,-.28],[0,-.16]],.05),[x*.5,.5,-.05],[0,x*.5,0],[x,1,1],skin===TOY?'#4aa8d8':dark(skin,.8));
  if(e==='horns'&&plush)for(const x of[-1,1]){H(CONE(.1,.34,6),[x*.34,1.02,.02],[.1,0,x*-.6],null,s.hornCol||'#e6dcc0');H(CONE(.066,.32,6),[x*.47,1.22,.02],[.1,0,x*.05],null,s.hornCol||'#e6dcc0')}
  if(e==='trumpet')for(const x of[-1,1]){H(CYL(.09,.05,.22,8),[x*.56,.84,-.02],[0,0,x*-.9],null,skin);H(CYL(.06,.06,.03,8),[x*.655,.915,-.02],[0,0,x*-.9],null,dark(skin,.5))}
  if(e==='frog')for(const x of[-1,1]){H(SPH(12,9),[x*.26,.99,.12],null,[.19,.19,.19],skin);H(SPH(11,8),[x*.26,1.01,.2],null,[.15,.15,.13],'#fbfbf4');H(SPH(7,5),[x*.25,1.01,.325],null,[.055,.07,.03],'#16161c')}
  if(e==='human'&&plush&&s.face!=='nose')for(const x of[-1,1])H(SPH(8,6),[x*.55,.48,-.02],null,[.08,.12,.09],b)}
 function extraHair(h){const ball=(x,y,z,r,c=hair)=>H(SPH(8,6),[x,y,z],null,[r,r,r],c);
  if(h==='fuzzy')for(let k=0;k<9;k++){const a=k/9*PI*2;ball(Math.cos(a)*.34,.94-(k%2)*.05,Math.sin(a)*.3-.06,.19)}if(h==='fuzzy')ball(0,1.06,-.05,.24);
  if(h==='afro'){H(SPH(16,12),[0,.8,-.14],null,[.76,.66,.68],hair)}
  if(h==='mane')for(let k=0;k<14;k++){const a=k/14*PI*2;ball(Math.cos(a)*.56,.5+Math.sin(a)*.54,-.06,.2)}
  if(h==='mohawk')for(let k=0;k<6;k++){const a=-.55+k*.42;H(CONE(.12,.42,5),[0,.5+Math.cos(a)*.68,-Math.sin(a)*.6],[-a,0,0],[.5,1,1.3],hair)}
  if(h==='leaves')for(let k=0;k<11;k++){const a=k*2.4,r=.1+k*.035;H(SPH(7,5),[Math.cos(a)*r,1.05-k*.02,Math.sin(a)*r-.05],[Math.sin(a)*.7,0,-Math.cos(a)*.7],[.11,.24,.05],k%3?hair:dark(hair,1.2))}
  if(h==='flat')H(CYL(.44,.5,.28,14),[0,1.0,-.05],null,null,hair);
  if(h==='braid')for(let k=0;k<5;k++)ball(0,.2-k*.17,-.46,.13-k*.01)}
 // what grows from the body: wings, tail, shell, tentacles, a second pair of arms, a badge on the chest
 function extras(){
  if(s.back==='wings'||s.wings){const w=s.wing||(skin===TOY?'#ece6d6':dark(skin,.86));for(const x of[-1,1]){Ch(FLAT('wing',[[0,.1],[.3,.62],[.95,.86],[1.2,.6],[1.02,.4],[1.06,.12],[.78,.08],[.74,-.2],[.48,-.16],[.36,-.42],[0,-.2]],.05),[x*.1,.12,-.33],[0,x*.22,0],[x,1,1],w)}}
  if(s.tail)Hi(shape('tail',()=>new T.TubeGeometry(new T.CatmullRomCurve3([[0,.08,-.2],[.05,-.04,-.5],[.14,.08,-.82],[.16,.42,-.95],[.06,.66,-.86]].map(p=>new T.Vector3(...p))),10,.062,6)),[0,0,0],null,null,dark(skin,.95));if(s.tail)Hi(SPH(8,6),[.06,.68,-.85],null,[.09,.12,.09],s.earTip||dark(skin,.8));
  if(s.tentacles)for(let k=0;k<7;k++){const a=k/7*PI*2;Hi(shape('tent'+LO,()=>new T.TubeGeometry(new T.CatmullRomCurve3([[.12,.1,0],[.24,-.12,0],[.32,-.28,0],[.52,-.35,0],[.66,-.27,0]].map(p=>new T.Vector3(...p))),LO?6:10,.085,6)),[0,0,0],[0,a+.2,0],null,k%2?dark(skin,.88):skin)}
  if(s.shell){Ch(SPH(16,12),[0,-.18,-.24],null,[.44,.5,.27],s.shellCol||dark(skin,.55));Ch(TOR(.42,.05,5,20),[0,-.18,-.14],null,[1,1.12,1],dark(skin,.8))}
  if(s.arms4)for(const x of[-1,1]){const c=plush||bare?skin:sleeve;Ch(CAP(.08,.26),[x*.42,-.16,.06],[.5,0,x*.75],null,c);Ch(SPH(8,6),[x*.55,-.31,.16],null,[.1,.1,.1],s.gloves||skin)}
  if(s.comb)for(let k=0;k<4;k++)H(SPH(7,5),[0,1.08+Math.sin(k*1.1)*.06,.26-k*.17],null,[.06,.14,.11],'#d63a34');
  if(s.spikes&&!covered)for(let k=0;k<7;k++){const a=(k/6-.5)*2.5;H(CONE(.07,.42,5),[Math.sin(a)*.46,.9+Math.cos(a)*.22,-.05],[0,0,-a*.7],null,s.helm||'#e6dcc0')}
  if(s.collar&&!o.collar)for(let k=0;k<8;k++){const a=k/8*PI*2;Ch(CONE(.11,.24,4),[Math.cos(a)*.24,.2,Math.sin(a)*.22],[-Math.sin(a)*2.2,0,Math.cos(a)*2.2],null,s.collar)}
  if(s.emblem&&!s.bare&&!(o.chestLight)){const e=s.emblem,c=s.accent||'#f4f4f4',at=(g,sc=1,r=0)=>Ch(g,[0,.05,plush?.285:.365],[-.08,0,r],[sc,sc,1],c);
   if(e==='star')at(FLAT('star',star(5,.14,.06)));else if(e==='diamond')at(FLAT('dia',[[0,.14],[.1,0],[0,-.14],[-.1,0]]));else if(e==='bolt')at(FLAT('bolt',[[.03,.16],[-.09,-.02],[-.01,-.02],[-.04,-.16],[.09,.03],[.01,.03]]));else if(e==='stripe'){}
   else if(e==='spider'){Ch(SPH(8,6),[0,.05,.36],null,[.04,.065,.03],c);for(const x of[-1,1])for(const[y,r]of[[.06,.7],[.02,.25],[-.02,-.25],[-.06,-.7]])Ch(BOX(.13,.018,.03),[x*.085,.05+y,.36],[-.08,0,x*r],null,c)}
   else at(FLAT('disc',star(8,.1,.1)))}}}
// sensible defaults for what the plain description leaves open: which base body, a glow in the hands, one-handed or two-handed gun
export function auto(s){const o={},hg=s.headgear||'',p=s.prop||'';
 if(s.species==='human'&&!s.bare){o.kind=s.ghostly||/^(staff|wand|cobra)$/.test(p)||hg==='wizard'||hg==='hood'&&/saber|^$/.test(p)||s.face==='longbeard'&&s.height>.85||hg==='turban'?'robe':/helmet/.test(hg)||s.bulk>1.18||/axe|hammer|shield|club|spear/.test(p)?'suit':'slim';
  if(/helmet/.test(hg))o.metal=1;if(p==='gun'&&hg!=='helmet')o.pistol=1}
 if(s.aura&&GLOW[s.aura]&&!/sword|gun|bow|staff|cobra|saber|shield|axe|spear|trident|club|hammer|scythe|whip/.test(p))o.glowFists=GLOW[s.aura];
 if(s.aura&&GLOW[s.aura]&&/staff/.test(p))o.gem=GLOW[s.aura];if(s.wings)o.wings=1;return o}
