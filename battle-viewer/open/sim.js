// The battle itself: every hero and soldier decides for itself what to do. No drawing in here.
import {HX,HZ,BASE,FRONTS,ROADS,BLOCK,height,wet,mulberry} from './map.js';
import {createSupport} from './support.js';
const TAU=6.28318,G=20;
// Predestination: the game's battle engine has already decided who falls, in what order, to whom and with which move, and how fast each army shrinks.
// Free will: everything else (paths, targets, duels, rescues, retreats, special moves) is decided here, live, and differs every time.
const MELEE={hp:150,dmg:11,rng:1.4,spd:3.4},SHOOT={hp:100,dmg:9,rng:11,atk:['shoot'],spd:3.2,idle:'aim'};
const FOOT={chop:{...MELEE,atk:['chop','slash']},axe:{...MELEE,hp:165,dmg:16,atk:['heavy'],idle:'idle2'},spear:{...MELEE,rng:1.9,atk:['stab']},fist:{...MELEE,atk:['chop','stab']},psi:{...MELEE,hp:210,dmg:17,atk:['slash','stab']},claw:{...MELEE,hp:95,dmg:9,spd:4.4,rng:1.2,atk:['slash','chop']},orb:{...SHOOT,rng:9,shot:'orb',atk:['cast'],idle:undefined},bow:{...SHOOT,shot:'bolt'},gun:{...SHOOT,rng:9.5,shot:'laser'}};
export const ARMY={'spartans-300-film':['spear','chop'],'xerxes-infantry':['spear','bow'],'imperial-stormtroopers':['gun','gun','#ff4a3a'],'rebel-troopers':['gun','gun','#ff4a3a'],'moria-orcs':['chop','bow'],'morgul-host':['chop','bow'],'angband-host':['axe','bow'],rohirrim:['spear','bow'],'last-alliance':['chop','bow'],achaeans:['spear','bow'],'dora-milaje':['spear','spear'],'ultron-sentries':['fist','gun','#ff5a48'],'trade-federation-b1':['gun','gun','#ff4a3a'],'putty-patrol':['fist','chop'],chitauri:['gun','spear','#7fc8ff'],'crazy-88':['chop','chop'],'first-order':['gun','gun','#ff4a3a'],'gungan-grand-army':['spear','orb','#6fb8ff'],'host-of-valinor':['spear','bow'],'pandoran-riders':['bow','bow'],'protoss-zealots':['psi','psi'],'raynors-raiders':['gun','gun','#ffd060'],'zergling-brood':['claw','claw']};
const TINT={beam:'#8fe6ff',wave:'#7fd4ff',eyebeam:'#ff4030',flame:'#ff8a2a',fire:'#ff8a2a',lightning:'#9fd8ff',rune:'#ffb040',orb:'#ffd070',cosmic:'#b89aff',spell:'#ff5a4a',grip:'#b06cff',mind:'#ff8ad0',reality:'#ffa050',shadow:'#8a6ad0',web:'#f4f4f4',construct:'#5dff7a',throw:'#f0f4ff',missile:'#ffb050',gun:'#ffd060',arrow:'#a8ffce',toxin:'#a8e23a',water:'#5ab8ff',sonic:'#cfe4ff',arc:'#a8f0ff',saber:'#8fd0ff',smash:'#ffb066',quake:'#ffb066',brute:'#ffb066',ice:'#8fd4ff',whip:'#ffd25a',vines:'#7fd060',drain:'#d05aff',swoop:'#e8f0ff',swarm:'#d8c060',wind:'#dff4ff',notes:'#ffb0e0',portal:'#ffa050',ball:'#ffb066',backfire:'#ff8a2a'};
const RANGED=/^(beam|wave|eyebeam|flame|fire|lightning|rune|orb|cosmic|spell|grip|mind|reality|shadow|web|construct|throw|missile|gun|arrow|toxin|water|ice|arc|vines|drain|swarm|wind|sonic|notes|portal)$/;
const ACT={smash:'slam',quake:'slam',stomp:'slam',anvil:'slam',hand:'slam',fists:'slam',brute:'slam',beam:'lance',wave:'lance',eyebeam:'lance',arc:'lance',flame:'lance',lightning:'bolt',missile:'volley',swarm:'volley',gun:'volley',web:'volley',spell:'curse',orb:'star',fire:'star',cosmic:'star',rune:'star',toxin:'cloud',spin:'whirl',claw:'whirl',blade:'whirl',beast:'whirl',whip:'whirl',saber:'rush',blitz:'rush',combo:'rush',grip:'hold',mind:'hold',reality:'maelstrom',shadow:'maelstrom',portal:'maelstrom',sonic:'shock',wind:'shock',notes:'shock',water:'shock',ice:'shock',arrow:'rain',construct:'slam',throw:'ricochet',ball:'ricochet',vines:'hold',drain:'curse',swoop:'rush',backfire:'star'};
const SECOND={blade:'whirl',saber:'whirl',hand:'rush',fists:'rush',combo:'rush',brute:'slam',beast:'rush',whip:'whirl',blitz:'rush',beam:'lance',lightning:'bolt',gun:'volley',arrow:'rain',spell:'curse',rune:'ward',grip:'hold',web:'volley',construct:'ward',throw:'ricochet'};
const SHIELD=/ward|shield|force field|bracelets|soresu/i;
function heroStats(c){const b=c.basic.style,far=RANGED.test(b),col=c.basic.color||TINT[b]||'#ffe0a0',o={name:c.name,color:col};
 if(far){const aim=b==='gun'||b==='arrow';Object.assign(o,{hp:1900,dmg:b==='gun'?22:38,rng:b==='throw'||b==='web'?8:aim?11.5:9.5,atk:[aim?'shoot':b==='throw'?'chop':'cast'],idle:aim?'aim':undefined,shot:b==='gun'?'laser':b==='arrow'?'arrow':'orb',spd:3.9,rate:b==='gun'?1.7:1});if(b==='throw')o.block=.25}
 else Object.assign(o,{blade:{hp:2700,dmg:48,rng:1.9,atk:['chop','slash'],block:.15,spd:4,sweep:1},saber:{hp:2600,dmg:44,rng:1.9,atk:['slash','chop','stab'],block:.25,spd:4.2,sweep:1,rate:1.3},brute:{hp:3100,dmg:62,rng:1.9,atk:['heavy'],spd:3.9,sweep:1},whip:{hp:2700,dmg:40,rng:3.4,atk:['slash'],block:.2,spd:4.1,sweep:1},beast:{hp:2800,dmg:40,rng:1.7,atk:['slash','chop'],spd:4.4,rate:1.5,sweep:1},blitz:{hp:2400,dmg:34,rng:1.7,atk:['stab','slash'],spd:5.6,rate:1.9}}[b]||{hp:2600,dmg:38,rng:1.7,atk:['stab','chop'],spd:4.3,rate:1.6});
 const mv=c.moves.slice(0,2).map(m=>({name:m.name,act:SHIELD.test(m.name)?'ward':m.style==='lightning'&&m.sky?'bolt':ACT[m.style]||'slam',color:m.color||TINT[m.style]||col,sky:m.sky}));const f=SECOND[b]||'slam';
 while(mv.length<2)mv.push({name:'',act:mv[0]&&mv[0].act===f?(far?'volley':'whirl'):f,color:col});o.moves=mv;return o}
