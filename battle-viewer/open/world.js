// The land: ground, river, forests, ruins, bridge and the two war camps.
import * as T from 'three';
import {HX,HZ,WATER,BASE,FRONTS,FOREST,ROCKS,PILLARS,BRIDGE,land,height,road,river,riverAt,deck,noise,mulberry} from './map.js';
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
export const blight=(x,z)=>sm(-6,46,x*.88-z*.47+(noise(x*.08,z*.08)-.5)*16);
const L=c=>new T.Color(c);
export function buildWorld(scene,low){
 const R=mulberry(99),time={value:0};
 // tiling noise: broad mottling, brush strokes, pebbles
 const N=512,data=new Uint8Array(N*N*4),per=(n,seed)=>{const r=mulberry(seed),g=Array.from({length:n*n},r);return(u,v)=>{u*=n;v*=n;const i=u|0,j=v|0,a=u-i,b=v-j,s=a*a*(3-2*a),t=b*b*(3-2*b),q=(x,y)=>g[(y%n)*n+x%n];return(q(i,j)*(1-s)+q(i+1,j)*s)*(1-t)+(q(i,j+1)*(1-s)+q(i+1,j+1)*s)*t}};
 const o=[per(8,1),per(16,2),per(32,3),per(64,4),per(128,5)],cells=[];for(let i=0;i<340;i++)cells.push([R(),R()]);
 const cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d',{willReadFrequently:true});x.fillStyle='#777';x.fillRect(0,0,N,N);
 for(let i=0;i<9000;i++){const px=R()*N,py=R()*N,g=60+R()*150|0,l=5+R()*9,dx=(R()-.5)*5;x.strokeStyle=`rgba(${g},${g},${g},.5)`;x.lineWidth=1+R()*1.6;for(const a of[0,-N])for(const b of[0,-N]){if(px+a<-20||py+b<-20)continue;x.beginPath();x.moveTo(px+a,py+b);x.lineTo(px+a+dx,py+b-l);x.stroke()}}
 const st=x.getImageData(0,0,N,N).data;x.fillStyle='#555';x.fillRect(0,0,N,N);
 for(let i=0;i<900;i++){const px=R()*N,py=R()*N,r=3+R()*9,g=90+R()*140|0;for(const a of[0,-N,N])for(const b of[0,-N,N]){x.fillStyle='#2a2a2a';x.beginPath();x.ellipse(px+a+1.5,py+b+2,r,r*.75,i,0,7);x.fill();x.fillStyle=`rgb(${g},${g},${g})`;x.beginPath();x.ellipse(px+a,py+b,r*.9,r*.66,i,0,7);x.fill()}}
 const pb=x.getImageData(0,0,N,N).data;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=i/N,v=j/N,k=(j*N+i)*4;let f=0,a=.5;for(const q of o){f+=q(u,v)*a;a*=.5}data[k]=cl((f-.2)*1.6)*255;data[k+1]=st[k];data[k+2]=pb[k];data[k+3]=255}
 const tile=new T.DataTexture(data,N,N);tile.wrapS=tile.wrapT=T.RepeatWrapping;tile.generateMipmaps=true;tile.minFilter=T.LinearMipmapLinearFilter;tile.magFilter=T.LinearFilter;tile.anisotropy=low?2:8;tile.needsUpdate=true;
 // ground
 {const st=low?1.1:.75,W=(HX+28)*2,D=(HZ+28)*2,g=new T.PlaneGeometry(W,D,Math.round(W/st),Math.round(D/st));g.rotateX(-Math.PI/2);const p=g.attributes.position,w=new Float32Array(p.count*4);
  for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),h=land(X,Z),rd=road(X,Z),rv=riverAt(X,Z);p.setY(i,h);let dirt=1-sm(1.3,3.6,rd);for(const f of FRONTS)dirt=Math.max(dirt,(1-sm(5,12,Math.hypot(X-f.x,Z-f.z)))*.8);for(const b of BASE)dirt=Math.max(dirt,1-sm(7,12,Math.hypot(X-b[0],Z-b[1])));for(const f of FOREST)dirt=Math.max(dirt,(1-sm(f.r-1.5,f.r+1,Math.hypot(X-f.x,Z-f.z)))*.55);
   w[i*4]=dirt;const e=.8,sl=Math.hypot(land(X+e,Z)-land(X-e,Z),land(X,Z+e)-land(X,Z-e))/(2*e);w[i*4+1]=sm(.5,.95,sl);w[i*4+2]=1-sm(3.6,6.4,rv);w[i*4+3]=blight(X,Z)}
  g.setAttribute('aW',new T.BufferAttribute(w,4));g.computeVertexNormals();
  const m=new T.MeshStandardMaterial({roughness:.95});m.onBeforeCompile=s=>{s.uniforms.uT={value:tile};
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aW;varying vec4 vW4;varying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW4=aW;vP=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uT;varying vec4 vW4;varying vec3 vP;vec3 hx(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}')
   .replace('#include <color_fragment>',`vec2 q=vP.xz;vec3 a=texture2D(uT,q*.021).rgb,b=texture2D(uT,q*.075+.3).rgb,c=texture2D(uT,q*.16+.1).rgb;float n=a.r*.55+b.r*.45;
    vec3 gr=mix(hx(52.,86.,38.),hx(112.,140.,58.),smoothstep(.25,.75,n));gr=mix(gr,hx(150.,156.,74.),smoothstep(.62,.85,a.r)*.5);gr*=.62+.75*c.g;
    vec3 gd=mix(hx(58.,50.,48.),hx(112.,84.,66.),smoothstep(.25,.75,n));gd=mix(gd,hx(120.,52.,42.),smoothstep(.6,.8,b.r)*.45);gd*=.6+.8*c.g;
    vec3 grass=mix(gr,gd,smoothstep(.35,.65,vW4.w+(n-.5)*.5));
    vec3 dirt=mix(hx(116.,88.,60.),hx(160.,128.,88.),n);dirt=mix(dirt,hx(98.,76.,70.),vW4.w*.8);dirt*=.72+.55*c.b;
    vec3 rock=mix(hx(92.,92.,96.),hx(150.,144.,134.),texture2D(uT,vec2(q.x+q.y,vP.y*2.)*.06).r);rock=mix(rock,hx(84.,70.,72.),vW4.w*.7);rock*=.65+.6*b.g;
    vec3 sand=mix(hx(134.,120.,92.),hx(178.,160.,120.),n)*(.7+.55*c.b);
    float kd=smoothstep(.36,.62,vW4.x+(n-.5)*.75+(c.g-.5)*.18),ks=smoothstep(.35,.6,vW4.z+(n-.5)*.5),kr=smoothstep(.3,.6,vW4.y+(n-.5)*.4);
    vec3 col=mix(grass,sand,ks);col=mix(col,dirt,kd);col=mix(col,rock,kr);col=mix(col,col*vec3(.42,.5,.5),smoothstep(${(WATER+.12).toFixed(2)},${(WATER-.25).toFixed(2)},vP.y));
    float ed=smoothstep(0.,14.,max(abs(vP.x)-${HX-3}.,(abs(vP.z)-${HZ-3}.)));diffuseColor.rgb=col*(1.-ed*.35);`)};
  const M=new T.Mesh(g,m);M.receiveShadow=true;scene.add(M)}
 // river
 {const g=new T.PlaneGeometry(150,150,150,150);g.rotateX(-Math.PI/2);const p=g.attributes.position,d=new Float32Array(p.count),keep=[],ix=g.index.array;for(let i=0;i<p.count;i++)d[i]=WATER-land(p.getX(i),p.getZ(i));for(let i=0;i<ix.length;i+=3)if(riverAt(p.getX(ix[i]),p.getZ(ix[i]))<9)keep.push(ix[i],ix[i+1],ix[i+2]);g.setIndex(keep);g.setAttribute('aD',new T.BufferAttribute(d,1));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:true,uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),uT:{value:tile},t:time},vertexShader:`attribute float aD;varying float d;varying vec3 w;\n#include <fog_pars_vertex>\nvoid main(){d=aD;w=position;vec4 mvPosition=viewMatrix*vec4(position.x,${WATER.toFixed(2)},position.z,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}`,
   fragmentShader:`uniform sampler2D uT;uniform float t;varying float d;varying vec3 w;\n#include <common>\n#include <fog_pars_fragment>\nvoid main(){vec2 f=vec2(.67,.74);float a=texture2D(uT,w.xz*.07-f*t*.035).r,b=texture2D(uT,w.zx*vec2(.11,-.11)+f.yx*t*.03).r;float n=a*.6+b*.4;
    vec3 c=mix(vec3(.06,.2,.2),vec3(.025,.11,.14),smoothstep(0.,.6,d));c=mix(c,c*vec3(1.3,.55,.6),smoothstep(-6.,46.,w.x*.88-w.z*.47)*.7);c+=(1.-smoothstep(0.,.022,abs(n-.5)))*vec3(.07,.12,.12);
    float shore=smoothstep(.22,.0,d-.06*sin(t*1.4+n*9.))*smoothstep(.42,.6,n+.12);c=mix(c,vec3(.72,.8,.8),shore*.75);c+=smoothstep(.8,.9,n)*vec3(.12,.14,.14);
    gl_FragColor=vec4(c,smoothstep(-.02,.12,d)*mix(.45,.8,smoothstep(0.,.6,d)));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n}`});
  const M=new T.Mesh(g,m);M.renderOrder=1;scene.add(M)}
 // helpers for props with painted vertex colours
 const paint=(g,f)=>{g=g.index?g.toNonIndexed():g;g.computeVertexNormals();const p=g.attributes.position,c=new Float32Array(p.count*3),v=new T.Vector3(),n=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);n.fromBufferAttribute(g.attributes.normal,i);const k=f(v,n);c.set([k.r,k.g,k.b],i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));for(const k in g.attributes)if(!['position','normal','color'].includes(k))g.deleteAttribute(k);return g};
 const merge=a=>{const g=new T.BufferGeometry();for(const k of['position','normal','color']){const n=a.reduce((s,q)=>s+q.attributes[k].array.length,0),r=new Float32Array(n);let o=0;for(const q of a){r.set(q.attributes[k].array,o);o+=q.attributes[k].array.length}g.setAttribute(k,new T.BufferAttribute(r,3))}return g};
 const M4=new T.Matrix4(),Q=new T.Quaternion(),UP=new T.Vector3(0,1,0),V=(x,y,z)=>new T.Vector3(x,y,z);
 const wind=(m,amt)=>{m.onBeforeCompile=s=>{s.uniforms.t=time;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float t;').replace('#include <begin_vertex>',`#include <begin_vertex>\n{vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.);float k=max(0.,position.y)*${amt};transformed.x+=sin(t*1.5+ip.x*.4+ip.z*.3+position.y)*k;transformed.z+=cos(t*1.2+ip.x*.3)*k*.6;}`)};return m};
 const inst=(g,m,list,cast=true)=>{const I=new T.InstancedMesh(g,m,list.length);list.forEach((q,i)=>{I.setMatrixAt(i,M4.compose(V(q.x,q.y,q.z),Q.setFromAxisAngle(UP,q.a||0),V(q.s*(q.w||1),q.s*(q.h||1),q.s*(q.w||1))));if(q.c)I.setColorAt(i,q.c)});I.castShadow=cast;I.receiveShadow=true;I.frustumCulled=false;scene.add(I);return I};
 // trees: tufts of foliage with rounded shading, two shapes
 const foliage=(g,cy,lo,hi)=>{g=paint(g,v=>L('#fff'));const p=g.attributes.position,n=g.attributes.normal,c=g.attributes.color,v=new T.Vector3(),a=L(lo),b=L(hi),k=new T.Color();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const y=cl((v.y-cy[0])/(cy[1]-cy[0])),rim=cl(Math.hypot(v.x,v.z)/1.3);const nn=new T.Vector3(v.x,(v.y-(cy[0]+cy[1])*.42)*.9+.35,v.z).normalize().multiplyScalar(.75).add(new T.Vector3().fromBufferAttribute(n,i).multiplyScalar(.45)).normalize();n.setXYZ(i,nn.x,nn.y,nn.z);k.copy(a).lerp(b,cl(y*.6+rim*.45));c.setXYZ(i,k.r,k.g,k.b)}return g};
 const cone=(r,h,y,seed,n=9)=>{const g=new T.ConeGeometry(r,h,n,3),p=g.attributes.position,rr=mulberry(seed);const J=Array.from({length:n+1},()=>.72+rr()*.5);J[n]=J[0];for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),k=(1-(Y/h+.5)),an=Math.round((Math.atan2(X,Z)/6.2832+1)*n)%n,j=1+(J[an]-1)*k;p.setXYZ(i,X*j,Y-k*k*.28*J[an]*r,Z*j)}g.translate(0,y,0);return g};
 const pine=foliage(merge([cone(1.45,1.9,1.75,1),cone(1.18,1.7,2.65,2),cone(.88,1.5,3.5,3),cone(.55,1.35,4.3,4)].map(g=>paint(g,()=>L('#fff')))),[.8,4.9],'#1d4030','#6fa24a');
 const blob=(r,x,y,z,s)=>{const g=new T.IcosahedronGeometry(r,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),k=1+.22*Math.sin(a*5+s)*Math.cos(b*6+s)+.13*Math.sin(c*8+s);p.setXYZ(i,a*k,b*k*.82,c*k)}g.translate(x,y,z);return g};
 const oak=foliage(merge([blob(1.15,0,2.75,0,1),blob(.85,.85,2.3,.25,2),blob(.8,-.75,2.35,.4,3),blob(.75,.1,2.2,-.85,4),blob(.65,.2,3.45,.1,5)].map(g=>paint(g,()=>L('#fff')))),[1.5,3.9],'#2c4a24','#8fae42');
 const trunk=(h,r)=>paint(new T.CylinderGeometry(r*.6,r,h,6).translate(0,h/2,0),v=>L('#5a4230').lerp(L('#2e221a'),1-cl(v.y)));
 const pines=[],oaks=[],dead=[],bush=[];
 const plant=(X,Z,s)=>{const b=blight(X,Z),q={x:X,y:land(X,Z)-.08,z:Z,a:R()*6.28,s,w:.9+R()*.25,h:.88+R()*.35};const v=.82+R()*.36;if(b>.55&&R()<.3){dead.push(q);return}q.c=L('#ffffff').lerp(b>.5?L(R()<.5?'#c65a44':'#8d5560'):L('#ffffff'),sm(.3,.7,b)).multiplyScalar(v);(R()<.62?pines:oaks).push(q)};
 for(const f of FOREST){const n=Math.round(f.r*f.r*.62)+2;for(let i=0;i<n;i++){const a=i*2.4+R(),r=Math.sqrt((i+.4)/n)*(f.r-.5);plant(f.x+Math.cos(a)*r,f.z+Math.sin(a)*r,.72+R()*.45)}for(let i=0;i<f.r*3;i++){const a=R()*6.28,r=f.r-.2+R()*.7,X=f.x+Math.cos(a)*r,Z=f.z+Math.sin(a)*r,b=blight(X,Z);bush.push({x:X,y:land(X,Z)-.1,z:Z,a:a,s:.32+R()*.3,c:L('#d8e8c0').lerp(L('#a0584a'),sm(.35,.7,b))})}}
 for(let i=0;i<(low?260:520);i++){const X=(R()*2-1)*(HX+22),Z=(R()*2-1)*(HZ+22);if((Math.abs(X)>HX-3||Math.abs(Z)>HZ-3)&&riverAt(X,Z)>6)plant(X,Z,.9+R()*.6)}
 const fm=()=>wind(new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),.018),wm=new T.MeshStandardMaterial({vertexColors:true,roughness:1});
 inst(pine,fm(),pines);inst(oak,fm(),oaks);inst(trunk(1.6,.2),wm,pines);inst(trunk(2.4,.2),wm,oaks);
 const br=(h,r,x,y,z,ax,an)=>paint(new T.CylinderGeometry(r*.3,r,h,5).translate(0,h/2,0).rotateX(an).rotateY(ax).translate(x,y,z),v=>L('#6a5a54').lerp(L('#2c2426'),cl(1-v.y*.4)));
 inst(merge([br(3,.2,0,0,0,0,.05),br(1.4,.1,0,1.5,0,.5,.8),br(1.3,.09,0,1.9,.05,2.8,.75),br(1.1,.08,0,2.3,.05,4.4,.7)]),wm,dead);
 inst(foliage(merge([blob(1,0,.6,0,7),blob(.7,.8,.45,.2,8)].map(g=>paint(g,()=>L('#fff')))),[0,1.4],'#2a4424','#7f9f46'),new T.MeshStandardMaterial({vertexColors:true,roughness:1}),bush);
 // stone
 const stoneTint=(lo,hi)=>(v,n)=>L(lo).lerp(L(hi),cl(n.y*.55+.4+(noise(v.x*3+9,v.y*3+v.z*2)-.5)*.5));
 const boulder=s=>{const g=new T.IcosahedronGeometry(1,2),p=g.attributes.position;for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getY(i),c=p.getZ(i);const k=1+.28*Math.sin(a*2.6+s)*Math.cos(b*3+s)+.16*Math.sin(c*5+s*2);a=Math.round(a*k*4.2)/4.2*.5+a*k*.5;p.setXYZ(i,a,b*k*.75,c*k)}return paint(g,stoneTint('#5a5a60','#b3ada0'))};
 const sm1=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true});
 inst(boulder(1),sm1,ROCKS.map(q=>({x:q.x,y:land(q.x,q.z)+q.r*.15,z:q.z,a:q.s,s:q.r*1.15})));
 const peb=[];for(let i=0;i<260;i++){const X=(R()*2-1)*HX,Z=(R()*2-1)*HZ;peb.push({x:X,y:land(X,Z),z:Z,a:R()*6,s:.09+R()*.2*(riverAt(X,Z)<6?1.8:1)})}inst(boulder(4),sm1,peb);
 const box=(w,h,d,x,y,z,ry=0,rz=0,f=stoneTint('#6b6660','#bdb29c'))=>paint(new T.BoxGeometry(w,h,d,2,2,2).rotateZ(rz).rotateY(ry).translate(x,y,z),f);
 const S=[];for(const p of PILLARS){const y=land(p.x,p.z);if(p.kind==='stone'){S.push(box(1.15,p.h,.7,p.x,y+p.h/2-.2,p.z,-p.a+1.57,(R()-.5)*.16,stoneTint('#58606a','#a9b0a4')))}else{const h=p.k<1?2.2+R():p.h;S.push(box(1,h,1,p.x,y+h/2-.2,p.z,p.a),box(1.3,.35,1.3,p.x,y+.15,p.z,p.a));if(p.k===1){S.push(box(1.25,.3,1.25,p.x,y+h-.1,p.z,p.a));if(p.first){const yy=land(p.ax,p.az)+h+.35;S.push(box(4.9,.75,1.05,p.ax,yy,p.az,p.a),box(1,.5,1.15,p.ax,yy+.55,p.az,p.a))}}else S.push(box(.9,.7,.9,p.x+1.3,y+.2,p.z+.9,1,.4))}}
 // bridge
 {const {dx,dz,len,w}=BRIDGE,ry=Math.atan2(-dz,dx),st=stoneTint('#746a5c','#c9b998');for(let i=0;i<17;i++){const a=-len+(i+.5)*len*2/17;const y=deck(a);S.push(box(len*2/17-.05,.35,w*2,a*dx,y-.2,a*dz,ry,0,(v,n)=>L('#7d705c').lerp(L('#c2b08c'),cl(n.y*.5+.25+R()*.18))));for(const s of[-1,1]){const X=a*dx-s*(w+.05)*dz,Z=a*dz+s*(w+.05)*dx;S.push(box(len*2/17+.02,.62,.42,X,y+.2,Z,ry,0,st));if(i%4===0)S.push(box(.7,1.25,.7,X,y+.4,Z,ry,0,st),box(.85,.18,.85,X,y+1.05,Z,ry,0,st))}}
  for(const a of[-4.2,0,4.2])S.push(box(1.2,3,w*2+.6,a*dx,-.8,a*dz,ry,0,st))}
 const sm2=new T.Mesh(merge(S),sm1);sm2.castShadow=sm2.receiveShadow=true;scene.add(sm2);
 // war camps
 const C=[],glow=[],fires=[];BASE.forEach(([bx,bz],tm)=>{const col=tm?'#a3222c':'#2d62c4',col2=tm?'#40161c':'#e8d9ae',wood=(v,n)=>L('#4c3826').lerp(L('#8b6a46'),cl(n.y*.4+.35+R()*.2)),H=(x,z)=>land(x,z);
  const tent=(x,z,s,ry)=>{const y=H(x,z);const g=new T.ConeGeometry(1.7*s,2.2*s,8,1).translate(0,2.1*s,0),b=new T.CylinderGeometry(1.65*s,1.75*s,1.1*s,8,1).translate(0,.5*s,0);for(const q of[g,b]){q.rotateY(ry);C.push(paint(q.translate(x,y,z),v=>{const a=Math.floor((Math.atan2(v.x-x,v.z-z)+ry+6.28)/.785);return L(a%2?col:col2).multiplyScalar(.85+R()*.1)}))}C.push(paint(new T.CylinderGeometry(.05,.05,.9*s,5).translate(x,y+3.5*s,z),wood))};
  const sg=tm?1:-1;tent(bx+sg*4.5,bz-sg*3,1.25,.3);tent(bx+sg*1,bz-sg*6.5,.95,.9);tent(bx+sg*6.8,bz+sg*1.6,.95,1.4);tent(bx-sg*1.5,bz+sg*6.6,.85,.2);
  for(let i=0;i<30;i++){const a=i/30*6.283,X=bx+Math.cos(a)*11,Z=bz+Math.sin(a)*11;if(road(X,Z)<3.2)continue;for(let k=-1;k<=1;k++){const A=a+k*.05;const x2=bx+Math.cos(A)*11,z2=bz+Math.sin(A)*11,h=1.9+R()*.5;C.push(paint(new T.CylinderGeometry(.16,.2,h,5).translate(x2,H(x2,z2)+h/2-.2,z2),wood),paint(new T.ConeGeometry(.17,.45,5).translate(x2,H(x2,z2)+h+.02,z2),wood))}}
  for(const [ox,oz] of [[-sg*3,-sg*3.4],[-sg*4.4,sg*3]]){const X=bx+ox,Z=bz+oz,y=H(X,Z);C.push(paint(new T.CylinderGeometry(.09,.11,5,6).translate(X,y+2.4,Z),wood));for(const s of[1,-1]){const f=new T.PlaneGeometry(1.3,2.5,3,5);if(s<0)f.rotateY(Math.PI);C.push(paint(f.translate(X+.72,y+3.5,Z),v=>L(Math.abs(v.x-X-.72)<.2?col2:col)))}}
  fires.push([bx,H(bx,bz)+.2,bz,tm]);for(let i=0;i<8;i++){const a=i*.785;C.push(paint(new T.DodecahedronGeometry(.26).translate(bx+Math.cos(a)*.95,H(bx,bz)+.1,bz+Math.sin(a)*.95),stoneTint('#4b4a4c','#8f8a82')))}});
 const cm=new T.Mesh(merge(C),new T.MeshStandardMaterial({vertexColors:true,roughness:.9}));cm.castShadow=cm.receiveShadow=true;scene.add(cm);
 // grass
 let grass=null;if(!low){const b=[];for(let i=0;i<5;i++){const a=i*1.26,g=new T.BufferGeometry(),dx=Math.cos(a)*.05,dz=Math.sin(a)*.05,ox=Math.cos(a*2.1)*.12,oz=Math.sin(a*2.1)*.12,h=.3+.09*(i%3);g.setAttribute('position',new T.Float32BufferAttribute([ox-dx,0,oz-dz,ox+dx,0,oz+dz,ox*1.9,h,oz*1.9,ox+dx,0,oz+dz,ox-dx,0,oz-dz,ox*1.9,h,oz*1.9],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));g.setAttribute('color',new T.Float32BufferAttribute([.5,.5,.5,.5,.5,.5,1.3,1.3,1.1,.5,.5,.5,.5,.5,.5,1.3,1.3,1.1],3));b.push(g)}
  const G=[];for(let i=0;i<60000&&G.length<15000;i++){const X=(R()*2-1)*(HX+4),Z=(R()*2-1)*(HZ+4);const n=noise(X*.22+4,Z*.22);if(n<.46||road(X,Z)<3||riverAt(X,Z)<6||BASE.some(q=>Math.hypot(X-q[0],Z-q[1])<11)||FRONTS.some(q=>Math.hypot(X-q.x,Z-q.z)<8+n*5))continue;const bl=blight(X,Z);G.push({x:X,y:land(X,Z)-.03,z:Z,a:R()*6,s:.7+R()*.75,c:L('#5f7f35').lerp(L('#93a04a'),R()).lerp(L('#7a5240'),sm(.35,.65,bl))})}
  grass=inst(merge(b),wind(new T.MeshStandardMaterial({vertexColors:true,roughness:1,}),.16),G,false)}
 return{time,fires,grass}}
