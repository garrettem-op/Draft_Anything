// Army support pieces on the open field (AT-ATs, tanks, eagles, trolls...): where they go and when they strike. No drawing in here.
// They fight soldiers only. How many soldiers an army may lose is already decided (sim.js), and heroes are never touched,
// so nothing a support piece does can change a knockout, its order or the winner. Which piece an army brings comes from the engine.
import {BASE,BLOCK,HX,HZ,height} from './map.js';
const cl=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
// n: how many. spd: walking speed. turn: how fast it turns. r: room it takes. back/side: its place behind its squad.
// range, cd, wind: how far it shoots, the wait between attacks, the wind-up. gun: [forward, up] of the muzzle. shot: [look, colour, speed, how many].
// hit: [radius, harm, push, lift]. top: height of its name tag.
export const PIECES={
 'AT-AT walker':{fig:'atat',n:1,move:'march',spd:2.3,turn:.5,r:2.6,back:9,range:24,cd:3.2,wind:.7,gun:[5.3,4.9],shot:['bolt','#ff4a3a',34,2],hit:[2.6,95,8,6],top:8},
 'AT-M6 walker':{fig:'atm6',n:1,move:'march',spd:2.2,turn:.45,r:2.8,back:9.5,range:25,cd:4,wind:1.1,gun:[3.6,7.7],shot:['beam','#ff5a3a',70,1],hit:[3.3,120,10,8],big:1,top:8.8},
 'AT-ST walker':{fig:'atst',n:2,move:'march',spd:2.8,turn:1.4,r:1.4,back:5,range:17,cd:2.4,wind:.45,gun:[2.1,3.4],shot:['bolt','#ff4a3a',32,2],hit:[1.9,80,6,5],top:6.1},
 'Dragoon':{fig:'dragoon',n:2,move:'march',spd:2.8,turn:1.8,r:1.5,back:4.5,range:16,cd:2.8,wind:.55,gun:[1.7,2.5],shot:['orb','#58c8ff',17,1],hit:[2.1,85,6,5],top:4.2},
 'AAT battle tank':{fig:'aat',n:2,move:'drive',spd:2.9,turn:.9,r:2,back:5.5,range:18,cd:2.8,wind:.5,gun:[3.6,2.2],shot:['bolt','#ff5a3a',34,1],hit:[2.4,90,8,6],top:3.7},
 'Siege tank':{fig:'siege',n:2,move:'dig',spd:3,turn:1,r:1.9,back:7.5,range:24,cd:3.6,wind:.5,gun:[2.9,3.3],shot:['shell','#ffd27a',22,1],hit:[3.2,120,10,8],big:1,top:4},
 'Chitauri chariot':{fig:'chariot',n:3,move:'fly',spd:9.5,turn:1.9,r:1,alt:5,low:3,range:11,cd:3.4,wind:.2,gun:[1.8,.6],shot:['bolt','#7fc8ff',34,3],hit:[1.6,70,5,4],top:2.6},
 'Snowspeeder':{fig:'speeder',n:3,move:'fly',spd:11,turn:1.8,r:1,alt:5.5,low:3,range:12,cd:3.4,wind:.2,gun:[2.2,0],shot:['bolt','#ff7a4a',38,4],hit:[1.6,70,5,4],top:1.8},
 'Great Eagles':{fig:'eagle',n:3,move:'fly',spd:8,turn:1.7,r:1.4,alt:6.5,low:1.3,cd:3.2,wind:.5,hit:[2.4,85,9,8],top:2.6},
 'Wolf pack':{fig:'wolf',n:6,move:'run',spd:5.4,turn:5,r:.55,back:-1,range:1.5,cd:1.7,wind:.28,hit:[1.1,48,4,3],leap:1,top:2},
 'Mordor trolls':{fig:'warTroll',n:2,move:'run',spd:3.1,turn:2.4,r:1.3,back:-1.5,range:3.3,cd:2.6,wind:.62,hit:[2.4,110,10,7],slam:1,top:5.4},
 'Cave troll':{fig:'caveTroll',n:1,move:'run',spd:3.2,turn:2.4,r:1.3,back:-1.5,range:3.3,cd:2.4,wind:.62,hit:[2.5,115,10,7],slam:1,top:5.2},
 'War rhinos':{fig:'rhino',n:3,move:'run',spd:3.4,rush:8,turn:2,r:1.3,back:0,range:2.6,cd:3.4,wind:.2,hit:[2.2,90,11,7],through:1.1,top:4.3},
 'Baneling':{fig:'bane',n:5,move:'roll',spd:6,turn:4,r:.6,back:4,range:1.3,cd:6,wind:.12,hit:[2.7,115,6,5],color:'#9fe03a',top:0},
 'Shield generator':{fig:'bearer',n:1,move:'march',spd:2.2,turn:.7,r:2,back:4,dome:8.5,top:6}};