export const CLIP={idle:1.07,run:.8,walk:1.07,chop:1.07,slash:1,stab:1.2,heavy:1.63,shoot:1.07,cast:.93,block:1.07,hit:.67,cheer:1.67,dieA:.8,dieB:2.63};

export function createBattle(book,no,seed,emit=()=>{},opt={}){
 const B=book.battles[no],HERO={};B.sides.forEach((s,T)=>s.f.forEach(f=>HERO[f.id]={...heroStats(book.cast[f.id]),team:T,role:f.role,size:opt.size?opt.size(f.id):1.2}));for(const k in HERO){const h=HERO[k];h.r=Math.min(1,.2+.35*h.size);if(h.size>1.6&&h.rng<5)h.rng+=Math.min(1.8,(h.size-1.2)*.4)}
 const R=mulberry(seed),pick=a=>a[R()*a.length|0],per=opt.per||12;
 const S={t:0,units:[],squads:[],shots:[],zones:[],over:0,winner:-1,heroes:[],stand:false,done:[],n0:[0,0]};let id=0;const todo=[];
 const later=(d,f)=>todo.push([S.t+d,f]),fx=(k,o={})=>emit(k,o);
 // ---- fast neighbour lookup
 const C=3,NX=Math.ceil((HX+12)*2/C),NZ=Math.ceil((HZ+12)*2/C),grid=Array.from({length:NX*NZ},()=>[]),blk=Array.from({length:NX*NZ},()=>[]);
 const cx=x=>Math.max(0,Math.min(NX-1,(x+HX+12)/C|0)),cz=z=>Math.max(0,Math.min(NZ-1,(z+HZ+12)/C|0));
 for(const b of BLOCK)for(let j=cz(b.z-b.r-2.5);j<=cz(b.z+b.r+2.5);j++)for(let i=cx(b.x-b.r-2.5);i<=cx(b.x+b.r+2.5);i++)blk[j*NX+i].push(b);
 const near=(x,z,r,f)=>{for(let j=cz(z-r);j<=cz(z+r);j++)for(let i=cx(x-r);i<=cx(x+r);i++)for(const u of grid[j*NX+i])if(!u.dead){const d=Math.hypot(u.x-x,u.z-z);if(d<=r+(u.hero?.3:0))f(u,d)}};
 const foes=(team,x,z,r)=>{const o=[];near(x,z,r,u=>{if(u.team!==team)o.push(u)});return o},mates=(team,x,z,r)=>{const o=[];near(x,z,r,u=>{if(u.team===team)o.push(u)});return o};
 const TK={},troop=(A,k)=>TK[A+k]??=(()=>{const a=ARMY[A],d={...FOOT[k==='b'?a[1]:a[0]]};if(a[2])d.color=a[2];if(d.rng<3&&k==='a')d.block=.2;return d})();
 // ---- people
 function add(kind,team,x,z,squad){const h=HERO[kind],A=B.sides[team].army&&B.sides[team].army.id,d=h||troop(A,kind),u={id:id++,kind:h?kind:A+'-'+kind,d,hero:h?kind:null,team,x,z,y:0,vy:0,px:x,pz:z,kx:0,kz:0,vx:0,vz:0,face:team?-1.9:1.2,hp:d.hp,max:d.hp,cd:R()*.8,scan:R()*.4,busy:0,anim:'idle',at:S.t-R()*2,rate:1,tgt:null,squad,dead:0,stun:0,slow:0,buff:0,flash:0,ward:0,r:h?h.r:.46,size:h?h.size:(opt.troop?opt.troop(A):1.06)*(.96+R()*.08),wx:0,wz:0,kills:0};
  u.y=height(x,z);if(h){u.ab=[2+R()*3,5+R()*4];u.fled=0;S.heroes.push(u)}S.units.push(u);return u}
 function play(u,a,rate=1,t=0){u.anim=a;u.at=S.t;u.rate=rate;if(t)u.busy=t}
 const loop=(u,a,r=1)=>{if(u.anim!==a){u.anim=a;u.at=S.t-(a==='run'?R()*.5:0)}u.rate=r};
 function squad(team,mix,x,z,front,hero){const g={team,units:[],ax:x,az:z,dx:team?-1:1,dz:0,front,way:[],goal:null,rout:0,hero:null,size:0};S.squads.push(g);
  const n=B.sides[team].army?per:0,cols=n>9?5:4;for(let i=0;i<n;i++){const row=i/cols|0,k=mix[Math.min(mix.length-1,row)],kind=i===2?'f':Array.isArray(k)?pick(k):k,u=add(kind,team,x,z,g);u.slot=[(i%cols-(cols-1)/2)*1.35,-row*1.45];g.units.push(u)}
  if(hero)for(const h of [].concat(hero)){const u=add(h,team,x,z,g);u.slot=[(g.lead||0)*2.4-1,2];g.lead=(g.lead||0)+1;g.hero=u}
  g.size=g.units.length;const F=FRONTS[front],road=ROADS[front];g.way=(team?[...road].reverse():road).slice(1);const fi=g.way.findIndex(p=>p[0]===F.x&&p[1]===F.z);g.way=g.way.slice(0,fi+1).map(p=>[...p]);return g}
 function deploy(g,back,side){ // stand somewhere along the road to the front, already facing it
  const P=[BASE[g.team],...g.way];let L=0;const l=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);l.push(d);L+=d}
  let want=Math.max(4,L-back),i=0;while(i<l.length-1&&want>l[i])want-=l[i++];const a=P[i],b=P[i+1],k=want/l[i],dx=(b[0]-a[0])/l[i],dz=(b[1]-a[1])/l[i];
  g.ax=a[0]+(b[0]-a[0])*k-dz*side;g.az=a[1]+(b[1]-a[1])*k+dx*side;g.dx=dx;g.dz=dz;g.way=g.way.slice(i);const last=g.way.length-1;g.way=g.way.map((p,j)=>[p[0]-dz*side*(j<last?1:.8),p[1]+dx*side*(j<last?1:.8)]);
  for(const u of S.units)if(u.squad===g){[u.x,u.z]=slotAt(g,u);u.px=u.x;u.pz=u.z;u.y=height(u.x,u.z);u.face=Math.atan2(dx,dz)}}
 const slotAt=(g,u)=>[g.ax+g.dx*u.slot[1]-g.dz*u.slot[0],g.az+g.dz*u.slot[1]+g.dx*u.slot[0]];
 const LINE=['a','a','b'],WILD=['a',['a','b'],'b'];
 // five heroes lead squads down the three roads; the commander holds the camp; the reinforcement waits for the first fall; one squad a side marches up later
 [0,1].forEach(T=>{const h=B.sides[T].f.filter(f=>f.role==='hero').map(f=>f.id);for(let i=h.length;i>1;i--){const j=R()*i|0;[h[i-1],h[j]]=[h[j],h[i-1]]}const D=T?[0,2,1]:[0,1,2],P=[[D[0],[h[0]],0],[D[0],[h[1]],1],[D[1],[h[2]],0],[D[1],null,1],[D[2],[h[3],h[4]],0],[D[2],null,1]];
  P.forEach(([f,a,k])=>{const g=squad(T,k?WILD:LINE,0,0,f,a);deploy(g,(f?27:25)+k*1.5+R()*2,k?4.6:-4.6)});const g=squad(T,LINE,0,0,D[0]);deploy(g,300,3);g.fresh=1;
  const c=B.sides[T].f.find(f=>f.role==='commander');if(c){const g={team:T,units:[],ax:BASE[T][0],az:BASE[T][1],dx:T?-1:1,dz:0,front:0,way:[],goal:null,rout:0,size:0,camp:1};S.squads.push(g);const u=add(c.id,T,BASE[T][0]+(T?-3:3),BASE[T][1],g);u.slot=[0,3];u.face=T?-1.9:1.2;u.camp=1}});
 S.n0=[0,1].map(T=>S.units.filter(u=>u.team===T&&!u.hero).length);S.left=[...S.n0];
 const byId=k=>S.heroes.find(h=>h.hero===k);
 function enter(T,key){const f=B.sides[T].f.find(f=>f.role==='reinforcement');if(!f||byId(f.id)||key&&f.id!==key)return;const g=S.squads.filter(g=>g.team===T&&!g.camp&&g.units.length).sort((a,b)=>a.units.length-b.units.length)[0]||S.squads.find(g=>g.team===T);const u=add(f.id,T,BASE[T][0]+(T?-4:4),BASE[T][1]+(R()-.5)*6,g);u.slot=[0,2];u.solo=1;u.haste=S.t+9;fx('enter',{u})}
 // ---- destiny: one knockout at a time, in the engine's order
 const K=B.kos.map((k,i)=>({...k,i,t:0}));{const span=opt.span||96;K.forEach((k,i)=>{k.t=Math.max(19+(k.at-K[0].at)/(1-K[0].at||1)*span+(R()-.5)*3,i?K[i-1].t+6.2:17)})}
 S.kos=K;S.next=0;let lastT=0,lastAt=0;
 const progress=()=>{const k=K[S.next];return k?lastAt+(k.at-lastAt)*Math.min(1,Math.max(0,(S.t-lastT)/Math.max(.1,k.t-lastT))):1};
 const share=(T,p)=>{const c=B.curve[T];let f=1;for(const[a,v]of c){if(a>p)break;f=v}return f};
 S.want=T=>S.n0[T]*share(T,progress());
 const REACH=k=>k.far?10.5:0;
 // an army that has kept more people than the engine left it takes the next blows badly
 let toll=0;function attrition(dt){toll-=dt;if(toll>0)return;toll=.4;for(const T of[0,1]){let over=S.left[T]-S.want(T)-3;if(over<=0){for(const g of S.squads)if(g.team===T&&g.gone&&S.want(T)>0){g.gone=0;g.rout=0}continue}if(S.t>36&&(over>13||S.want(T)<=0)){const g=S.squads.filter(g=>g.team===T&&!g.camp&&!g.gone&&g.units.length).sort((a,b)=>(a.fight?1:0)-(b.fight?1:0)||a.units.length-b.units.length)[0];if(g&&S.t>(S['q'+T]||0)){S['q'+T]=S.t+2.5;g.gone=1;g.rout=1e9;fx('rout',{x:g.x,z:g.z,team:T})}}const M=S.units.filter(u=>u.team===T&&!u.hero&&!u.dead),L=M.filter(u=>u.hp>4);let n=Math.min(Math.ceil(over/6),Math.ceil(over)+1-(M.length-L.length));for(let i=0;i<L.length&&n>0;i++){const u=L[(i*7+(S.t*10|0))%L.length];if(foes(T,u.x,u.z,u.d.rng>5?5:2.6).length){u.hp=3;n--}}}}
 function destiny(){const k=K[S.next];if(!k)return;if(!k.far)k.far=k.look&&RANGED.test(k.look.style)?1:0;
  const lead=S.t-(k.t-13);if(lead<0)return;
  if(!k.on){k.on=1;if(k.k==null||k.k===k.v||byId(k.k)&&byId(k.k).dead){const V=byId(k.v),L=S.heroes.filter(h=>!h.dead&&h.hero!==k.v&&h.team!==HERO[k.v].team).sort((a,b)=>V?Math.hypot(a.x-V.x,a.z-V.z)-Math.hypot(b.x-V.x,b.z-V.z):0);k.k=L[0].hero}for(const q of[k.v,k.k])if(!byId(q))enter(HERO[q].team,q);const v=byId(k.v),u=byId(k.k);k.V=v;k.U=u;for(const q of[u,v]){q.flee=0;q.help=null;q.camp=0;q.squad.camp=0;q.solo=1}u.fate=v;v.fate=u;v.doomed=1;S.duel=k}
  const u=k.U,v=k.V,d=Math.hypot(u.x-v.x,u.z-v.z),rng=k.far?10.5:u.d.rng<5?u.d.rng+.7:2.6;if(S.t<k.t||k.hit)return;
  if(d<=rng&&!u.air&&!v.air){k.hit=S.t;finish(k,u,v);return}
  if(S.t>k.t+2.5&&d>rng&&!u.leap&&!u.air){const T=Math.max(.5,Math.min(1.5,d/21)),g=(d-rng*.6)/d;u.busy=0;u.stun=0;u.dash=null;u.spin=0;face(u,v);u.leap={vx:(v.x-u.x)*g/T,vz:(v.z-u.z)*g/T,end:S.t+T};u.vy=G*T/2;u.air=1;u.onLand=null;play(u,k.far?'run':'heavy',k.far?1.6:1,T);v.root=S.t+T+.4;k.leaps=(k.leaps||0)+1}}
 function finish(k,u,v){u.busy=0;u.stun=0;u.dash=u.leap=null;u.spin=0;v.dash=v.leap=null;v.spin=0;v.busy=0;v.stun=S.t+3;face(u,v);const st=k.look?k.look.style:'smash',act=ACT[st]||'slam',c=k.look&&k.look.color||TINT[st]||u.d.color;
  play(u,u.d.atk[0]==='shoot'&&k.far?'shoot':k.far?'cast':/slam/.test(act)?'heavy':'slash',1,1.25);if(k.move)fx('cast',{u,name:k.move,last:1});const H=k.far?.5:/slam/.test(act)?.62:.42;show(act,u,v,c,k,H);
  todo.push([S.t+H+(k.far?.12:0),()=>{const X=v.x,Z=v.z;v.kx=(X-u.x)*1.4;v.kz=(Z-u.z)*1.4;v.vy=5;v.air=1;fx('hit',{x:X,y:v.y+.9,z:Z,dx:X-u.x,dz:Z-u.z,big:1,team:v.team});blast(u,X,Z,3,90,{push:6,up:4});v.doomed=2;v.hp=0;die(v,u,k);u.fate=v.fate=null;S.done.push([v.hero,u.hero,k.move]);v.fate=null;lastT=S.t;lastAt=k.at;S.next++;S.duel=null;const n=K[S.next];if(n&&n.t<S.t+4.6){const s=S.t+4.6-n.t;for(let i=S.next;i<K.length;i++)K[i].t+=s}
   enter(v.team);const mates=S.heroes.filter(h=>h.team===v.team&&!h.dead);if(mates.length===1&&mates[0].d.role==='commander'){mates[0].camp=0;mates[0].squad.camp=0;mates[0].solo=1;fx('stand',{u:mates[0]})}}])}
 // what a finishing blow looks like
 function show(act,u,v,c,k,H){const y=u.y+1.1,at=(d,f)=>later(d,f),aim=()=>{const d=Math.hypot(v.x-u.x,v.z-u.z)||1;return[(v.x-u.x)/d,(v.z-u.z)/d,d]};
  if(act==='lance')at(H,()=>{const[dx,dz,d]=aim();fx('lance',{x:u.x,y,z:u.z,dx,dz,len:d+3,color:c})});
  else if(act==='bolt')at(H,()=>k.look.sky||u.d.shot?fx('sky',{x:v.x,z:v.z,r:2.4,color:c}):fx('chain',{P:[[u.x,y+.4,u.z],[v.x,v.y+.9,v.z]],color:c}));
  else if(act==='star'){fx('meteor',{x:v.x,z:v.z,r:3.4,t:H+.05,color:c});at(H+.1,()=>fx('boom',{x:v.x,z:v.z,r:3.4,color:c}))}
  else if(act==='hold'||act==='maelstrom'){fx('bind',{u:v,t:H+.2,color:c});v.vy=4;v.air=1;at(H+.1,()=>fx('burst',{x:v.x,z:v.z,r:3,color:c}))}
  else if(act==='shock'||act==='ward')at(H,()=>fx('shock',{x:k.far?v.x:u.x,z:k.far?v.z:u.z,r:4,color:c}));
  else if(act==='volley'||act==='curse'||act==='ricochet'||act==='rain')for(let i=0;i<(act==='volley'?5:act==='rain'?7:1);i++)at(H*.3+i*.07,()=>shoot(u,v,u.d.shot||'orb',1,act==='volley'?(i-2)*.9:0,c));
  else if(act==='cloud')at(H,()=>fx('cloud',{x:v.x,z:v.z,r:2.6,t:2.4,color:c}));
  else if(act==='slam')at(H,()=>fx('slam',{x:v.x,z:v.z,r:3,color:c}));
  else at(H-.12,()=>{fx('slash',{u,color:c,big:1});fx('spin',{u,color:c})})}

 // ---- harm
 function knock(u,x,z,force,up){const m=u.hero?.45:1,d=Math.hypot(u.x-x,u.z-z)||.1;u.kx+=(u.x-x)/d*force*m;u.kz+=(u.z-z)/d*force*m;if(up){u.vy=Math.max(u.vy,up*(u.hero?.6:1));u.air=1}}
 function hurt(u,dmg,src,o={}){if(u.dead||S.over)return;if(u.hero){const low=u.hp/u.max;if(u.doomed!==1){if(low<.4)dmg*=.4}else dmg*=1.5}else if(src){const over=S.left[u.team]-S.want(u.team);if(over>3)dmg*=Math.min(5,1+(over-3)*.4);else if(over<0)dmg*=.3}if(u.ward>S.t)dmg*=.5;if(src&&src.buff>S.t)dmg*=1.35;
  if(o.melee&&!u.busy&&u.d.block&&R()<u.d.block){play(u,'block',1.6,.42);fx('block',{x:u.x,y:u.y+.9,z:u.z});return}
  u.hp-=dmg;if(u.hero)u.hp=Math.max(u.hp,u.max*.07);else if(u.hp<=0&&S.left[u.team]-1<S.want(u.team)-1.5)u.hp=u.max*(.3+R()*.4);u.flash=Math.max(u.flash,Math.min(1,dmg/12));u.last=src;u.hitAt=S.t;if(o.stun){u.stun=Math.max(u.stun,S.t+o.stun*(u.hero?.55:1))}if(o.slow)u.slow=Math.max(u.slow,S.t+o.slow);
  if(o.melee||o.bolt)fx('hit',{x:u.x,y:u.y+.85*u.size,z:u.z,dx:src?u.x-src.x:0,dz:src?u.z-src.z:0,big:!!(src&&src.hero),team:u.team});
  if(u.hp<=0&&!u.hero)die(u,src);else if(!u.busy&&!u.hero&&(dmg>25||R()<.25))play(u,'hit',1.6,.3);if(u.tgt==null&&src)u.tgt=src}
 function die(u,src,k){if(!u.hero)S.left[u.team]--;u.dead=S.t||.01;u.hp=0;u.busy=0;play(u,u.vy>2||R()<.6?'dieA':'dieB',1.1);if(src)src.kills++;fx('die',{u,src,k});}
 // ---- special moves: [when is it worth it, wait, do it]
 const dense=(u,r,area)=>{let best=null,bs=0;const c=foes(u.team,u.x,u.z,r);for(const e of c){if(e.dead)continue;let s=0;near(e.x,e.z,area,q=>{if(q.team!==u.team)s+=q.hero?3.2:1});if(s>bs){bs=s;best=e}}return[best,bs]};
 const cast=(u,a,rate,t,hit,f)=>{u.vx=u.vz=0;play(u,a,rate,t);later(hit,()=>{if(!u.dead&&u.stun<S.t)f()})};
 const face=(u,e)=>{u.face=Math.atan2(e.x-u.x,e.z-u.z)};
 const blast=(u,x,z,r,dmg,o)=>{for(const e of foes(u.team,x,z,r)){knock(e,x,z,o.push||0,o.up||0);hurt(e,dmg*(e.hero?1:o.troop||.62),u,o)}};
 const ACTS={ // [wait, do it]; every special move is one of these, in the character's own colour and name
 slam:[10,(u,t,m)=>{if(!t||t.d2>11)return 0;const e=t.e;if(t.d2>3.4&&!u.d.shot){const x=e.x,z=e.z,T=.75;face(u,e);u.leap={vx:(x-u.x)/T,vz:(z-u.z)/T,end:S.t+T};u.vy=G*T/2;u.air=1;play(u,'heavy',1.15,T+.35);u.onLand=()=>{fx('slam',{x:u.x,z:u.z,r:4.2,color:m.color});blast(u,u.x,u.z,4.2,100,{push:7,up:6,stun:.5})};return 1}
   face(u,e);const X=e.x,Z=e.z;cast(u,'heavy',1.3,1.15,.52,()=>{fx('slam',{x:X,z:Z,r:4,color:m.color});blast(u,X,Z,4,105,{push:9,up:5,stun:.6})});return 1}],
 whirl:[13,(u,t,m)=>{if(foes(u.team,u.x,u.z,3.4).length<3)return 0;u.spin=S.t+1.9;play(u,'slash',0.001,1.9);u.at=S.t-430;for(let i=0;i<7;i++)later(.15+i*.26,()=>{if(u.dead||u.spin<S.t-.2)return;fx('spin',{u,color:m.color});blast(u,u.x,u.z,3.3,32,{push:3.4,up:i%3===2?3.5:0})});return 1}],
 rush:[9,(u,t,m)=>{let e=null,b=9e9;for(const q of foes(u.team,u.x,u.z,11)){const s=q.hp/(q.hero?14:1)+(q.d.rng>5?-30:0)+Math.hypot(q.x-u.x,q.z-u.z)*2;if((q.hero||q.hp>30)&&s<b){b=s;e=q}}if(!e)return 0;face(u,e);const d=Math.hypot(e.x-u.x,e.z-u.z);u.dash={dx:Math.sin(u.face),dz:Math.cos(u.face),v:19,end:S.t+Math.max(.12,(d-1)/19),hit:new Set(),soft:1};play(u,'run',2.2,u.dash.end-S.t);u.tgt=e;const T=u.dash.end-S.t;for(let i=0;i<4;i++)later(T+.05+i*.14,()=>{if(u.dead||e.dead)return;face(u,e);play(u,i%2?'slash':'stab',2.4,.2);fx('slash',{u,color:m.color,big:1});if(Math.hypot(e.x-u.x,e.z-u.z)<3.4){hurt(e,e.hero?42:45,u,{bolt:1,stun:.25});knock(e,u.x,u.z,i===3?6:.6,i===3?3:0)}});return 1}],
 lance:[9,(u,t,m)=>{if(!t||t.d2>13)return 0;const e=t.e;face(u,e);const y=u.y+1.1;cast(u,u.d.atk[0]==='shoot'?'shoot':'cast',.9,1,.45,()=>{const dx=Math.sin(u.face),dz=Math.cos(u.face),hit=new Set();fx('lance',{x:u.x,y,z:u.z,dx,dz,len:15,color:m.color});for(let k=1;k<15;k++)for(const q of foes(u.team,u.x+dx*k,u.z+dz*k,1.2))if(!hit.has(q)){hit.add(q);knock(q,u.x,u.z,5,2);hurt(q,q.hero?120:80,u,{bolt:1})}});return 1}],
 bolt:[9,(u,t,m)=>{if(!t||t.d2>13||foes(u.team,u.x,u.z,13).length<3)return 0;const first=t.e;face(u,first);cast(u,u.d.shot?'cast':'cheer',.9,1,.42,()=>{if(m.sky||!u.d.shot){foes(u.team,first.x,first.z,6).sort((a,b)=>(b.hero?1:0)-(a.hero?1:0)).slice(0,4).forEach((q,i)=>later(i*.14,()=>{if(q.dead)return;fx('sky',{x:q.x,z:q.z,r:1.6,color:m.color});blast(u,q.x,q.z,1.7,85,{push:3,up:4,stun:.5})}));return}
   const hit=[],P=[[u.x,u.y+1.6,u.z]];let e=first;for(let i=0;i<7&&e;i++){hit.push(e);P.push([e.x,e.y+.9,e.z]);let n=null,b=6.5;near(e.x,e.z,6.5,(q,d)=>{if(q.team!==u.team&&!hit.includes(q)&&d<b){b=d;n=q}});e=n}fx('chain',{P,color:m.color});for(const q of hit){hurt(q,88,u,{stun:.45});knock(q,u.x,u.z,2,2.5)}});return 1}],
 ricochet:[8,(u,t,m)=>{if(!t||t.d2>12)return 0;const e=t.e;face(u,e);cast(u,'chop',1.3,.8,.3,()=>{const hit=[];let a=u,b=e,T=0;for(let i=0;i<5&&b;i++){hit.push(b);const A=a,Bq=b;later(T,()=>{if(!Bq.dead)shoot(u,Bq,'orb',70,0,m.color,A)});T+=Math.hypot(b.x-a.x,b.z-a.z)/16+.05;let n=null,w=7;near(b.x,b.z,7,(q,d)=>{if(q.team!==u.team&&!hit.includes(q)&&d<w){w=d;n=q}});a=b;b=n}});return 1}],
 volley:[9,(u,t,m)=>{if(!t||t.d2>13)return 0;const e=t.e;face(u,e);const L=foes(u.team,e.x,e.z,4.5).slice(0,8);cast(u,u.d.atk[0]==='shoot'?'shoot':'cast',.8,1.2,.25,()=>{for(let i=0;i<8;i++)later(i*.1,()=>{const q=L[i%L.length]||e;if(!u.dead&&!q.dead)shoot(u,q,u.d.shot==='laser'?'laser':'orb',30,(i%3-1)*1.6,m.color)})});return 1}],
 curse:[7,(u,t,m)=>{if(!t||t.d2>12)return 0;const e=t.e;face(u,e);cast(u,'cast',1,.9,.3,()=>{fx('chain',{P:[[u.x+Math.sin(u.face)*.7,u.y+1.2,u.z+Math.cos(u.face)*.7],[e.x,e.y+.9,e.z]],color:m.color});blast(u,e.x,e.z,1.8,110,{push:7,up:4,stun:.7})});return 1}],
 star:[11,(u,t,m)=>{const[e,s]=dense(u,13,4.4);if(s<3)return 0;face(u,e);const x=e.x,z=e.z;cast(u,u.d.shot?'cast':'cheer',.8,1.1,.45,()=>{fx('meteor',{x,z,r:4.6,t:.9,color:m.color});later(.9,()=>{fx('boom',{x,z,r:4.6,color:m.color});blast(u,x,z,4.6,130,{push:9,up:8,stun:.4})})});return 1}],
 cloud:[12,(u,t,m)=>{const[e,s]=dense(u,13,4);if(s<3)return 0;face(u,e);const x=e.x,z=e.z;cast(u,'cast',.9,.9,.4,()=>{fx('cloud',{x,z,r:4.3,t:5,color:m.color});for(let i=0;i<10;i++)later(.4+i*.5,()=>blast(u,x,z,4.3,17,{slow:.8}))});return 1}],
 hold:[9,(u,t,m)=>{if(!t||t.d2>12)return 0;const L=foes(u.team,t.e.x,t.e.z,2.6).slice(0,4);face(u,t.e);cast(u,'cast',.8,1.3,.3,()=>{for(const q of L){if(q.dead)continue;fx('bind',{u:q,t:.8,color:m.color});q.vy=5.5;q.air=1;q.stun=S.t+1.1;later(.75,()=>{if(q.dead)return;fx('shock',{x:q.x,z:q.z,r:1.6,color:m.color});hurt(q,q.hero?120:75,u);knock(q,u.x,u.z,10,2)})}});return 1}],
 maelstrom:[14,(u,t,m)=>{const[e,s]=dense(u,13,5);if(s<4)return 0;face(u,e);const x=e.x,z=e.z;cast(u,'cast',.75,1.2,.5,()=>{const T=2.6;fx('vortex',{x,z,r:5.6,t:T,color:m.color});S.zones.push({end:S.t+T,step(dt){for(const q of foes(u.team,x,z,5.6)){const d=Math.hypot(q.x-x,q.z-z)||.1,w=q.hero?.45:1,ix=(x-q.x)/d,iz=(z-q.z)/d;q.kx+=(ix*16-iz*13)*w*dt;q.kz+=(iz*16+ix*13)*w*dt;if(!q.hero&&q.y<height(q.x,q.z)+1.1+q.id%5*.35){q.vy=Math.max(q.vy,2.6);q.air=1}hurt(q,16*dt,u)}},stop(){fx('burst',{x,z,r:5.4,color:m.color});blast(u,x,z,5.4,78,{push:12,up:6,stun:.5})}})});return 1}],
 shock:[11,(u,t,m)=>{if(foes(u.team,u.x,u.z,5).length<2)return 0;cast(u,'cheer',1.6,.8,.3,()=>{fx('shock',{x:u.x,z:u.z,r:6.5,color:m.color});blast(u,u.x,u.z,6.5,70,{push:10,up:3.5,stun:.6})});return 1}],
 rain:[12,(u,t,m)=>{const[e,s]=dense(u,15,4.4);if(s<3)return 0;face(u,e);const x=e.x,z=e.z;cast(u,'shoot',.8,1,.35,()=>{fx('rain',{x,z,r:4.6,t:2.3,color:m.color});for(let i=0;i<9;i++)later(.55+i*.22,()=>blast(u,x,z,4.6,19,{slow:.6}))});return 1}],
 ward:[18,(u,t,m)=>{const M=mates(u.team,u.x,u.z,7);if(M.length<4&&u.hp>u.max*.6||!foes(u.team,u.x,u.z,9).length)return 0;cast(u,'cheer',1.3,1,.35,()=>{fx('ward',{x:u.x,z:u.z,r:7,color:m.color});u.ward=S.t+5;for(const a of mates(u.team,u.x,u.z,7)){a.ward=S.t+5;a.hp=Math.min(a.max,a.hp+(a.hero?120:35))}});return 1}]};
 const usePower=(u,i,t)=>{const m=u.d.moves[i],A=ACTS[m.act]||ACTS.slam;if(!A[1](u,t,m))return 0;fx('cast',{u,name:m.name});return A[0]};
 function shoot(u,e,kind,dmg,curve=0,col,from=u){const d=Math.hypot(e.x-from.x,e.z-from.z);S.shots.push({x:from.x+Math.sin(u.face)*.6,y:from.y+1*u.size,z:from.z+Math.cos(u.face)*.6,sx:from.x,sz:from.z,sy:from.y+1*from.size,col:kind==='bolt'?null:col||u.d.color,t:0,T:Math.max(.12,d/(kind==='laser'?30:kind==='bolt'||kind==='arrow'?22:14)),e,u,kind,dmg,curve,arc:kind==='bolt'?d*.09:kind==='arrow'?d*.05:kind==='laser'?0:.3})}
 const strike=(u,e)=>{const a=pick(u.d.atk),rate=(u.d.rate||1)*(u.hero?1.25:1.1)*(u.buff>S.t?1.15:1),L=CLIP[a]/rate;face(u,e);play(u,a,rate,L*.9);u.cd=u.hero?.12+R()*.2:.35+R()*.6;const by=S.t;
  later(L*.42,()=>{if(u.dead||u.at!==by)return;if(u.d.shot){if(!e.dead)shoot(u,e,u.d.shot,u.d.dmg*(.85+R()*.3));return}
   fx('slash',{u,color:u.hero?u.d.color:'#ffffff',big:u.hero?1:0});if(u.d.sweep){for(const q of foes(u.team,u.x+Math.sin(u.face)*1.2,u.z+Math.cos(u.face)*1.2,1.7)){hurt(q,u.d.dmg*(q===e?1:.65),u,{melee:1});knock(q,u.x,u.z,q.hero?1.4:3.4,!q.hero&&R()<.18?4:0)}}
   else if(!e.dead&&Math.hypot(e.x-u.x,e.z-u.z)<u.d.rng+1){hurt(e,u.d.dmg*(.8+R()*.4),u,{melee:1});knock(e,u.x,u.z,1.1,0)}})};
 // ---- the bigger picture: where squads go next
 let think=0;
 const pres=(team,x,z,r)=>{let s=0;near(x,z,r,u=>{if(u.team===team)s+=u.hero?5:1});return s};
 function strategy(){for(const g of S.squads){if(g.camp)continue;g.units=g.units.filter(u=>!u.dead);if(!g.units.length&&!(g.hero&&!g.hero.dead))continue;const L=S.units.filter(u=>u.squad===g&&!u.dead&&!u.flee);if(!L.length)continue;let x=0,z=0;for(const u of L){x+=u.x;z+=u.z}x/=L.length;z/=L.length;g.x=x;g.z=z;
   const enemy=pres(1-g.team,x,z,13);g.fight=enemy>0;
   if(!S.stand&&g.units.length&&g.units.length<=g.size*.25&&enemy>4&&!mates(g.team,x,z,13).some(u=>u.hero)&&!g.broke){g.broke=1;g.rout=S.t+6.5;fx('rout',{x,z,team:g.team})}
   if(g.rout&&S.t>g.rout){g.rout=0;let b=null,bd=1e9;for(const o of S.squads)if(o!==g&&o.team===g.team&&o.x!=null&&(o.units.length>3||o.hero&&!o.hero.dead)){const d=Math.hypot(o.x-x,o.z-z);if(d<bd){bd=d;b=o}}if(b){for(const u of g.units){u.squad=b;b.units.push(u)}g.units=[]}}
   if(g.fight){g.ax+=(x-g.ax)*.5;g.az+=(z-g.az)*.5;g.calm=S.t}
   else if((!g.way.length&&S.t-(g.calm||0)>1.2)||S.stand){let b=null,bd=1e9;for(const u of S.units)if(u.team!==g.team&&!u.dead&&!(u.flee&&u.hero&&!S.stand)){const d=Math.hypot(u.x-x,u.z-z)-(u.hero?6:0);if(d<bd){bd=d;b=u}}if(b)g.way=[[b.x,b.z]]}}
  // a hero in trouble calls friends over
  for(const h of S.heroes)if(!h.dead&&!h.flee&&!h.help){const m=pres(1-h.team,h.x,h.z,9);if(m)continue;for(const a of S.heroes)if(a!==h&&a.team===h.team&&!a.dead&&!a.flee&&!S.heroes.some(q=>q.help===a)){const d=Math.hypot(a.x-h.x,a.z-h.z);if(d<48&&d>10&&pres(1-a.team,a.x,a.z,9)>pres(a.team,a.x,a.z,9)+2){h.help=a;h.helpT=S.t+14;fx('help',{u:h,a});break}}}}
 const steer=(u,x,z,k=1)=>{const dx=x-u.x,dz=z-u.z,d=Math.hypot(dx,dz)||.01;u.wx=dx/d*k;u.wz=dz/d*k;return d};
 function mind(u,dt){const d=u.d;u.wx=u.wz=0;const g=u.squad;
  if(u.fate){const e=u.fate,q=Math.hypot(e.x-u.x,e.z-u.z),k=S.duel;u.tgt=e;if(u.root>S.t){face(u,e);return}const want=u===k.U?(k.far?8.5:d.rng<5?d.rng:2.4):Math.max(d.rng,2);if(q>want){steer(u,e.x,e.z,q>13?1.75:1.2);return}u.ab[0]-=dt;u.ab[1]-=dt;for(let i=0;i<2;i++)if(u.ab[i]<=0){const c=S.t<k.t-1.6&&q<12?usePower(u,i,{e,d2:q}):0;if(c){u.ab[i]=c;u.ab[1-i]=Math.max(u.ab[1-i],2);return}u.ab[i]=.4}face(u,e);if(u.cd<=0)strike(u,e);return}
  if(u.camp){const e=foes(u.team,u.x,u.z,9)[0];if(!e){const q=Math.hypot(BASE[u.team][0]+(u.team?-3:3)-u.x,BASE[u.team][1]-u.z);if(q>1.5)steer(u,BASE[u.team][0]+(u.team?-3:3),BASE[u.team][1],.7);return}}
  if(u.hero){ // heroes: run when hurt, help friends, use special moves
   if(!u.flee&&!S.stand&&u.hp<u.max*.27&&S.t>(u.rest||0)&&S.t-(u.hitAt||0)<2&&!u.camp&&d.role!=='commander'){u.flee=1;u.fled++;u.rest=S.t+30;u.help=null;fx('flee',{u})}
   if(u.flee){const b=BASE[u.team],q=steer(u,b[0],b[1],1.12);if(q<5){u.hp=Math.min(u.max,u.hp+u.max*.16*dt);u.wx=u.wz=0;if((R()*8|0)===0)fx('mend',{x:u.x,y:u.y,z:u.z});if(u.hp>u.max*.85){u.flee=0;fx('back',{u});u.solo=1}}else if(S.t-(u.hitAt||0)>4)u.hp=Math.min(u.max,u.hp+u.max*.012*dt);return}
   u.ab[0]-=dt;u.ab[1]-=dt}
  else if(g.rout>S.t){const b=BASE[u.team];if(steer(u,b[0],b[1],1.25)<7&&g.gone&&!u.gone){u.gone=1;u.dead=S.t-20;S.left[u.team]--}return}
  u.scan-=dt;if(u.tgt&&(u.tgt.dead||Math.hypot(u.tgt.x-u.x,u.tgt.z-u.z)>(u.hero?19:14)))u.tgt=null;
  if(u.scan<=0||!u.tgt){u.scan=.35+R()*.35;let b=null,bd=1e9;const see=d.rng>5?d.rng+2:u.hero?11:8.5;
   near(u.x,u.z,see,(e,q)=>{if(e.team===u.team)return;let s=q+(e.crowd||0)*(d.rng>5?.1:.75)*(e===u.tgt?0:1);if(e===u.tgt)s-=1.4;if(u.hero)s-=e.hero?4.5+(1-e.hp/e.max)*5:0;else if(e.hero)s-=.6;if(s<bd){bd=s;b=e}});u.tgt=b}
  const e=u.tgt;if(e)e.crowd=(e.crowd||0)+1;
  if(e){const q=Math.hypot(e.x-u.x,e.z-u.z);
   if(u.hero){const t={e,d2:q};for(let i=0;i<2;i++)if(u.ab[i]<=0){const c=usePower(u,i,t);if(c){u.ab[i]=c*(.85+R()*.3);const j=1-i;u.ab[j]=Math.max(u.ab[j],2.2);return}u.ab[i]=.3}}
   const rng=d.rng+(e.hero?.25:0)+(u.hero?.1:0);
   if(d.rng>5&&q<4.2&&(u.hero||R()<.9)&&!(u.kite>S.t)){u.kite=S.t+(u.hero?2.2:3.5);u.kiteEnd=S.t+(u.hero?.9:.7)}
   if(u.kiteEnd>S.t){steer(u,u.x*2-e.x,u.z*2-e.z,.95);return}
   if(q>rng){const k=q<5&&d.rng<5?((u.id%7)-3)*.16:0,dx=(e.x-u.x)/q,dz=(e.z-u.z)/q;u.wx=dx-dz*k;u.wz=dz+dx*k;return}
   face(u,e);if(u.cd<=0)strike(u,e);return}
  if(u.help){if(u.help.dead||S.t>u.helpT||steer(u,u.help.x,u.help.z)<5)u.help=null;return}
  const[sx,sz]=u.solo||S.stand&&u.hero?(()=>{let b=null,bd=1e9;for(const h of S.units)if(h.team!==u.team&&!h.dead&&(h.hero||bd>1e8)){const q=Math.hypot(h.x-u.x,h.z-u.z)+(h.flee?60:0);if(q<bd){bd=q;b=h}}return b?[b.x,b.z]:[u.x,u.z]})():slotAt(g,u);
  const q=Math.hypot(sx-u.x,sz-u.z);if(q>.35)steer(u,sx,sz,Math.min(1.18,.35+q*.45))}
 // walkers, tanks, beasts and flyers: they have their own dice, so a battle without them runs as it always did
 const support=createSupport(S,B,{near,foes,knock,hurt,later,fx,R:mulberry(seed^0x5a17)});
 // ---- one tick
 S.step=dt=>{S.t+=dt;for(let i=todo.length-1;i>=0;i--)if(todo[i][0]<=S.t){const f=todo[i][1];todo.splice(i,1);f()}
  for(const c of grid)c.length=0;for(const u of S.units){if(!u.dead)grid[cz(u.z)*NX+cx(u.x)].push(u);u.crowd=u.crowd>0?u.crowd*.9:0}
  for(let i=S.zones.length-1;i>=0;i--){const z=S.zones[i];if(S.t>=z.end){z.stop&&z.stop();S.zones.splice(i,1)}else z.step(dt)}
  think-=dt;if(think<=0){think=.6;strategy()}destiny();attrition(dt);support(dt);
  for(const g of S.squads)if(!g.camp&&!g.fight&&g.way.length){const w=g.way[0],dx=w[0]-g.ax,dz=w[1]-g.az,d=Math.hypot(dx,dz)||.01;if(d<(g.way.length>1?3:1.6)){g.way.shift();continue}const lag=g.x==null?0:Math.hypot(g.ax-g.x,g.az-g.z),k=Math.min(1,dt*1.6);g.dx+=(dx/d-g.dx)*k;g.dz+=(dz/d-g.dz)*k;const n=Math.hypot(g.dx,g.dz)||1;g.dx/=n;g.dz/=n;const v=(g.fresh?3.5:2.9)*(lag>5.5?.25:1);g.ax+=dx/d*v*dt;g.az+=dz/d*v*dt}
  for(const u of S.units){u.px=u.x;u.pz=u.z;u.flash=Math.max(0,u.flash-dt*6);if(u.dead){if(u.y>height(u.x,u.z)||u.vy>0){u.vy-=G*dt;u.y+=u.vy*dt;const h=height(u.x,u.z);if(u.y<h){u.y=h;u.vy=0}}else u.y=height(u.x,u.z);u.x+=u.kx*dt;u.z+=u.kz*dt;const f=Math.exp(-4*dt);u.kx*=f;u.kz*=f;continue}
   if(u.cd>0)u.cd-=dt;const held=u.stun>S.t||u.air;
   if(u.busy>0)u.busy-=dt;
   if(S.over){if(u.team===S.winner&&!u.air){u.wx=u.wz=0;if(u.busy<=0)loop(u,'cheer',1)}else if(!u.air){steer(u,...BASE[u.team],1.1);u.busy=0}}
   else if(u.busy<=0&&!held)mind(u,dt);else u.wx=u.wz=0;
   if(u.spin>S.t){u.face+=dt*15;const e=u.tgt;if(e&&!e.dead){const q=Math.hypot(e.x-u.x,e.z-u.z);if(q>1.2){u.wx=(e.x-u.x)/q*.8;u.wz=(e.z-u.z)/q*.8}}}
   const slow=(u.slow>S.t&&!u.fate?.5:1)*(u.haste>S.t?1.6:1)*(wet(u.x,u.z)?.72:1),sp=u.d.spd*slow,k=Math.min(1,dt*9);u.vx+=(u.wx*sp-u.vx)*k;u.vz+=(u.wz*sp-u.vz)*k;
   let mx=u.vx+u.kx,mz=u.vz+u.kz;
   if(u.dash){const D=u.dash;mx=D.dx*D.v;mz=D.dz*D.v;fx('dash',{u});for(const e of foes(u.team,u.x+D.dx*.8,u.z+D.dz*.8,1.5))if(!D.hit.has(e)){D.hit.add(e);knock(e,u.x-D.dx,u.z-D.dz,8,5);if(D.soft&&e===u.tgt)continue;hurt(e,D.soft?30:72,u,{stun:D.soft?.2:.8,bolt:1})}if(S.t>D.end){u.dash=null;u.busy=0;if(!D.soft)fx('slam',{x:u.x,z:u.z,r:2.6,color:'#ffe08a',small:1})}}
   if(u.leap){mx=u.leap.vx;mz=u.leap.vz;if(S.t>u.leap.end)u.leap=null}
   u.x+=mx*dt;u.z+=mz*dt;const f=Math.exp(-(u.air?1.2:6)*dt);u.kx*=f;u.kz*=f;
   if(!u.leap)for(const b of blk[cz(u.z)*NX+cx(u.x)]){const dx=u.x-b.x,dz=u.z-b.z,m=b.r+.4,d=Math.hypot(dx,dz)||.01;if(d<m){const px=dx/d,pz=dz/d;u.x=b.x+px*m;u.z=b.z+pz*m;const s=(u.wx*-pz+u.wz*px)>=0?1:-1,sl=(Math.abs(u.wx)+Math.abs(u.wz))*u.d.spd*.8*dt;u.x+=-pz*s*sl;u.z+=px*s*sl}}
   u.x=Math.max(-HX+4,Math.min(HX-4,u.x));u.z=Math.max(-HZ+4,Math.min(HZ-4,u.z));
   const h=height(u.x,u.z);if(u.air||u.y>h+.6){u.vy-=G*dt;u.y+=u.vy*dt;if(u.y<=h&&u.vy<0){u.y=h;u.vy=0;u.air=0;fx('land',{x:u.x,z:u.z,big:u.hero?1:0});if(u.onLand){u.onLand();u.onLand=null}}}else u.y+=(h-u.y)*Math.min(1,dt*14);
   if(u.busy<=0&&!u.air&&!(S.over&&u.team===S.winner)){const v=Math.hypot(u.vx,u.vz);if(v>.55){loop(u,'run',Math.max(.3,v/3.3*Math.max(.45,Math.min(1.7,(1.2/u.size)**.6))));if(!u.spin||u.spin<S.t){let a=Math.atan2(u.vx,u.vz)-u.face;a=Math.atan2(Math.sin(a),Math.cos(a));u.face+=a*Math.min(1,dt*9)}}else loop(u,u.d.idle&&u.tgt?u.d.idle:'idle')}
   if(u.stun>S.t&&!u.air&&u.busy<=0&&u.anim!=='hit')play(u,'hit',.7)}
  // bodies push each other apart
  for(const c of grid)for(const a of c){if(a.air)continue;const X=cx(a.x),Z=cz(a.z);for(let j=Math.max(0,Z-1);j<=Math.min(NZ-1,Z+1);j++)for(let i=Math.max(0,X-1);i<=Math.min(NX-1,X+1);i++)for(const b of grid[j*NX+i]){if(b.id<=a.id||b.air||b.dead)continue;const dx=b.x-a.x,dz=b.z-a.z,m=a.r+b.r,q=dx*dx+dz*dz;if(q<m*m&&q>1e-6){const d=Math.sqrt(q),p=(m-d)/d*.32,wa=a.hero?.35:1,wb=b.hero?.35:1;a.x-=dx*p*wa;a.z-=dz*p*wa;b.x+=dx*p*wb;b.z+=dz*p*wb}}}
  for(let i=S.shots.length-1;i>=0;i--){const s=S.shots[i];s.t+=dt;const k=Math.min(1,s.t/s.T),ty=s.e.y+.85*s.e.size,o=Math.sin(k*3.1416),dx=s.e.x-s.sx,dz=s.e.z-s.sz,d=Math.hypot(dx,dz)||1;s.lx=s.x;s.ly=s.y;s.lz=s.z;s.x=s.sx+dx*k-dz/d*s.curve*o;s.z=s.sz+dz*k+dx/d*s.curve*o;s.y=s.sy+(ty-s.sy)*k+s.arc*o;if(k>=1){S.shots.splice(i,1);if(!s.e.dead){fx('splash',{x:s.x,y:s.y,z:s.z,kind:s.kind,col:s.col});hurt(s.e,s.dmg,s.u,{bolt:s.kind!=='orb'?1:0});if(s.kind==='orb')knock(s.e,s.sx,s.sz,2,0)}}}
  for(let i=S.units.length-1;i>=0;i--){const u=S.units[i];if(u.dead&&!u.hero&&(u.gone||S.t-u.dead>16)){S.units.splice(i,1);fx('remove',{u})}}
  if(!S.over&&S.next>=K.length){S.over=S.t;S.winner=B.winner;S.zones.length=0;todo.length=0;for(const u of S.units){u.busy=0;u.spin=0;u.tgt=null;u.dash=u.leap=null}fx('over',{winner:S.winner})}};
 S.count=T=>S.units.reduce((n,u)=>n+(u.team===T&&!u.dead?1:0),0);
 return S}
