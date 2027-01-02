import * as T from 'three';
import {createBattle,ARMY} from './sim.js';
import {metres,stature,troopStature} from './sizes.js';
import {HX,HZ,BASE,FRONTS,WATER,land,height,river,road,FOREST} from './map.js';
import {buildWorld,blight} from './world.js';
import {createFx} from './fx.js';
import {Crowd,boneTexture,frameOf} from './units.js';
import {figure,loadParts,auto as extras,front} from './figure.js';
import {X,soldier} from './wardrobe.js';
import {createSupportFigures} from './support-figures.js';
const $=i=>document.getElementById(i),Q=new URLSearchParams(location.search),phone=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const opt=phone?{per:8}:{per:13},low=phone;
const TEAM=['#4c8df0','#e0483f'];
const fail=t=>{$('msg').textContent=t};
// Shows one battle the game has already played. The page around this one (battle-viewer/open-battle.js) hands it over
// as plain data: who fought, how they look, and every knockout in order. Nothing here decides a result.
const HOST=parent!==window&&parent.DA_OPEN_BATTLE,leave=()=>HOST&&HOST.close();
async function start(){
 const grab=async(list,prog)=>{let n=0;return Promise.all(list.map(async f=>{const r=await fetch('data/'+f+'.json');if(!r.ok)throw Error(f);const j=await r.json();prog&&($('prog').style.width=++n/list.length*prog+'%');return j}))};
 const show=HOST&&HOST.current();if(!show)throw Error('No battle');
 const[parts,anim]=await grab(['parts','anim-kay'],70);loadParts(parts);
 const WHO=new Map(show.cast.map(c=>[c.id,c])),book={cast:{},battles:[]};for(const c of show.cast)book.cast[c.id]={name:c.n.replace(/ \(.*\)/,''),basic:c.b,moves:c.m};
 $('msg').textContent='Raising the land…';await new Promise(r=>setTimeout(r,30));
 const cv=$('view'),R=new T.WebGLRenderer({canvas:cv,antialias:!phone,powerPreference:'high-performance',preserveDrawingBuffer:Q.has('film')});
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;let ratio=Math.min(devicePixelRatio,phone?1.5:1.75);
 const scene=new T.Scene();scene.background=new T.Color('#8e9aa0');scene.fog=new T.Fog('#8e9aa0',62,150);
 const cam=new T.PerspectiveCamera(34,1,1,240);
 scene.add(new T.HemisphereLight('#c4d6f0','#5a4a34',1.25));const sun=new T.DirectionalLight('#ffe3b0',3.1),SD=new T.Vector3(-22,34,15);sun.castShadow=true;sun.shadow.mapSize.set(low?1024:2048,low?1024:2048);Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:110});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;scene.add(sun,sun.target);const rim=new T.DirectionalLight('#7fa4ff',.7);rim.position.set(20,14,-26);scene.add(rim);
 // Ancalagon's shadow: an unseen pair of wings high between him and the sun throws its shadow over the field, and the light goes down while he lives.
 const canopy=(()=>{const s=new T.Shape(),w=[[0,-9],[9,-15],[17,-13],[31,-3],[24,-2],[26,7],[17,4],[15,13],[8,7],[0,15]];s.moveTo(...w[0]);for(const p of w.slice(1))s.lineTo(...p);for(const p of w.slice(1,-1).reverse())s.lineTo(-p[0],p[1]);const g=new T.ShapeGeometry(s);g.rotateX(Math.PI/2);const m=new T.Mesh(g,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide}));m.castShadow=true;m.frustumCulled=false;m.visible=false;m.scale.setScalar(.56);scene.add(m);return m})();
 function overcast(dt){const h=S.heroes.find(h=>!h.dead&&WHO.get(h.hero).s.vast);canopy.visible=!!h;if(h){canopy.position.set(h.x+SD.x*.7,SD.y*.7,h.z+SD.z*.7);canopy.rotation.y=Math.sin(S.t*.4)*.12}if(h&&crowds[h.kind]&&crowds[h.kind].see){ // he thins out while somebody is hidden behind him
   const see=crowds[h.kind].see,q=new T.Vector3(),n=new T.Vector3(),o=cam.position;let hid=false;for(const e of S.heroes){if(e===h||e.dead)continue;n.set(e.x,e.y+.8*e.size,e.z).sub(o);const L=n.length();n.divideScalar(L);q.set(h.x,h.y+h.size*.75,h.z).sub(o);const t=q.dot(n);if(t<L+2&&t>0&&q.addScaledVector(n,-t).length()<h.size*.95){hid=true;break}}see.value+=((hid?.4:1)-see.value)*Math.min(1,.02+dt*5)}sun.intensity+=((h?2.7:3.1)-sun.intensity)*Math.min(1,dt*1.5)}
 // fighters
 const bones=boneTexture(anim),K=.6,store=new Map();let crowds={},cards={},tags={},B=null,no=-1,NM={};
 // how big somebody stands: true proportions, with only the giants and the tiniest eased in (sizes.js)
 const MAN=1.2,sz=id=>{const c=WHO.get(id);return MAN*stature(metres(c.of,c.s,c.who),c.of)};opt.size=sz;opt.troop=a=>MAN*.93*troopStature(a);
 // each figure carries the game's own 2D drawing of that character on its front
 const dress=(s,o)=>{const f=figure(s,o);f.front=front(s,parent.DA_AVATARS.draw);f.thin=!!s.vast;return f},look=id=>{const c=WHO.get(id);return dress(c.s,{...extras(c.s),...X[c.base]})};
 const ps=new T.Scene();ps.background=new T.Color('#2a221c');ps.add(new T.HemisphereLight('#dfe8ff','#54412c',2));const pl=new T.DirectionalLight('#ffe8c4',4);pl.position.set(-2,3,4);ps.add(pl);const pc=new T.PerspectiveCamera(26,1/.86,.1,20);
 // portraits have a small renderer of their own
 const PR=new T.WebGLRenderer({antialias:true,alpha:true});PR.setSize(140,120,false);PR.toneMapping=T.ACESFilmicToneMapping;PR.toneMappingExposure=1.12;const PB=boneTexture(anim),BACK=['#1f3458','#4a1f1d','#2c2620'],faces=new Map();
 function portrait(id,team,cv){const key=id+team;let p=faces.get(key);if(!p){const k=new Crowd(look(id),anim,PB,1,true),fr=frameOf(anim,'idle',.2),h=Math.max(1,k.top||1);k.begin();k.put(0,0,0,.35*(team===1?-1:1),fr,fr,1,K,0,0,0,0);k.end();ps.add(k.mesh);ps.background.set(BACK[team]);pc.position.set(0,1.14,2.9);pc.lookAt(0,.9,0);PR.render(ps,pc);p=document.createElement('canvas');p.width=140;p.height=120;p.getContext('2d').drawImage(PR.domElement,0,0);ps.remove(k.mesh);k.dispose();faces.set(key,p);if(faces.size>420)faces.delete(faces.keys().next().value)}cv.width=140;cv.height=120;cv.getContext('2d').drawImage(p,0,0)}
 // bring one battle's cast on: 14 characters, two armies, their portraits and name tags
 async function cast(b){for(const k in crowds){scene.remove(crowds[k].mesh);crowds[k].dispose()}crowds={};cards={};tags={};NM={};$('s0').replaceChildren();$('s1').replaceChildren();$('tags').replaceChildren();
  book.battles=[b];for(const s of b.sides)for(const f of s.f){const c=book.cast[f.id];if(!c.moves.length&&f.pm)c.moves=[f.pm]}
  const add=(k,f,cap,full)=>{if(crowds[k])return;const c=crowds[k]=new Crowd(f(),anim,bones,cap,full,full||!phone);c.k=K;scene.add(c.mesh)};
  for(const s of b.sides){for(const f of s.f){add(f.id,()=>look(f.id),2,true);const c=WHO.get(f.id);if(c.s.twin)add(f.id+'~',()=>dress(parent.DA_AVATARS.mateOf(c.s),{...extras(c.s),...X[c.base]}),2,true)}await new Promise(r=>setTimeout(r));if(s.army)for(const k of'abf')add(s.army.id+'-'+k,()=>dress(...soldier(s.army.id,k)),k==='f'?32:170,false)}B=b;
  b.sides.forEach((s,t)=>{const C=book.cast;NM[t]=s.name;$('a'+t).textContent=s.army?s.army.name:s.name;for(const f of s.f){const k=f.id,h=C[k],e=document.createElement('button'),v=document.createElement('canvas');v.width=140;v.height=120;e.className='h'+(f.role==='hero'?'':' wait');e.style.setProperty('--c',TEAM[t]);const role=f.role==='commander'?' (commander)':f.role==='reinforcement'?' (reinforcement)':'';e.title='Follow '+h.name+role;e.setAttribute('aria-label','Follow '+h.name+role);
    portrait(k,t,v);
    const em=document.createElement('em'),bar=document.createElement('i'),fill=document.createElement('b');em.textContent=h.name.split(' ').pop().length>9||/^(Doctor|Captain|Darth|Lord|Black|The|Green|Iron|Master|Scarlet|John|Wonder|Spider)/.test(h.name)?h.name:h.name.split(' ')[0];em.className=em.textContent.split(' ').some(w=>w.length>8)?'l':'';bar.append(fill);e.append(v,bar,em);$('s'+t).append(e);e.onclick=()=>follow(k);cards[k]={b:e,fill};
    const d=document.createElement('div');d.className='t';d.style.setProperty('--c',TEAM[t]);const sp=document.createElement('span'),i2=document.createElement('i'),b2=document.createElement('b'),u2=document.createElement('u');sp.textContent=h.name;i2.append(b2);d.append(u2,sp,i2);d.style.display='none';$('tags').append(d);tags[k]={d,b:b2,u:u2,off:true}}})}
 const world=buildWorld(scene,low),fx=createFx(scene,low),pieces=createSupportFigures(scene,height,low);let plates=[];
 // team discs under feet and health bars above heads
 const disc=(()=>{const g=new T.InstancedBufferGeometry();const p=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);g.index=p.index;g.attributes.position=p.attributes.position;g.attributes.uv=p.attributes.uv;const a=new T.InstancedBufferAttribute(new Float32Array(1600),4),b=new T.InstancedBufferAttribute(new Float32Array(1600),4);g.setAttribute('a',a);g.setAttribute('b',b);
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:'attribute vec4 a,b;varying vec2 u;varying vec4 c;void main(){u=uv*2.-1.;c=b;gl_Position=projectionMatrix*viewMatrix*vec4(position*a.w+a.xyz,1.);}',fragmentShader:'varying vec2 u;varying vec4 c;void main(){float r=length(u);float o=smoothstep(1.,.93,r)*smoothstep(.76,.86,r)+smoothstep(.95,0.,r)*.28;gl_FragColor=vec4(c.rgb,o*c.a);\n#include <colorspace_fragment>\n}'});
  const M=new T.Mesh(g,m);M.frustumCulled=false;M.renderOrder=3;scene.add(M);return{g,a,b}})();
 const bars=(()=>{const g=new T.InstancedBufferGeometry(),p=new T.PlaneGeometry(1,1);g.index=p.index;g.attributes.position=p.attributes.position;g.attributes.uv=p.attributes.uv;const a=new T.InstancedBufferAttribute(new Float32Array(1600),4),b=new T.InstancedBufferAttribute(new Float32Array(400),1);g.setAttribute('a',a);g.setAttribute('b',b);
  const m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,vertexShader:'attribute vec4 a;attribute float b;varying vec2 u;varying float h;varying float s;void main(){u=uv;h=a.w;s=b;vec4 m=viewMatrix*vec4(a.xyz,1.);m.xy+=position.xy*vec2(.95,.13);gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec2 u;varying float h;varying float s;void main(){vec3 c=s<.5?vec3(.2,.5,1.):vec3(.95,.2,.14);float e=step(.03,u.x)*step(u.x,.97)*step(.2,u.y)*step(u.y,.8);c=mix(vec3(.02),c*(.75+.5*u.y),step(u.x,h)*e);gl_FragColor=vec4(c,.92);}'});
  const M=new T.Mesh(g,m);M.frustumCulled=false;M.renderOrder=9;scene.add(M);return{g,a,b}})();
 const say=(k,t)=>{if(!t)return;const g=tags[k];g.u.textContent=t;g.said=S.t};
 // minimap picture
 const mc=$('map'),mx=mc.getContext('2d'),mp=document.createElement('canvas');mp.width=232;mp.height=159;{const c=mp.getContext('2d'),im=c.createImageData(232,159);for(let j=0;j<159;j++)for(let i=0;i<232;i++){const x=(i/231*2-1)*HX,z=(j/158*2-1)*HZ,b=blight(x,z),rv=river(x,z),rd=road(x,z),s=1+(land(x-1,z-1)-land(x+1,z+1))*-.12;let q=[78+b*34,100-b*28,50+b*8];if(FOREST.some(f=>Math.hypot(f.x-x,f.z-z)<f.r))q=[38+b*48,60-b*18,34+b*2];if(rd<1.6)q=[158,130,92];if(rv<4.2&&!(Math.hypot(x,z)<8&&rd<2.4))q=[44+b*20,92-b*30,112-b*20];const k=(j*232+i)*4;for(let e=0;e<3;e++)im.data[k+e]=q[e]*s;im.data[k+3]=255}c.putImageData(im,0,0)}
 // feed
 const feed=(t,team)=>{const d=document.createElement('div');d.textContent=t;d.style.setProperty('--c',TEAM[team]);$('feed').prepend(d);while($('feed').children.length>(innerWidth<760?3:5))$('feed').lastChild.remove();d.born=S.t};
 const cap=t=>t[0].toUpperCase()+t.slice(1);
 let S,seen=new Map(),focus=null,hot={},runs=0;
 const on=(k,o)=>{fx.on[k]&&fx.on[k](o);const n=o.u&&o.u.hero?o.u.d.name:'';
  if(k==='cast'){say(o.u.hero,o.name);hot[o.u.hero]=S.t}
  else if(k==='die'&&o.u.hero){feed(o.k&&o.k.own?`${o.src.d.name}${o.k.by?', controlled by '+o.k.by+',':''} turned on ${n}`:`${o.src.d.name} brought down ${n}${o.k&&o.k.move?' with '+o.k.move:''}`,1-o.u.team);cards[o.u.hero].b.classList.add('dead');hot.death=S.t;hot.at=[o.u.x,o.u.z];if(focus===o.u.hero)setTimeout(()=>{if(focus===o.u.hero)auto(true)},2600)}
  else if(k==='flee')feed(`${n} falls back to heal`,o.u.team);else if(k==='back')feed(`${n} rejoins the battle`,o.u.team);else if(k==='help')feed(`${n} goes to help ${o.a.d.name}`,o.u.team);
  else if(k==='enter'){feed(`${n} arrives as reinforcement`,o.u.team);cards[o.u.hero].b.classList.remove('wait')}else if(k==='rout'){if(S.t-(hot['r'+o.team]??-99)<14)return;hot['r'+o.team]=S.t;feed(`${B.sides[o.team].army.name}: a squad breaks and runs`,o.team)}else if(k==='stand'){feed(`Last stand: ${n} takes the field`,o.u.team);cards[o.u.hero].b.classList.remove('wait')}else if(k==='remove')seen.delete(o.u.id);
  else if(k==='over'){const w=o.winner,h=B.sides[w].f.filter(f=>!B.kos.some(k=>k.v===f.id)).map(f=>book.cast[f.id].name),l=h.length>1?h.slice(0,-1).join(', ')+' and '+h[h.length-1]:h[0];$('won').textContent=NM[w]+(/s$/.test(NM[w])?' win':' wins');$('tale').textContent=`${l} ${h.length>1?'are':'is'} still standing.`;setTimeout(()=>S.over&&$('end').classList.add('on'),film?0:1800)}};
 function battle(seed){fx.clear();seen.clear();hot={};$('feed').replaceChildren();$('end').classList.remove('on');focus=null;S=createBattle(book,0,seed,on,opt);pieces.cast(S,['#3fa2ff','#ff4b4b']);
  // the name of each support piece rides above it, once per kind and side
  for(const p of plates)p.d.remove();plates=S.support.filter(u=>u.p.top&&(u.p.n<3||u.i===0)).map(u=>{const d=document.createElement('div'),n=document.createElement('span');d.className='t';d.style.setProperty('--c',TEAM[u.team]);n.textContent=u.p.n<3?u.name.replace(/s$/,''):u.name;d.append(n);$('tags').append(d);return{d,u}});for(const f of B.sides.flatMap(s=>s.f)){const c=cards[f.id].b.classList;c.remove('dead','low','on');c.toggle('wait',f.role!=='hero')}for(const k in tags)tags[k].said=tags[k].r=null;shot.until=0;shot.k=null;intro=calm?0:6.5;acc=0;runs++}
 // ---- camera
 const C={x:0,z:0,d:30,tx:0,tz:0,td:30,pitch:.92},shot={k:null,until:0};let mode='auto',intro=6.5,acc=0;
 const base=()=>innerWidth<innerHeight?43:innerHeight<480?28:33;let zoom=1;
 const roomFor=h=>1+Math.max(0,h.size-2)*.09;
 function auto(v){mode=v?'auto':'free';if(v){focus=null;shot.until=0}$('auto').setAttribute('aria-pressed',v);mark()}
 function follow(k){const h=S.heroes.find(h=>h.hero===k);focus=k;mode='follow';intro=0;$('auto').setAttribute('aria-pressed',false);mark();if(h&&h.dead){C.tx=h.x;C.tz=h.z}}
 const mark=()=>{for(const k in cards)cards[k].b.classList.toggle('on',focus===k)};
 function direct(dt){const H=S.heroes.filter(h=>!h.dead&&!h.flee);let best=null,bs=-1;const val=h=>{let s=0;for(const u of S.units)if(!u.dead){const d=Math.hypot(u.x-h.x,u.z-h.z);if(d<11)s+=(u.hero?(u.team!==h.team?7:3):1)*(u.team!==h.team?1.3:.6)}for(const u of S.support)if(u.show&&Math.hypot(u.x-h.x,u.z-h.z)<13)s+=u.p.r>1.2?(u.act!==null?9:5):2;if(S.t-(hot[h.hero]||-9)<2)s+=9;if(h.camp)s*=.1;return s*(1+(1-h.hp/h.max)*.35)};
  for(const h of H){const s=val(h)+(S.duel&&(S.duel.U===h||S.duel.V===h)&&S.t>S.duel.t-5?60:0);h.val=s;if(s>bs){bs=s;best=h}}if(!best)return;const cur=S.heroes.find(h=>h.hero===shot.k);
  if(hot.death&&S.t-hot.death<2.2&&cur&&Math.hypot(cur.x-hot.at[0],cur.z-hot.at[1])<14){C.tx+=(hot.at[0]-C.tx)*dt*2;C.tz+=(hot.at[1]-C.tz)*dt*2;C.td=base()*.78*zoom;return}
  if(!cur||cur.dead||cur.flee||S.t>shot.until&&best!==cur&&bs>(cur.val||0)*1.25||S.t>shot.until+9){let n=best;if(S.t>shot.until+9&&best===cur){const o=H.filter(h=>h!==cur&&Math.hypot(h.x-cur.x,h.z-cur.z)>14&&h.val>bs*.45).sort((a,b)=>b.val-a.val);if(o[0])n=o[0]}shot.k=n.hero;shot.until=S.t+7}
  const h=S.heroes.find(h=>h.hero===shot.k);let x=h.x*2.5,z=h.z*2.5,w=2.5,big=h;for(const u of S.units)if(!u.dead){const d=Math.hypot(u.x-h.x,u.z-h.z);if(d<9){const q=u.hero?1.2*Math.max(1,u.size*.4):.16;if(u.size>big.size)big=u;x+=u.x*q;z+=u.z*q;w+=q}}for(const u of S.support)if(u.show&&u.p.r>1.2&&u.p.move!=='fly'&&Math.hypot(u.x-h.x,u.z-h.z)<13){x+=u.x*.9;z+=u.z*.9;w+=.9}C.tx=x/w;C.tz=z/w;C.td=base()*(bs>25?.92:.84)*zoom*roomFor(big)}
 const sv={x:0,z:0};
 function camera(dt){if(intro>0&&mode==='auto'){intro-=dt;const k=1-Math.max(0,intro)/6.5,e=k*k*(3-2*k);C.x=C.tx=-13+13*e;C.z=C.tz=10-10*e;C.d=C.td=62-31*e;C.pitch=.74+.18*e;sv.x=sv.z=0}
  else{if(mode==='auto')direct(dt);else if(mode==='follow'){const h=S.heroes.find(h=>h.hero===focus);if(h&&!h.dead){C.tx=h.x;C.tz=h.z}C.td=base()*.82*zoom*(h?roomFor(h):1)}else C.td=base()*zoom;
   const far=Math.hypot(C.tx-C.x,C.tz-C.z),w=mode==='free'?14:far>26?2.6:2.1;for(const a of['x','z']){const acc=w*w*(C['t'+a]-C[a])-2*w*sv[a];sv[a]+=acc*dt;C[a]+=sv[a]*dt}C.d+=(C.td-C.d)*Math.min(1,dt*2);C.pitch+=(.92-C.pitch)*Math.min(1,dt*2)}
  C.x=Math.max(-HX,Math.min(HX,C.x));C.z=Math.max(-HZ,Math.min(HZ,C.z));const y=Math.max(0,land(C.x,C.z))*.6+.8,sh=calm?0:fx.shake*.35;
  cam.position.set(C.x+(Math.random()-.5)*sh,y+Math.sin(C.pitch)*C.d+(Math.random()-.5)*sh,C.z+Math.cos(C.pitch)*C.d);cam.lookAt(C.x,y,C.z);
  const st=Math.min(46,C.d*.95);const sc=sun.shadow.camera;if(Math.abs(sc.right-st)>2){sc.left=-st;sc.right=st;sc.top=st;sc.bottom=-st;sc.updateProjectionMatrix()}const tx=Math.round(C.x*4)/4,tz=Math.round((C.z-C.d*.12)*4)/4;sun.target.position.set(tx,0,tz);sun.position.set(tx+SD.x,SD.y,tz+SD.z)}
 // ---- drawing the crowd
 const P=new T.Vector3(),fr=new T.Frustum(),pm=new T.Matrix4(),sph=new T.Sphere(P,2.2),c0=new T.Color(TEAM[0]),c1=new T.Color(TEAM[1]);
 function people(alpha){for(const k in crowds)crowds[k].begin();cam.updateMatrixWorld();fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));let nd=0,nb=0;const pad=5;
  for(const u of S.units){if(u.gone)continue;const x=u.px+(u.x-u.px)*alpha,z=u.pz+(u.z-u.pz)*alpha;let y=u.y;let v=seen.get(u.id);if(!v)seen.set(u.id,v={a:u.anim,at:u.at,f:0,p:0,b:1});
   const c=crowds[u.kind],an=anim;if(v.at!==u.at||v.a!==u.anim){v.p=v.f;v.b=0;v.a=u.anim;v.at=u.at}v.f=frameOf(an,u.anim,(S.t-u.at)*u.rate);v.b=Math.min(1,v.b+step*(u.dead?14:8));
   P.set(x,y+.8,z);sph.radius=pad+u.size*1.5;if(!fr.intersectsSphere(sph))continue;
   if(u.dead&&S.t-u.dead>11&&!u.hero)y-=(S.t-u.dead-11)*.25;if(u.rise){const k=(S.t-u.rise)/.9;if(k<1)y-=(1-k)*1.3;else u.rise=0}
   c.put(x,y,z,u.face,v.f,v.p,v.b,c.k*u.size,u.flash*(u.hero?.1:.32),u.slow>S.t&&!u.dead?(u.team?1:2):0,u.buff>S.t||u.ward>S.t?1:0,0);
   const mate=crowds[u.kind+'~'];if(mate)mate.put(x-Math.cos(u.face)*.62*u.size-Math.sin(u.face)*.25*u.size,y,z+Math.sin(u.face)*.62*u.size-Math.cos(u.face)*.25*u.size,u.face,v.f,v.p,v.b,c.k*u.size,u.flash*.1,u.slow>S.t&&!u.dead?(u.team?1:2):0,u.buff>S.t||u.ward>S.t?1:0,0);
   if(!u.dead){const q=nd++*4,h=u.hero,col=u.team?c1:c0,D=disc.a.array,E=disc.b.array;if(nd<400){D[q]=x;D[q+1]=height(x,z)+.06;D[q+2]=z;D[q+3]=h?2.3*Math.max(.72,(u.size/1.2)**.75):1.05*Math.max(1,u.size);E[q]=col.r;E[q+1]=col.g;E[q+2]=col.b;E[q+3]=h?.95:.36}
    if(!h&&u.hp<u.max&&nb<400){const w=nb*4,B=bars.a.array;B[w]=x;B[w+1]=y+.3+1.4*u.size;B[w+2]=z;B[w+3]=u.hp/u.max;bars.b.array[nb++]=u.team}}}
  for(const u of S.support)if(u.show&&u.p.top){const q=nd++*4;if(nd<400){const col=u.team?c1:c0,D=disc.a.array,E=disc.b.array,x=u.px+(u.x-u.px)*alpha,z=u.pz+(u.z-u.pz)*alpha;D[q]=x;D[q+1]=height(x,z)+.06;D[q+2]=z;D[q+3]=u.p.r*(u.p.r>1?2.5:2);E[q]=col.r;E[q+1]=col.g;E[q+2]=col.b;E[q+3]=u.p.move==='fly'?.25:.4}}
  for(const k in crowds)crowds[k].end();disc.g.instanceCount=Math.min(400,nd);disc.a.needsUpdate=disc.b.needsUpdate=true;bars.g.instanceCount=nb;bars.a.needsUpdate=bars.b.needsUpdate=true}
 function labels(alpha){const W=cv.clientWidth,Hh=cv.clientHeight;for(const{d,u}of plates){P.set(u.px+(u.x-u.px)*alpha,u.y+u.alt+u.p.top,u.pz+(u.z-u.pz)*alpha).project(cam);const off=!u.show||P.z>1||Math.abs(P.x)>1.1||Math.abs(P.y)>1.1;d.style.display=off?'none':'';if(!off)d.style.transform=`translate(${((P.x*.5+.5)*W).toFixed(1)}px,${((-P.y*.5+.5)*Hh-14).toFixed(1)}px)`}for(const h of S.heroes){const g=tags[h.hero];P.set(h.px+(h.x-h.px)*alpha,h.y+(h.size>2?1.9:1.65)*h.size,h.pz+(h.z-h.pz)*alpha).project(cam);const off=h.dead||P.z>1||Math.abs(P.x)>1.1||Math.abs(P.y)>1.1;if(g.off!==off){g.d.style.display=off?'none':'';g.off=off}if(!off)g.d.style.transform=`translate(${((P.x*.5+.5)*W).toFixed(1)}px,${((-P.y*.5+.5)*Hh-26).toFixed(1)}px)`;if(g.said!=null&&!off){const k=(S.t-g.said)/1.6;g.u.style.opacity=k>1||k<0?0:Math.min(1,k*7,(1-k)*3.5);g.u.style.transform=`translate(-50%,${(4-k*16).toFixed(1)}px)`;if(k>1)g.said=null}const r=Math.max(0,h.hp/h.max);if(Math.abs((g.r??-1)-r)>.004){g.r=r;g.b.style.width=cards[h.hero].fill.style.width=r*100+'%';cards[h.hero].b.classList.toggle('low',r<.3)}}}
 let hudT=0;function hud(){if(film?0:performance.now()-hudT<120)return;hudT=performance.now();for(const d of[...$('feed').children]){const a=S.t-d.born;if(a>7)d.remove();else d.style.opacity=a>6.3?0:1}$('n0').textContent=S.left[0];$('n1').textContent=S.left[1];$('clock').textContent=(S.t/60|0)+':'+String(S.t%60|0).padStart(2,'0');
  const W=mc.width,H=mc.height,mX=x=>(x/HX*.5+.5)*W,mZ=z=>(z/HZ*.5+.5)*H;mx.drawImage(mp,0,0,W,H);for(const u of S.units)if(!u.dead&&!u.hero){mx.fillStyle=u.team?'#ff6a5e':'#8fc0ff';mx.fillRect(mX(u.x)-2.5,mZ(u.z)-2.5,5,5)}
  for(const u of S.support)if(u.show){mx.fillStyle=TEAM[u.team];mx.strokeStyle='#fff';mx.lineWidth=2;const q=3+u.p.r*2;mx.fillRect(mX(u.x)-q,mZ(u.z)-q,q*2,q*2);if(q>5)mx.strokeRect(mX(u.x)-q,mZ(u.z)-q,q*2,q*2)}
  for(const h of S.heroes)if(!h.dead){mx.beginPath();mx.arc(mX(h.x),mZ(h.z),9,0,7);mx.fillStyle=TEAM[h.team];mx.fill();mx.lineWidth=3;mx.strokeStyle=focus===h.hero?'#ffe08a':'#fff';mx.stroke()}else{mx.strokeStyle=TEAM[h.team];mx.lineWidth=4;const x=mX(h.x),z=mZ(h.z);mx.beginPath();mx.moveTo(x-6,z-6);mx.lineTo(x+6,z+6);mx.moveTo(x+6,z-6);mx.lineTo(x-6,z+6);mx.stroke()}
  const w=C.d*.62*cam.aspect*.5,h=C.d*.36;mx.strokeStyle='#fff';mx.lineWidth=2.5;mx.strokeRect(mX(C.x-w),mZ(C.z-h*1.15),w*2/HX*.5*W,h*2/HZ*.5*H)}
 // ---- controls
 let paused=false,speed=1,film=Q.has('film');const sp=[1,2,.5];
 $('auto').onclick=()=>auto(mode!=='auto');$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'Play':'Pause'};$('speed').onclick=()=>{speed=sp[(sp.indexOf(speed)+1)%3];$('speed').textContent='Speed '+(speed===.5?'½':speed)+'×'};$('leave').onclick=$('leave2').onclick=leave;$('same').onclick=$('same2').onclick=()=>{battle(Math.random()*1e9|0);auto(true)};
 const free=()=>{if(mode!=='free'){C.tx=C.x;C.tz=C.z;sv.x=sv.z=0;intro=0;focus=null;auto(false)}};
 const pts=new Map();let pinch=0;cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);pinch=0});
 cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];if(pts.size===1){if(mode!=='free'&&Math.hypot(dx,dy)<5)return;free();const k=C.d*.62/cv.clientHeight;C.tx-=dx*k;C.tz-=dy*k*1.25;C.tx=Math.max(-HX+6,Math.min(HX-6,C.tx));C.tz=Math.max(-HZ+6,Math.min(HZ-6,C.tz))}p[0]=e.clientX;p[1]=e.clientY;if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomBy(pinch/d);pinch=d}});
 for(const k of['pointerup','pointercancel'])cv.addEventListener(k,e=>{pts.delete(e.pointerId);pinch=0});
 const zoomBy=k=>{zoom=Math.max(.42,Math.min(2,zoom*k))};cv.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(e.deltaY*.0011))},{passive:false});
 const jump=e=>{const r=mc.getBoundingClientRect();free();C.tx=((e.clientX-r.left)/r.width*2-1)*HX;C.tz=((e.clientY-r.top)/r.height*2-1)*HZ};mc.addEventListener('pointerdown',e=>{mc.setPointerCapture(e.pointerId);jump(e)});mc.addEventListener('pointermove',e=>{if(e.buttons)jump(e)});
 const keys={};addEventListener('keydown',e=>{if(e.key==='Escape')return leave();if(e.target.tagName==='BUTTON'&&(e.key===' '||e.key==='Enter'))return;keys[e.key.toLowerCase()]=1;if(e.key===' '){e.preventDefault();$('pause').click()}});addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);
 const pan=dt=>{const x=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),z=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);if(x||z){free();C.tx+=x*dt*C.d;C.tz+=z*dt*C.d}};
 const resize=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(ratio);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};addEventListener('resize',resize);resize();
 // ---- main loop
 let last=0,idle=0,step=0,slowN=0,fn=0,ft=0,stage=0;
 function frame(dt,draw=true){step=paused?0:dt*speed*(S.over&&S.t-S.over<1.4?.35:1);acc+=step;while(acc>=1/30){S.step(1/30);acc-=1/30}pan(dt);camera(dt);overcast(dt);world.time.value+=step;for(const[x,y,z,g]of world.fires)if(step&&Math.random()<.7)fx.fire(x,y,z,g);
  if(draw){const a=acc*30;people(a);pieces.draw(S,a,step,fx,cam);fx.tick(step,S,cam,R.domElement.height/(2*Math.tan(cam.fov*Math.PI/360)));R.render(scene,cam);labels(a);hud()}else fx.tick(step,S,cam,900)}
 // if the device can't keep up, trade sharpness and grass for smoothness
 const tune=dt=>{fn++;ft+=dt;if(ft>2.5){const fps=fn/ft;fn=ft=0;if(fps<38&&stage<3&&!document.hidden){stage++;if(stage===1){ratio=Math.min(ratio,1)}else if(stage===2){if(world.grass)world.grass.visible=false;ratio=.8}else{sun.castShadow=false;ratio=.7}resize()}}};
 await cast(show.battle);battle(Q.has('seed')?+Q.get('seed'):Math.random()*1e9|0);auto(true);document.body.classList.add('live');
 $('load').style.opacity=0;setTimeout(()=>$('load').hidden=true,750);
 globalThis.beta={get S(){return S},C,frame,battle,cast,portrait,follow,auto,R,pieces,skip(t){while(S.t<t&&!S.over)S.step(1/30);intro=0;shot.until=0;C.x=C.tx},settle(n=40){for(let i=0;i<n;i++)frame(1/30,false)},free(x,z,d){free();C.x=C.tx=x;C.z=C.tz=z;zoom=d/base();C.d=C.td=d;intro=0}};
 if(!film)R.setAnimationLoop(t=>{const dt=Math.min(.05,(t-last)/1000||0);const real=(t-last)/1000;last=t;frame(dt);if(real<.5)tune(real)})
}
$('quit').onclick=leave;
start().catch(e=>{console.error(e);fail(document.createElement('canvas').getContext('webgl2')?'The battle could not load. Go back and try again.':'This browser has 3D graphics turned off, so the battle cannot run here.')});
