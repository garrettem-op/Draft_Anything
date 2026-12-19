(()=>{
const S=(f,d=null)=>{try{const v=f();return v===undefined?d:v}catch(e){return d}};
const pools=(typeof BUILTIN!=='undefined'?BUILTIN:Object.keys(POOLS)).filter(p=>p!=='mashup'&&POOLS[p]);
const all=[...CAMPAIGN_STAGES,...(typeof CAMPAIGN_EXTRA!=='undefined'?CAMPAIGN_EXTRA:[])];
const TAG16=['women','red','kids','mortal','flight','magic','psychic','aquatic','fire','ice','electric','tech','stealth','teleport','healing','giants'];
const AUD=Object.keys(DA_CAMPAIGN_TAG_AUDITS||{});
const rules=[...TAG16,...AUD];
const stageName={};for(const s of all)stageName[s.rule]=s.name;
const fam=S(()=>CHARACTER_ABILITY_BROAD_TAG,{});
const groups={};const kindOf=id=>id.startsWith('arch:')?'archetype':id.startsWith('tag:')?'tag':'team';
const RS=[],RI=new Map();const ri=t=>{t=t||'';if(!RI.has(t)){RI.set(t,RS.length);RS.push(t);}return RI.get(t);};
const clip=(s,n=400)=>typeof s==='string'&&s.length>n?s.slice(0,n)+'…':s;
const chars=[];
for(const pid of pools)for(const c of getCands(pid)){
  const key=pid+':'+c.n;
  const r={k:key,id:c.id,n:c.n,p:pid,e:c.e||'',t:c.t||'',a:c.a.slice()};
  r.g=(c.g||[]).filter(id=>GROUPS[id]);
  for(const id of r.g){const g=groups[id]=groups[id]||{name:GROUPS[id].name,str:GROUPS[id].strength,kind:kindOf(id),pools:{}};g.pools[pid]=1;}
  const src=S(()=>DA_CHARACTER_SOURCES[key]);if(src){r.from=src[0];r.desc=src[1];if(src[2])r.url=src[2];}
  const col=S(()=>DA_CHARACTER_COLORS[key]);if(col)r.col=col[0];
  if(c.sig)r.sig=c.sig;
  const tags=S(()=>characterAbilityTags(c),[])||[];
  const ab={};
  for(const tag of tags){const pv=S(()=>characterAbilityProvenance(c,tag));const b=fam[tag]||tag;const rec=pv&&pv.record;
    const o=ab[b]=ab[b]||{fam:b,tags:[],kind:'',feat:'',src:'',ver:''};
    if(tag!==b&&!o.tags.includes(tag))o.tags.push(tag);
    if(rec&&!o.feat){o.kind=rec.kind||'';o.feat=clip(rec.feat||rec.basis||'');o.src=rec.source||'';o.ver=pv.verification||'';}
  }
  r.ab=Object.values(ab);
  r.cs={};for(const rule of rules){const x=S(()=>campaignEligibilityResult(c,rule,null));if(x)r.cs[rule]=[x.allowed?1:0,ri(clip(x.reason||'',240)),ri(x.source||'')];}
  const vo=S(()=>variantOptions(c),[]);if(vo&&vo.length){
    const od=S(()=>variantOdds(c),[])||[];const pc={};for(const x of od)pc[x.form.name]=Math.round(x.percent*10)/10;
    const one=od.length===1?S(()=>singleFormSurgeDetail(c,od[0])):null;
    r.forms=vo.map(v=>{const o={n:v.name,ch:v.changes||{},o:v.origin||'',pct:pc[v.name]??null};if(one&&od[0].form.name===v.name){o.lands=one.chance;o.why=one.reason+(one.tier?' ('+one.tier+' tier)':'');}return o;});
    const ov=S(()=>VARIANT_ODDS_OVERRIDES[key]);if(ov)r.oddsOv=ov;
  }
  chars.push(r);
}
const armies=(DA_ARMY_CATALOG||[]).map(a=>({id:a.id,name:a.name,cont:a.continuity,status:a.status,units:a.deployment&&a.deployment.units,unitType:a.deployment&&a.deployment.unitType,
  note:a.deployment&&a.deployment.note,ratings:a.ratings,why:a.ratingRationale||{},equipment:a.equipment||{},commander:a.commanderId||null,doctrine:S(()=>DA_ARMY_BATTLE.doctrineOf(a.id)?.id,null),support:S(()=>DA_ARMY_BATTLE.SUPPORT[a.id],[])||[],
  extra:Object.keys(a).filter(k=>!['schemaVersion','id','name','continuity','status','deployment','ratings','sources','calibration','equipment','commanderId','ratingRationale','ratingSources'].includes(k))}));
const items=(DA_ITEMS.CATALOG||[]).map(i=>({id:i.id,name:i.name,kind:i.kind,universe:i.universe,cont:i.continuity,basis:i.basis,users:i.users||[],effect:i.effect||{},
  effectText:i.effectText||'',best:i.best||'',limits:i.limits||'',target:i.target||null,weight:i.weight??null}));
const terrains=S(()=>DA_ARMY_BATTLE.fields.map(f=>({name:f.name,frontage:f.frontage,range:f.range,medium:f.medium||'land',space:f.space||null,challenges:f.challenges||[],
  music:S(()=>DA_TERRAIN_MUSIC[f.name],null)||null})),[]);
const pm=pools.map(p=>({id:p,name:POOLS[p].name,short:POOLS[p].short||POOLS[p].name}));
return JSON.stringify({attrs:ATTRS.map(a=>({k:a.k,n:a.n,d:a.d})),pools:pm,groups,rules:rules.map(r=>({rule:r,name:stageName[r]||r,audited:AUD.includes(r)})),
  reasons:RS,doctrines:S(()=>DA_ARMY_BATTLE.DOCTRINES,{}),families:[...new Set(Object.values(fam))],chars,armies,items,terrains});
})()