const KIND={walker:['AT-AT walker','AT-ST walker'],tank:['Siege tank','AAT battle tank'],air:['Great Eagles','Snowspeeder'],beast:['War rhinos','Wolf pack'],burst:['Baneling','Baneling'],shield:['Shield generator','Shield generator']};
// A piece added to the engine later borrows the body of its kind until it has a line above.
export const pieceOf=s=>PIECES[s.name]||PIECES[(KIND[s.kind]||KIND.walker)[s.heavy?0:1]];
const WALLS=BLOCK.filter(b=>b.r>.5); // the bridge rails (.42) do not stop anything this big

export function createSupport(S,B,{near,foes,knock,hurt,later,fx,R}){
 const U=[];
 B.sides.forEach((s,T)=>{const sp=s.army&&s.army.support;if(!sp)return;const p=pieceOf(sp),G=S.squads.filter(g=>g.team===T&&!g.camp&&!g.fresh).sort((a,b)=>(a.front?1:0)-(b.front?1:0)||(b.hero?1:0)-(a.hero?1:0)),lanes=[...new Map(G.map(g=>[g.front,g])).values()];
  for(let i=0;i<p.n;i++){const g=lanes[(p.n>3?i/2|0:i)%lanes.length],u={sup:1,id:'s'+T+i,name:sp.name,p,team:T,i,g,side:p.n>3?(i%2?1.6:-1.6):0,x:0,z:0,y:0,face:Math.atan2(g.dx,g.dz),v:0,D:0,cd:1+i*.9+R(),act:null,aim:null,yaw:0,alt:p.alt||0,dug:0,show:1,mode:'home',kills:0,roll:0,climb:0};[u.x,u.z]=place(u);u.x-=g.dx*4;u.z-=g.dz*4;settle(u);U.push(u)}});
 function settle(u){u.px=u.x;u.pz=u.z;u.y=u.py=height(u.x,u.z)}
 // Behind its squad, and a little up the screen when it is tall, so it never stands between the camera and the fight.
 function place(u){const g=u.g,x=g.x??g.ax,z=g.z??g.az,b=u.p.back||0;return[cl(x-g.dx*b-g.dz*u.side,-HX+4,HX-4),cl(z-g.dz*b+g.dx*u.side-(u.p.top>5?3:0),-HZ+4,HZ-4)]}
 const alive=g=>g&&!g.gone&&(g.units.some(u=>!u.dead)||g.hero&&!g.hero.dead);
 function home(u){if(alive(u.g))return;let b=null,d=1e9;for(const g of S.squads)if(g.team===u.team&&!g.camp&&alive(g)&&g.x!=null){const q=Math.hypot(g.x-u.x,g.z-u.z);if(q<d){d=q;b=g}}if(b)u.g=b}
 const troops=(u,x,z,r)=>foes(u.team,x,z,r).filter(e=>!e.hero&&!e.dead&&!e.gone);
 // The thickest group of enemy soldiers in reach.
 function crowd(u,x,z,r){const L=troops(u,x,z,r);let b=null,s=0;for(let i=0;i<L.length;i+=1+(L.length/14|0)){const e=L[i];let n=1;near(e.x,e.z,2.6,q=>{if(q.team!==u.team&&!q.hero)n++});n-=Math.hypot(e.x-x,e.z-z)*.12;if(n>s||!b){s=n;b=e}}return b}
 const closest=(u,r)=>{let b=null,d=1e9;for(const e of troops(u,u.x,u.z,r)){const q=Math.hypot(e.x-u.x,e.z-u.z);if(q<d){d=q;b=e}}return b};
 function strike(u,x,z,k=1){const[r,dmg,push,up]=u.p.hit;for(const e of troops(u,x,z,r)){knock(e,x,z,push*k,up*k);hurt(e,dmg*k,u);if(e.tgt===u)e.tgt=null}}
 function turn(u,a,dt){const d=wrap(a-u.face),m=u.p.turn*dt;const s=cl(d,-m,m);u.face+=s;u.D+=Math.abs(s)*u.p.r*.8;return Math.abs(d)}
 function go(u,x,z,spd,dt){const dx=x-u.x,dz=z-u.z,off=turn(u,Math.atan2(dx,dz),dt),want=off>1.2?0:spd*(off>.5?.45:1);u.v+=(want-u.v)*Math.min(1,dt*(u.p.r>2?1.6:5))}
 const halt=(u,dt)=>{u.v+=(0-u.v)*Math.min(1,dt*(u.p.r>2?2.5:7));if(u.v<.03)u.v=0};
 function walk(u,dt){u.x+=Math.sin(u.face)*u.v*dt;u.z+=Math.cos(u.face)*u.v*dt;u.D+=u.v*dt;const r=Math.min(u.p.r,1.8);
  for(const b of WALLS){const dx=u.x-b.x,dz=u.z-b.z,m=b.r+r,q=dx*dx+dz*dz;if(q<m*m&&q>1e-6){const d=Math.sqrt(q),k=(m-d)/d*Math.min(1,dt*7);u.x+=dx*k-dz*k*.35;u.z+=dz*k+dx*k*.35}}
  for(const o of U)if(o!==u&&o.show&&o.p.move!=='fly'){const dx=u.x-o.x,dz=u.z-o.z,m=r+Math.min(o.p.r,1.8),q=dx*dx+dz*dz;if(q<m*m&&q>1e-6){const d=Math.sqrt(q),k=(m-d)/d*Math.min(1,dt*4);u.x+=dx*k;u.z+=dz*k}}
  // soldiers get out from under it
  if(u.p.r>1)near(u.x,u.z,u.p.r*.8,q=>{if(q.hero||q.air)return;const dx=q.x-u.x,dz=q.z-u.z,d=Math.hypot(dx,dz)||.1,k=(u.p.r*.8-d)*Math.min(1,dt*4)/d;if(k>0){q.x+=dx*k;q.z+=dz*k}});
  u.x=cl(u.x,-HX+2,HX-2);u.z=cl(u.z,-HZ+2,HZ-2);u.y=height(u.x,u.z)}
 const muzzle=(u,j=0)=>{const a=u.face+u.yaw,s=(j%2?1:-1)*.25,[f,h]=u.p.gun;return[u.x+Math.sin(a)*f+Math.cos(a)*s,u.y+u.alt+h,u.z+Math.cos(a)*f-Math.sin(a)*s]};
 function fire(u){const[look,color,v,n]=u.p.shot,p=u.p;for(let j=0;j<n;j++)later(j*.13+.001,()=>{const e=u.aim,s=n>2?(j-(n-1)/2)*1.1:(j-(n-1)/2)*.9,X=e.x+Math.sin(u.face)*s,Z=e.z+Math.cos(u.face)*s,m=muzzle(u,j),t=look==='beam'?.12:Math.max(.12,Math.hypot(X-m[0],Z-m[2])/v),to=[X,height(X,Z)+.4,Z];
   fx('shell',{from:m,to,t,color,look});later(t,()=>{fx('blast',{x:X,z:Z,r:p.hit[0],color,big:p.big,look});strike(u,X,Z,n>1?.75:1)})})}
 // The wind-up and the moment it lands. `act` runs from below zero to the blow at zero, and a little past it (the drawing reads it).
 function swing(u,dt){if(u.act===null)return;const was=u.act;u.act+=dt;if(was<0&&u.act>=0){if(u.p.shot)fire(u);else{const f=u.p.move==='roll'||u.p.move==='fly'?0:Math.min(u.p.range,3)*.9,x=u.x+Math.sin(u.face)*f,z=u.z+Math.cos(u.face)*f;if(u.p.slam)fx('slam',{x,z,r:u.p.hit[0],color:'#ffb066',small:1});else if(u.p.move==='roll')fx('acid',{x,z,r:u.p.hit[0],color:u.p.color});else fx('rake',{x,z,y:height(x,z),big:u.p.r>1});strike(u,x,z)}}if(u.act>.9)u.act=null}
 const begin=(u,e)=>{u.aim={x:e.x,z:e.z};u.act=-u.p.wind;u.cd=u.p.cd*(.85+R()*.3)};
 const aimAt=(u,dt,lim)=>{const a=u.aim&&(u.act!==null||u.cd>u.p.cd-1.6)?cl(wrap(Math.atan2(u.aim.x-u.x,u.aim.z-u.z)-u.face),-lim,lim):0;u.yaw+=(a-u.yaw)*Math.min(1,dt*4)};
 const MOVE={
  march(u,dt,quiet){const p=u.p,[x,z]=place(u),d=Math.hypot(x-u.x,z-u.z);if(d>(u.going?1:3.2)){u.going=1;go(u,x,z,p.spd*(d>12?1.45:1),dt)}else{u.going=0;halt(u,dt)}
   if(p.shot){const lim=p.fig==='aat'?2.6:.75;if(u.cd<=0&&u.act===null&&!quiet){const e=crowd(u,u.x,u.z,p.range);if(e&&Math.abs(wrap(Math.atan2(e.x-u.x,e.z-u.z)-u.face))<lim+.15)begin(u,e);else if(e&&!u.going)turn(u,Math.atan2(e.x-u.x,e.z-u.z),dt);else u.cd=e?0:.3}aimAt(u,dt,lim)}
   else if(!u.going&&!quiet)turn(u,Math.atan2(u.g.dx,u.g.dz),dt)},
  // Siege tanks plant their legs before they fire, and pack up again to move.
  dig(u,dt,quiet){const p=u.p,[x,z]=place(u),d=Math.hypot(x-u.x,z-u.z);let e=null;if(u.cd<=0&&!quiet&&(u.look=(u.look||0)-dt)<=0){e=crowd(u,u.x,u.z,p.range);if(e)u.seen=S.t;else u.look=.4}
   const busy=S.t-(u.seen??-9)<4;if((d>14||!busy&&d>3||u.going&&d>1.2)&&u.act===null){if(u.dug>0){u.dug=Math.max(0,u.dug-dt*1.6);halt(u,dt)}else{u.going=1;go(u,x,z,p.spd*(d>12?1.3:1),dt)}}else{u.going=0;halt(u,dt);if(!u.v)u.dug=Math.min(1,u.dug+dt*1.3)}
   if(e&&u.dug>=1&&u.act===null)begin(u,e);aimAt(u,dt,3.2)},
  run(u,dt,quiet){const p=u.p,[x,z]=place(u);if(u.over>0){u.over-=dt;u.v+=(p.rush-u.v)*Math.min(1,dt*4);return}
   const e=!quiet&&(u.cd<=.6)?closest(u,p.rush?14:11):null;
   if(u.act!==null&&!p.leap){halt(u,dt);return}
   if(e){const d=Math.hypot(e.x-u.x,e.z-u.z);if(d>p.range*.85)go(u,e.x,e.z,p.rush&&d>4||p.leap?(p.rush||p.spd*1.35):p.spd*1.2,dt);else{turn(u,Math.atan2(e.x-u.x,e.z-u.z),dt);if(!p.through)halt(u,dt)}
    if(u.cd<=0&&u.act===null&&d<=p.range+(p.leap?1.2:0)&&Math.abs(wrap(Math.atan2(e.x-u.x,e.z-u.z)-u.face))<.6){begin(u,e);if(p.through)u.over=p.through}return}
   const d=Math.hypot(x-u.x,z-u.z);if(d>(u.going?1:2.6)){u.going=1;go(u,x,z,p.spd*(d>10?1.3:1),dt)}else{u.going=0;halt(u,dt)}},
  // Banelings trundle after the swarm, roll in, burst, and the next one digs itself out behind the lines.
  roll(u,dt,quiet){if(!u.show){if(u.cd<=0&&!quiet&&S.left[u.team]>0){[u.x,u.z]=place(u);u.show=1;u.rise=0;u.act=null;u.mode='home';u.cd=1.5+R()*2;settle(u);fx('burrow',{x:u.x,z:u.z})}return}
   u.rise=Math.min(1,(u.rise??1)+dt*1.8);const e=!quiet&&u.cd<=0?closest(u,13):null;
   if(e){u.mode='in';go(u,e.x,e.z,u.p.spd*1.35,dt);if(Math.hypot(e.x-u.x,e.z-u.z)<u.p.range&&u.act===null)begin(u,e)}else{u.mode='home';const[x,z]=place(u),d=Math.hypot(x-u.x,z-u.z);d>1.6?go(u,x,z,u.p.spd*(d>8?1:.5),dt):halt(u,dt)}
   if(u.act!==null&&u.act>=0){u.show=0;u.cd=u.p.cd*(.8+R()*.5)}},
  // Flyers never stop: they circle over their squad, come down on the enemy, and climb away past them.
  fly(u,dt,quiet){const p=u.p;let x,z,alt=p.alt;const g=u.g,cx=g.x??g.ax,cz=g.z??g.az;
   if(u.mode==='home'){const a=S.t*.55*(u.i%2?-1:1)+u.i*2.1,ra=7+u.i;x=cx+Math.cos(a)*ra;z=cz+Math.sin(a)*ra;if(!quiet&&u.cd<=0){const e=crowd(u,u.x,u.z,24);if(e){u.mode='dive';u.goal=e;u.modeT=S.t+6}else u.cd=.5}}
   if(u.mode==='dive'){const e=u.goal;if(e.dead||quiet||S.t>u.modeT){u.mode='home';u.cd=.6;x=cx;z=cz}else{x=e.x;z=e.z;const d=Math.hypot(x-u.x,z-u.z),off=Math.abs(wrap(Math.atan2(x-u.x,z-u.z)-u.face));alt=d<15?p.low:p.alt;
     if(u.act===null&&off<.5&&(p.shot?d<p.range:d<p.wind*u.v+.6)){begin(u,e);u.mode='away';u.modeT=S.t+(p.shot?.9:1.5)}else if(d<4&&off>1){u.mode='away';u.modeT=S.t+1.2}}}
   if(u.mode==='away'){x=u.x+Math.sin(u.face)*9;z=u.z+Math.cos(u.face)*9;if(u.act!==null&&u.act<0){alt=p.low;if(!p.shot){x=u.aim.x;z=u.aim.z}}if(S.t>u.modeT||Math.abs(u.x)>HX-5||Math.abs(u.z)>HZ-5)u.mode='home'}
   const was=u.face,fast=u.mode==='home'?.8:1.15;const d=wrap(Math.atan2(x-u.x,z-u.z)-u.face),m=p.turn*dt*(u.mode==='home'?1:1.25);u.face+=cl(d,-m,m);u.v+=(p.spd*fast-u.v)*Math.min(1,dt*2);u.x+=Math.sin(u.face)*u.v*dt;u.z+=Math.cos(u.face)*u.v*dt;u.D+=u.v*dt;
   const h=height(u.x,u.z);u.y+=(h-u.y)*Math.min(1,dt*4);const a0=u.alt;u.alt+=(alt-u.alt)*Math.min(1,dt*(alt<u.alt?2.6:1.5));u.climb+=((u.alt-a0)/dt/Math.max(1,u.v)-u.climb)*Math.min(1,dt*6);u.roll+=(cl((u.face-was)/dt/p.turn,-1,1)-u.roll)*Math.min(1,dt*5)}};
 S.support=U;
 return dt=>{for(const u of U){u.px=u.x;u.pz=u.z;u.py=u.y;u.pf=u.face;u.pa=u.alt;u.cd-=dt;const lost=S.over?u.team!==S.winner:S.left[u.team]<=0;
  if(lost&&u.p.move!=='fly'){u.act=null;u.over=0;u.dug=Math.max(0,u.dug-dt*1.6);const b=BASE[u.team],d=Math.hypot(b[0]-u.x,b[1]-u.z);u.dug>0||d<9?halt(u,dt):go(u,b[0],b[1],u.p.spd,dt)}
  else{home(u);if(lost)u.g={...u.g,x:BASE[u.team][0],z:BASE[u.team][1]};swing(u,dt);MOVE[u.p.move==='drive'?'march':u.p.move](u,dt,S.over||lost)}
  if(u.p.move!=='fly'&&u.show)walk(u,dt)}}}
