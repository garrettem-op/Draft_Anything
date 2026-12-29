/* Ratings-based simulated per-outing reports. Event values are estimates, not logged play-by-play. */
function daAllocate(total, weights) {
  const count=Math.max(0,Math.floor(Number(total)||0));
  if(!weights.length)return [];
  const safe=weights.map(w=>Number.isFinite(w)&&w>0?w:0),sum=safe.reduce((a,b)=>a+b,0);
  const raw=safe.map(w=>sum?count*w/sum:count/safe.length);
  const values=raw.map(Math.floor);
  let left=count-values.reduce((a,b)=>a+b,0);
  const order=raw.map((x,i)=>({i,f:x-values[i]})).sort((a,b)=>b.f-a.f||a.i-b.i);
  for(let j=0;j<left;j++)values[order[j%order.length].i]++;
  return values;
}

function daHash(value) {
  let h=2166136261;
  for(const c of String(value)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}
  return ((h>>>0)%10001)/10000;
}

function daFootballBreakdown(points) {
  const total=Math.max(0,Math.floor(Number(points)||0));
  for(let td=Math.floor(total/7);td>=0;td--) {
    let rem=total-7*td;
    for(let fg=Math.floor(rem/3);fg>=0;fg--) {
      const rest=rem-3*fg;
      if(rest%2===0)return {td,fg,safeties:rest/2,unassigned:0,total};
    }
  }
  return {td:0,fg:0,safeties:0,unassigned:total,total};
}

function daVolleyballPoints(setsWon,note,side) {
  const pairs=[...String(note||'').matchAll(/(\d+)-(\d+)/g)];
  if(pairs.length)return pairs.reduce((sum,m)=>sum+Number(m[side===1?2:1]),0);
  return Math.max(0,Math.round(Number(setsWon)||0))*25;
}

// Counterfactual support contribution: score the identical roster with only
// this slot empty, using the actual production team-score pipeline. This keeps
// signature caps, chemistry, MuppetForce, bench synergies and role multipliers
// intact rather than estimating them from a random positional-fit roll.
function daSupportImpact(sport,score,slot,scorer){
  const calculate=scorer||(typeof teamScore==='function'?teamScore:null);
  if(!calculate||!Array.isArray(score?.rows))return null;
  const row=score.rows.find(r=>r.pos.id===slot&&r.cand);
  if(!row||(!row.pos.coach&&!row.pos.bench))return null;
  const roster=Object.fromEntries(score.rows.filter(r=>r.cand).map(r=>[r.pos.id,r.cand]));
  const without={...roster};delete without[slot];
  const full=calculate(sport,roster),empty=calculate(sport,without);
  if(!Number.isFinite(full?.rating)||!Number.isFinite(empty?.rating))return null;
  const n=x=>Number.isFinite(x)?x:0;
  const specialtyPercent=n(score.commanderEffect?.percent);
  const specialtyFull=full.rating*specialtyPercent/100;
  const specialtyWithout=row.pos.coach?0:empty.rating*specialtyPercent/100;
  const parts={
    'Role multiplier':n(full.playerScore)*n(full.mult)-n(empty.playerScore)*n(empty.mult),
    'Signature lift':n(full.sig?.lift)-n(empty.sig?.lift),
    'Team chemistry':n(full.syn?.total)-n(empty.syn?.total),
    'MuppetForce teamwork':n(full.muppetTeam?.points)-n(empty.muppetTeam?.points),
    'Bench chemistry':n(full.benchChem?.points)-n(empty.benchChem?.points),
    'Variant rating bonus':n(full.variantBonus)-n(empty.variantBonus),
    'Team variety':n(full.variety?.pts)-n(empty.variety?.pts),
    'Campaign commander specialty':specialtyFull-specialtyWithout
  };
  const total=full.rating-empty.rating+specialtyFull-specialtyWithout;
  // Keep any future score components visible rather than silently dropping them.
  const remainder=total-Object.values(parts).reduce((sum,x)=>sum+x,0);
  if(Math.abs(remainder)>1e-7)parts['Other team-rating effects']=remainder;
  const round=x=>Math.round(x*100)/100;
  // What produced the role multiplier, so the report can show its working.
  const detail={sport,fit:round(n(row.fit)),playerScore:round(n(full.playerScore)),
    multiplierWith:Math.round(n(full.mult)*1000)/1000,multiplierWithout:Math.round(n(empty.mult)*1000)/1000,
    leadershipNote:sport==='brawl'&&row.pos.coach&&row.cand&&typeof window!=='undefined'&&window.DA_COMBAT_TRANSFER&&window.DA_COMBAT_TRANSFER.combatTransfer(row.cand).command<1?
      'Leadership was earned in sport, not commanding fighters, so it counts '+Math.round(window.DA_COMBAT_TRANSFER.combatTransfer(row.cand).command*100)+'% above an untrained baseline in a fight.':'',
    system:row.pos.coach&&full.syn?.style?{label:String(full.syn.style.label||''),match:String(full.syn.style.match||''),points:round(n(full.syn.style.pts))}:null};
  return {detail,points:round(total),parts:Object.fromEntries(Object.entries(parts).filter(([,x])=>Math.abs(x)>=.005).map(([k,x])=>[k,round(x)])),
    opponentPenalty:round(n(full.sig?.chaos)-n(empty.sig?.chaos))};
}
function daBoxScore(sport,score,points,seed='',options={}) {
  const entries=(score?.rows||[]).filter(r=>r.cand).map(r=>({
    id:r.cand.id,name:typeof daShownName==='function'?daShownName(r.cand):r.cand.n,role:r.pos.ab,position:r.pos.id,fit:Math.round(r.fit||0),
    active:!r.pos.coach&&!r.pos.bench,attrs:r.cand.a||[],imp:r.pos.imp||.8,
    stats:[],impact:0,delta:0
  }));
  const attrs=['spd','agi','str','siz','lep','end','tch','acc','ref','iq','clu','ldr'];
  const val=(r,k)=>r.attrs[attrs.indexOf(k)]||50;
  const pulse=r=>.81+.38*daHash(seed+':'+r.id+':'+r.position);
  for(const r of entries){r.impact=r.active?Math.max(0,Math.round(r.fit*pulse(r))):r.fit;r.delta=r.impact-r.fit;}
  const active=entries.filter(r=>r.active);
  function metric(label,total,eligible,weight,salt) {
    const candidates=active.filter(eligible||(()=>true));
    if(!candidates.length)return 0;
    const recipients=candidates;
    const allocation=daAllocate(total,recipients.map(r=>Math.max(.01,(weight?weight(r):r.fit)*pulse(r))));
    recipients.forEach((r,i)=>r.stats.push([label,allocation[i]]));
    return allocation.reduce((a,b)=>a+b,0);
  }
  function only(ids){return r=>ids.includes(r.position);}
  const total=Math.max(0,Math.round(Number(points)||0));
  const summary={sport,teamPoints:total};
  // New Battle Royale bouts store the actual simulated exchanges. Individual
  // damage and mitigation are sourced from those exchanges, never from KOs.
  if(sport==='brawl'&&Array.isArray(options.combatSide?.fighters)){
    const logs=new Map(options.combatSide.fighters.map(f=>[f.id,f]));
    active.forEach(r=>{
      const log=logs.get(r.id)||{};
      r.stats.push(['DMG',Math.max(0,Math.round(log.dmg||0))]);
      r.stats.push(['KOs',Math.max(0,Math.round(log.kos||0))]);
      if(r.position.startsWith('tk')){
        r.stats.push(['ABS',Math.max(0,Math.round(log.abs||0))]);
        r.stats.push(['MIT',Math.max(0,Math.round(log.mit||0))]);
      }
    });
    summary.combatLogged=true;
  } else switch(sport) {
    case 'basketball': {
      const offense=r=>((val(r,'acc')*1.6+val(r,'tch')+val(r,'clu'))/3.6)*({pg:1.12,sg:1.40,sf:1.20,pf:.98,c:1.03}[r.position]||1);
      metric('PTS',total,null,offense,'pts');
      metric('REB',Math.round(35+total*.12),null,r=>val(r,'siz')*.5+val(r,'str')*.3+val(r,'lep')*.2+({c:70,pf:45,sf:16,pg:0,sg:0}[r.position]||0),'reb');
      metric('AST',Math.round(total*.22),null,r=>val(r,'iq')+val(r,'tch')+({pg:130,sg:35,sf:20,c:10}[r.position]||0),'ast');
      metric('STL',Math.max(1,Math.round(total*.062)),null,r=>val(r,'ref')+val(r,'agi'),'stl');
      metric('BLK',Math.max(1,Math.round(total*.043)),null,r=>val(r,'siz')+val(r,'lep')+({c:90,pf:65}[r.position]||0),'blk');
      metric('TOV',Math.max(1,Math.round(total*.105)),null,r=>val(r,'tch')+({pg:40,sg:25}[r.position]||0),'tov');
      break;
    }
    case 'football': {
      const b=daFootballBreakdown(total);
      summary.scoring=b;
      const receiving=only(['wr1','wr2','slot','te']),runner=only(['rb','qb']);
      const skill=only(['qb','rb','wr1','wr2','slot','te']);
      summary.unassignedTD=b.td?0:0;
      const assignedTD=metric('TD',b.td,skill,r=>val(r,'spd')+val(r,'tch')+({rb:85,wr1:60,wr2:50,te:35,slot:45,qb:18}[r.position]||0),'td');
      summary.unassignedTD=b.td-assignedTD;
      metric('Pass YDS',Math.round(145+total*5),only(['qb']),r=>val(r,'acc')+val(r,'iq'),'pass');
      metric('Rush YDS',Math.round(55+total*2.7),runner,r=>val(r,'spd')+val(r,'agi')+({rb:90,qb:5}[r.position]||0),'rush');
      metric('Rec YDS',Math.round(145+total*5),receiving,r=>val(r,'tch')+val(r,'spd')+({wr1:40,wr2:30,slot:25,te:20}[r.position]||0),'rec');
      const defense=only(['de1','de2','dt1','dt2','olb1','olb2','mlb','cb1','cb2','fs','ss']);
      const pressure=only(['de1','de2','dt1','dt2','olb1','olb2','mlb']);
      const coverage=only(['cb1','cb2','fs','ss','olb1','olb2','mlb']);
      metric('TACK',Math.round(37+total*.15),defense,r=>val(r,'ref')+val(r,'str')+({mlb:55,olb1:25,olb2:25}[r.position]||0),'tack');
      metric('SACK',Math.max(0,Math.min(5,Math.round((score.rating||70)/28))),pressure,r=>val(r,'str')+val(r,'spd')+({de1:50,de2:50}[r.position]||0),'sack');
      metric('INT',Math.max(0,Math.min(3,Math.round((score.rating||70)/68))),coverage,r=>val(r,'ref')+val(r,'iq')+({cb1:45,cb2:45,fs:35,ss:25}[r.position]||0),'int');
      break;
    }
    case 'brawl': {
      const tank=only(['tk1','tk2']),dps=only(['d1','d2','d3']);
      metric('KOs',total,null,r=>(r.position.startsWith('d')?2.4:1)*val(r,'str'),'kos');
      // Historical results without a combat log can show estimated KOs only.
      // Do not fabricate damage, absorption or mitigation from the final score.
      break;
    }
    case 'soccer':case 'hockey': {
      const scorer=sport==='soccer'?r=>!['gk','lb','rb','lcb','rcb'].includes(r.position):r=>r.position!=='g';
      const w=r=>val(r,'acc')+val(r,'spd')+({st:120,lw:75,rw:75,c:75}[r.position]||0);
      metric('G',total,scorer,w,'goals');
      metric('A',Math.round(total*(sport==='soccer'?.8:1.5)),r=>!['gk','g'].includes(r.position),r=>val(r,'iq')+val(r,'tch'),'assists');
      metric(sport==='soccer'?'SAVES':'SV',sport==='soccer'?4:29,r=>['gk','g'].includes(r.position),r=>val(r,'ref'),'saves');
      break;
    }
    case 'baseball': {
      const bats=r=>r.position!=='p';
      metric('R',total,bats,r=>val(r,'spd')+val(r,'tch'),'runs');
      metric('H',Math.round(4+total*.95),bats,r=>val(r,'tch')+val(r,'acc'),'hits');
      metric('RBI',Math.max(0,total-1),bats,r=>val(r,'acc')+val(r,'str'),'rbi');
      metric('K',Math.round(5+(score.rating||70)/16),only(['p']),r=>val(r,'acc')+val(r,'str'),'strikeouts');
      break;
    }
    case 'volleyball': {
      const estimatedPoints=daVolleyballPoints(total,options.note,options.side||0);
      summary.teamRallyPoints=estimatedPoints;
      // Calibrated against 50 distinct 2025 men's NCAA/VNL matches (100 team box
      // scores). Actual leading-scorer share: p25 26.4%, median 29.7%, p75
      // 33.3%, p90 36.6%; 17% of teams under 25% and 14% above 35%.
      // data/research/mens-vb-2025-results.json
      const pinRoles=['oh1','oh2','opp'],pins=active.filter(r=>pinRoles.includes(r.position));
      const focusRoll=daHash(seed+':vb:focus'),balanced=focusRoll<.17,dominant=focusRoll>.86;
      // Balanced games spread attempts across three pins and give middles more
      // opportunities. Typical games favor high-volume pins and a featured hitter.
      const roleAttack=balanced
        ? {oh1:1.25,oh2:1.25,opp:1.25,mb1:.70,mb2:.70,s:.10}
        : {oh1:1.55,oh2:1.32,opp:1.68,mb1:.52,mb2:.52,s:.10};
      const focusWeights=pins.map(r=>(roleAttack[r.position]||1)*Math.pow(Math.max(25,r.fit)/70,.8));
      const focusTotal=focusWeights.reduce((sum,w)=>sum+w,0);
      let focusIndex=-1,needle=daHash(seed+':vb:featured')*focusTotal;
      for(let i=0;i<focusWeights.length;i++){needle-=focusWeights[i];if(needle<=0){focusIndex=i;break;}}
      if(focusIndex<0&&pins.length)focusIndex=pins.length-1;
      const featuredId=pins[focusIndex]?.id;
      const usageRoll=daHash(seed+':vb:usage');
      const featureMultiplier=balanced?1.06:focusRoll>.985?2.6:dominant
        ? 1.70+.45*usageRoll
        : 1.15+.33*usageRoll;
      const attackWeight=r=>{
        const base=roleAttack[r.position]||.1;
        const ability=Math.pow(Math.max(25,r.fit)/70,.85);
        const nightly=.78+.44*daHash(seed+':vb:attack:'+r.position+':'+r.id);
        return Math.max(.01,base*ability*nightly*(r.id===featuredId?featureMultiplier:1));
      };
      summary.attackFeatured=balanced?null:featuredId;
      summary.attackBalanced=balanced;
      // Strict position eligibility: liberos only DIG/AST/ACE; middles only KILLS/BLK/ACE.
      metric('KILLS',Math.round(estimatedPoints*.51),only(['oh1','oh2','mb1','mb2','opp','s']),attackWeight,'kills');
      metric('AST',Math.round(estimatedPoints*.46),only(['s','lib','oh1','oh2','opp']),
        r=>(val(r,'acc')+val(r,'iq'))*({s:9,lib:.36,oh1:.22,oh2:.22,opp:.18}[r.position]||.1),'assists');
      metric('DIG',Math.round(estimatedPoints*.54),only(['lib','s','oh1','oh2','opp']),
        r=>(val(r,'ref')+val(r,'agi'))*({lib:2.9,s:.85,oh1:1.25,oh2:1.55,opp:.62}[r.position]||1),'digs');
      metric('BLK',Math.round(estimatedPoints*.075),only(['mb1','mb2','opp','oh1','oh2','s']),
        r=>(val(r,'siz')+val(r,'lep'))*({mb1:3.2,mb2:3.2,opp:1.15,oh1:.55,oh2:.55,s:.25}[r.position]||1),'blocks');
      // Serving aces are sporadic and may be concentrated on one hot server.
      const serverIndex=Math.floor(daHash(seed+':vb:server')*active.length);
      const serverId=active[serverIndex]?.id;
      metric('ACE',Math.round(estimatedPoints*.05),null,
        r=>(val(r,'acc')+val(r,'str'))*(r.id===serverId?2.25:1)*(.65+.7*daHash(seed+':vb:serve:'+r.id)),'aces');
      // Individual scoring points exclude opposition errors and do not include
      // digs or assists. Sum of player PTS = team kills + blocks + aces.
      for(const r of active){
        const stat=k=>r.stats.find(([name])=>name===k)?.[1]||0;
        r.stats.unshift(['PTS',stat('KILLS')+stat('BLK')+stat('ACE')]);
      }
      break;
    }
    default:metric('Scoring',total,null,r=>r.fit,'scoring');
  }
  entries.forEach(r=>{
    if(!r.active){
      const support=daSupportImpact(sport,score,r.position,options.supportScorer);
      r.support=support;
      const label=r.position==='cmd'?'Leadership impact (rating pts)':r.position==='hc'||r.position==='mgr'?'Coaching impact (rating pts)':'Bench impact (rating pts)';
      r.stats.push([label,support?support.points:'—']);
      if(support?.opponentPenalty)r.stats.push(['Opponent rating penalty',support.opponentPenalty]);
    }
    delete r.attrs;delete r.imp;delete r.active;
  });
  entries.summary=summary;
  return entries;
}

function daSupportExplanation(row){
  if(!row||!Object.prototype.hasOwnProperty.call(row,'support'))return '';
  const s=row.support;
  const signed=x=>(x>0?'+':'')+x.toFixed(2);
  return '<details class="da-fighter-why"><summary>How support impact was calculated</summary><div>'+
    (s?((s.detail?`Role rating ${s.detail.fit.toFixed(1)} from this character's own attributes (${row.position==='bn'?(s.detail.sport==='brawl'?'Clutch, Reflexes, Agility, Endurance, Accuracy and Leadership':'Endurance, Leadership, Clutch and Agility'):'Game IQ, Leadership and Clutch'}). `+
        `With this character the fighters' combined score (${s.detail.playerScore.toFixed(1)}) is multiplied by ×${s.detail.multiplierWith.toFixed(3)}; with the slot empty, by ×${s.detail.multiplierWithout.toFixed(3)}. `+
        (s.detail.leadershipNote?esc(s.detail.leadershipNote)+' ':'')+
        (s.detail.system?`Command style "${esc(s.detail.system.label)}": ${esc(s.detail.system.match)} with this roster (${signed(s.detail.system.points)}). `:
          row.position==='bn'?'':'No command style is on record for this character, so roster compatibility is neutral. '):'')+
      'Total = team rating with this character minus team rating with this slot empty. '+Object.entries(s.parts).map(([k,v])=>esc(k)+': '+signed(v)).join(' · ')+
      (s.opponentPenalty?' · Additional opponent rating penalty: '+signed(s.opponentPenalty):'')+
      '. This is a pre-match rating contribution, not measured damage or a replay of the battle. In a Battle Royale the team rating has one combat effect: it sets the team damage multiplier shown in each fighter\'s breakdown. Commander and reinforcement contributions overlap and should not be added together. Match-specific random effects are separate.'):
      'The original roster scoring data is unavailable. No impact value has been invented.')+'</div></details>';
}
function daReport(sport,score,points,title='',options={}) {
  if(!score?.rows)return '';
  const result=daBoxScore(sport,score,points,options.seed||title,options);
  const active=result.filter(r=>!['hc','mgr','cmd','bn'].includes(r.position));
  const top=[...active].sort((a,b)=>b.delta-a.delta)[0];
  const low=[...active].sort((a,b)=>a.delta-b.delta)[0];
  const weakest=[...active].sort((a,b)=>a.fit-b.fit)[0];
  const primary=({basketball:'PTS',football:'TD',brawl:'DMG',soccer:'G',hockey:'G',baseball:'R',volleyball:'PTS'})[sport]||'Scoring';
  const getMetric=r=>r.stats.find(x=>x[0]===primary)?.[1]||0;
  const leader=[...active].sort((a,b)=>getMetric(b)-getMetric(a))[0];
  const scouting=leader&&weakest?`<p class="note"><b>Scouting takeaway:</b> ${esc(leader.name)} led the roster in projected ${esc(primary)} (${getMetric(leader)}). Lowest positional fit: ${esc(weakest.name)} (${weakest.fit}) at ${esc(weakest.role)}; consider that slot first when evaluating possible upgrades. These are model estimates, not evidence of actual poor play.</p>`:'';
  const scoring=result.summary?.scoring;
  const footer=scoring?`<p class="note">Scoring allocation: ${scoring.td} TD × 7 + ${scoring.fg} FG × 3 + ${scoring.safeties} safeties × 2${scoring.unassigned?' + '+scoring.unassigned+' other':''} = ${scoring.total}. Field goals are team special-teams points; no kicker position exists on this roster.${result.summary.unassignedTD?' '+result.summary.unassignedTD+' touchdown(s) cannot be assigned because this lineup has no eligible scorer.':''}</p>`:
    sport==='volleyball'?`<p class="note">Estimated rally points: ${result.summary.teamRallyPoints}. Kills, blocks and aces are projected from rally totals, not official recorded events.</p>`:'';
  return `<div class="panel" style="padding:14px;margin-top:14px"><div class="sec"><h3 class="h">${esc(title||'After-action report')}</h3><span class="note">Simulated box score · not tracked play-by-play</span></div>
  <div class="tbl-wrap"><table class="t"><thead><tr><th>Character</th><th>Role</th><th>Fit</th><th>Form</th><th>Estimated contributions</th></tr></thead><tbody>${result.map(r=>`<tr><td>${esc(r.name)}</td><td>${esc(r.role)}</td><td class="num">${r.fit}</td><td class="num">${Object.prototype.hasOwnProperty.call(r,'support')?'—':`${r.impact} (${r.delta>=0?'+':''}${r.delta})`}</td><td>${r.stats.map(([k,v])=>`${esc(k)}: <b class="num">${v}</b>`).join(' · ')}${daSupportExplanation(r)}</td></tr>`).join('')}</tbody></table></div>
  ${footer}${scouting}<p class="note" style="margin:10px 0 0">${top?'Strongest simulated form vs baseline: '+esc(top.name)+'. ':''}${low&&low!==top?'Below baseline: '+esc(low.name)+'. ':''}Form varies deterministically by matchup; use these as scouting estimates, not observed statistics.</p></div>`;
}

function daGameReport(sport,teamA,teamB,game,seed='') {
  if(!game||!teamA?.score||!teamB?.score||!Array.isArray(game.line))return '';
  const winner=game.w;
  const aPoints=winner===-1?game.line[0]:winner===game.a?game.line[0]:game.line[1];
  const bPoints=winner===-1?game.line[1]:winner===game.b?game.line[0]:game.line[1];
  return daReport(sport,teamA.score,aPoints,teamA.name,{seed:seed+':a',note:game.line[2],side:winner===game.a?0:1,opponentPoints:bPoints,combatSide:game.combat?.sides?.[0]})+
    daReport(sport,teamB.score,bPoints,teamB.name,{seed:seed+':b',note:game.line[2],side:winner===game.b?0:1,opponentPoints:aPoints,combatSide:game.combat?.sides?.[1]});
}

/* Explain the actual pre-score calculation, not a reconstructed combat narrative.
   The base rating already includes coach quality, chemistry, signature lifts and
   style modifiers. Each later adjustment is the value actually used to decide. */
function daMatchBreakdown(detail,scoreA,scoreB,nameA='Your team',nameB='Opponent',outcome=null,combat=null) {
  if(!detail)return '<p class="note">Detailed match adjustments were not saved for this older result.</p>';
  const fix=n=>Number.isFinite(Number(n))?Number(n):0;
  const signed=n=>(fix(n)>=0?'+':'')+fix(n).toFixed(2);
  const num=n=>fix(n).toFixed(2);
  const A=esc(nameA),B=esc(nameB);
  const row=(label,key,showSigned=true)=>`<tr><td>${label}</td><td class="num">${showSigned? signed(detail[key]?.[0]):num(detail[key]?.[0])}</td><td class="num">${showSigned? signed(detail[key]?.[1]):num(detail[key]?.[1])}</td></tr>`;
  const coachInfo=(sc,name)=>{
    if(!sc)return '';
    const st=sc.syn?.style,quality=sc.coachFit==null?'':` Coach quality: ${num(sc.coachFit)}/99 (multiplier ×${num(.9+.2*sc.coachFit/99)}).`;
    if(!st)return `<p class="note"><b>${esc(name)}:</b> No specialized coaching system was assigned.${quality}</p>`;
    const fit=st.match||(st.pts>.15?'Good fit':st.pts<-.15?'Poor fit':'Neutral');
    if(st.version===2){
      const members=Array.isArray(st.members)?st.members:[];
      const components=[['Absolute proficiency',.5*1.4*st.absolute],['Philosophical compatibility',.3*1.4*st.philosophy],['Tactical specialization',.2*1.4*st.specialization]];
      const rows=members.map(m=>`<li><b>${esc(m.name)}</b>${m.weight<1?' (reinforcement, half weight)':''}: priority attributes ${num(m.focus)}/99; tactical differential ${signed(m.diff)}; philosophy ${m.known?esc(m.reason)+' ('+signed(m.philosophy)+')':'not rated (neutral)'}. Weighted rating contribution ${signed(1.4*m.weight*m.contribution/members.reduce((sum,x)=>sum+x.weight,0))}.</li>`).join('');
      return `<p class="note"><b>${esc(name)}:</b> ${esc(st.name)} — ${esc(st.label)}: <b>${esc(fit)} (${signed(st.pts)} rating)</b>. Priority attributes ${num(st.focusAvg)}/99. ${components.map(([label,value])=>label+' '+signed(value)).join(' · ')}. Philosophy rated for ${st.philosophyKnown}/${members.length} members.${quality}</p><details class="note"><summary>Why this coaching fit?</summary><ul>${rows}</ul></details>`;
    }
    return `<p class="note"><b>${esc(name)}:</b> ${esc(st.name)} — ${esc(st.label)}: <b>${esc(fit)} (${signed(st.pts)} rating)</b>. System-priority attributes average ${num(st.focusAvg)} versus overall roster attributes ${num(st.baseline)}.${quality}</p>`;
  };
  const chemInfo=(sc,name)=>{
    const api=typeof DA_FIGHT_CHEMISTRY==='undefined'?null:DA_FIGHT_CHEMISTRY,bonds=api?api.activeBonds(sc?.fightChem):[];
    return bonds.length?`<p class="note"><b>${esc(name)} · fight chemistry:</b> ${bonds.map(b=>esc(api.text(b))+' ('+esc(b.members.join(', '))+')').join(' · ')}.</p>`:'';
  };
  const diff=fix(detail.final?.[0])-fix(detail.final?.[1]),baseGap=fix(detail.base?.[0])-fix(detail.base?.[1]);
  const favourite=baseGap>0.001?nameA:baseGap<-.001?nameB:null;
  const winner=diff>0?nameA:diff<0?nameB:null;
  const upset=favourite&&winner&&favourite!==winner;
  const summary=combat
    ?`${combat.winner===0?nameA:nameB} knocked out all ${combat.sides?.[1-combat.winner]?.fighters?.length||5} opposing fighters in ${combat.rounds} simulated combat rounds. ${nameA} dealt ${fix(combat.sides?.[0]?.damage)} damage; ${nameB} dealt ${fix(combat.sides?.[1]?.damage)}. A higher effective rating helps but does not guarantee victory.`
    :outcome==='draw'?'The match ended in a draw under the sport\'s draw threshold, even though the adjusted ratings differed.':(upset?'Upset: ':'')+String(winner||'Neither team')+' '+(upset?'overcame a pre-match disadvantage of '+num(Math.abs(baseGap))+' rating points':'finished with the higher effective match rating')+(winner?' (margin '+num(Math.abs(diff))+').':'');
  return `<section class="panel" style="padding:14px;margin-top:14px"><div class="sec"><h3 class="h">Why this match ended this way</h3><span class="note">Actual simulation adjustments</span></div>
    <div class="tbl-wrap"><table class="t"><thead><tr><th>Rating stage</th><th>${A}</th><th>${B}</th></tr></thead><tbody>
    ${row('Team rating · roster + chemistry + coaching','base',false)}
    ${row('Opponent disruption','chaos')}
    ${row('Clutch / signature surges','spark')}
    ${detail.toon?row('ToonForce · situational comic physics','toon'):''}
    ${detail.variant?row('Variant ability · form-specific matchup','variant'):''}
    ${row('Match-day variation','random')}
    <tr><th>Effective match rating</th><th class="num">${num(detail.final?.[0])}</th><th class="num">${num(detail.final?.[1])}</th></tr>
    </tbody></table></div>
    <p class="note" style="margin:10px 0">${esc(summary)} ${combat?'Damage, defenses and knockouts come directly from simulated hits.':'The score uses the sport\'s scoring rules; other per-character statistics are modeled estimates.'}</p>
    ${Array.isArray(detail.toonEvents)&&detail.toonEvents.length?`<div class="note" style="margin:10px 0"><b>ToonForce moments (triggered in this match):</b><ul>${detail.toonEvents.map(e=>`<li>${esc(e.side===0?nameA:nameB)} · ${esc(e.character)} ${esc(e.note)} (+${num(e.points)} rating). Situational gag, not blanket immunity.</li>`).join("")}</ul></div>`:""}
    ${Array.isArray(detail.variantEvents)&&detail.variantEvents.length?`<div class="note" style="margin:10px 0"><b>Variant abilities in this matchup:</b><ul>${detail.variantEvents.map(e=>`<li>${esc(e.side===0?nameA:nameB)} · ${esc(e.character)} used ${esc(e.move)} (+${num(e.points)} rating)${e.defended?.length?' · resisted: '+esc(e.defended.join(', ')):''}${e.exposed?.length?' · vulnerability: '+esc(e.exposed.join(', ')):''}. ${esc(e.limit||'')}</li>`).join("")}</ul></div>`:""}
    ${combat?chemInfo(scoreA,nameA)+chemInfo(scoreB,nameB):''}${coachInfo(scoreA,nameA)}${coachInfo(scoreB,nameB)}
    </section>`;
}

function daUserMatches(sim) {
  const games=[];
  (sim?.games||[]).forEach((g,i)=>{if(g.a===0||g.b===0)games.push({...g,label:'Regular season · Match '+(i+1),key:'reg-'+i});});
  (sim?.rounds||[]).forEach((round,ri)=>(round||[]).forEach((g,gi)=>{
    if(g.a!==0&&g.b!==0)return;
    if(Array.isArray(g.games)&&g.games.length)g.games.forEach((match,mi)=>games.push({a:g.a,b:g.b,w:match.w,line:match.line,breakdown:match.breakdown,combat:match.combat,label:'Playoffs · Round '+(ri+1)+' · Game '+(mi+1),key:'po-'+ri+'-'+gi+'-'+mi}));
    else games.push({...g,label:'Playoffs · Round '+(ri+1),key:'po-'+ri+'-'+gi});
  }));
  return games;
}


/* One comparison for both teams; match totals and simulated contributions are
   never a second roster. All character numbers are model estimates. */
function daMetricKey(sport) {
  return ({basketball:'PTS',football:'TD',brawl:'DMG',soccer:'G',hockey:'G',baseball:'R',volleyball:'KILLS'})[sport]||'Scoring';
}
function daLineupMetric(row,sport) {
  const primary=daMetricKey(sport);
  if(!row)return null;
  if(Object.prototype.hasOwnProperty.call(row,'support'))return row.stats[0]||null;
  const base=row.stats.find(x=>x[0]===primary);
  if(sport==='brawl'&&base)return base;
  if(sport==='football'&&(!base||!base[1])) {
    const priority=['Pass YDS','Rush YDS','Rec YDS','TACK','SACK','INT'];
    return priority.map(k=>row.stats.find(x=>x[0]===k)).find(x=>x&&x[1])||base||row.stats[0]||null;
  }
  if((!base||!base[1])&&row.stats.length)return row.stats.find(x=>x[1])||row.stats[0];
  return base||null;
}
function daPointsFor(game,teamIndex) {
  if(!game||!Array.isArray(game.line))return 0;
  return Number(game.line[game.w===-1?(teamIndex===game.a?0:1):(game.w===teamIndex?0:1)])||0;
}
// A few moves carry a generic name in the engine; players see the reviewed one (battle-viewer/attack-looks.js).
const daShownMove=(name,move)=>typeof DA_ATTACK_LOOKS!=='undefined'&&move?DA_ATTACK_LOOKS.shownFor(name,move):move;
// The story of a fight, told like a page from a novel: no round numbers and no figures, only who did what
// to whom, in the order it happened. Every sentence comes from a recorded blow; nothing is invented.
function daBattleStory(combat,leftName,rightName,seed=''){
  const sides=combat.sides||[], winner=combat.winner===0?0:1;
  const winning=sides[winner],losing=sides[1-winner],names=[leftName,rightName];
  if(!winning||!losing)return '';
  const team=esc(names[winner]),rival=esc(names[1-winner]);
  const beats=combat.storyEvents||[];
  // The same seed always tells the same story; a turn of phrase is never used twice in a row.
  const last=new Map();
  const pick=(choices,key)=>{
    const kind=String(key).replace(/[0-9:]+$/,'')+choices.length;
    let i=Math.floor(daHash(seed+':'+key)*choices.length)%choices.length;
    if(choices.length>1&&last.get(kind)===i)i=(i+1)%choices.length;
    last.set(kind,i);return choices[i];
  };
  const opening=beats.length?pick([
    `For a moment nobody moves. Then ${esc(names[0])} and ${esc(names[1])} crash together, and the quiet is gone for good.`,
    `There is no signal and no warning. ${esc(names[0])} and ${esc(names[1])} simply break toward each other, and the field disappears under the noise.`,
    `${esc(names[0])} on one side, ${esc(names[1])} on the other, and a strip of open ground between them that nobody expects to stay empty for long.`
  ],'opening'):`${esc(names[0])} met ${esc(names[1])}, and only one side walked away.`;
  // How hard a blow lands is told in words, measured against the other recorded blows of this fight.
  const sizes=beats.map(e=>Number(e.incoming)||0).sort((x,y)=>x-y),mid=sizes[Math.floor(sizes.length/2)]||0;
  const lines=beats.map((e,i)=>{
    const a=esc(e.attacker),t=esc(e.target),move=esc(daShownMove(e.attacker,e.move)),named=e.move&&e.move!=='Standard attack',key=e.seq;
    const heavy=(Number(e.incoming)||0)>mid*1.35,light=(Number(e.incoming)||0)<mid*.6;
    const turn=i>0&&beats[i-1].side!==e.side;
    const lead=e.targeting==='intercept'?pick([`${t} steps into a blow meant for someone else. `,`The strike is aimed at a teammate, and ${t} gets there first. `],'g'+key):
      turn?pick(['The answer comes at once. ','It does not go unanswered. ','Across the field, someone has been waiting for exactly that. ','','',''],'t'+key):
      i>0&&beats[i-1].attacker===e.attacker&&e.seq-beats[i-1].seq<4?pick(['There is no pause. ','',''],'r'+key):'';
    let text;
    if(e.ko)text=named?pick([
        `${a} calls on ${move}, and ${t} has nothing left to meet it with. ${t} goes down and stays down.`,
        `${move} finds ${t} at last. When the light clears, ${a} is the only one of the two still standing.`,
        `${a} puts everything into ${move}. ${t} folds beneath it and does not get up.`,
        `${t} sees ${move} coming and can do nothing about it. ${a} does not look back to check.`,
        `It is ${move} that settles it. ${a} lowers a hand, and ${t} is no longer part of this.`],'k'+key):
      pick([
        `${a} sees the opening and takes it, and ${t} crumples.`,
        `One more blow from ${a} is one more than ${t} can carry. ${t} is out of the fight.`,
        `${a} closes the distance and finishes it; ${t} sinks to the ground and is still.`,
        `${t} tries to rise, and ${a} is already there. It ends quickly.`,
        `${a} does not hurry. One clean strike, and ${t} is finished.`,
        `Whatever ${t} had left, ${a} takes the last of it. ${t} falls.`,
        `${t} is a half step slow, and ${a} needs no more than that.`],'k'+key);
    else if(named)text=heavy?pick([
        `${a} lets ${move} loose, and it hits ${t} like a falling wall.`,
        `${move} tears across the gap from ${a}, and ${t} is thrown back hard.`,
        `${a} commits fully to ${move}, and ${t} pays for standing too close.`],'h'+key):
      light?pick([
        `${a} tries ${move}, but ${t} is already moving and it only grazes.`,
        `${move} clips ${t} on its way past, more warning than wound.`],'l'+key):
      pick([
        `${a} answers with ${move}, and ${t} staggers under it.`,
        `${a} drives ${move} straight at ${t}, who cannot get clear in time.`,
        `${t} looks up to find ${a}'s ${move} already on the way.`],'n'+key);
    else text=heavy?pick([
        `${a} catches ${t} flush, a blow that can be heard from the far side of the field.`,
        `${a} hits ${t} so hard the ground takes some of it.`],'h'+key):
      light?pick([
        `${a} swings for ${t} and finds only an edge of the target.`,
        `${a} tags ${t} in passing, nothing more.`],'l'+key):
      pick([
        `${a} wades in and lands clean on ${t}.`,
        `${a} presses forward, and ${t} gives ground with every step.`,
        `${t} turns too late and takes ${a}'s strike on the shoulder.`],'n'+key);
    if(!e.ko&&e.hp>0&&e.prevented>e.absorbed)text+=pick([` ${t} turns most of it aside and holds.`,` Somehow ${t} is still upright when it passes.`,` ${t} braces, takes it, and does not move.`],'w'+key);
    return lead+text;
  });
  // A paragraph breaks after someone falls, or when it has run long enough.
  const prose=[];let para=[];
  lines.forEach((text,i)=>{para.push(text);if(beats[i].ko||para.length>=4){prose.push(`<p>${para.join(' ')}</p>`);para=[];}});
  if(para.length)prose.push(`<p>${para.join(' ')}</p>`);
  if(!beats.length){
    // Earlier saves include who fell and to whom, but no ordered individual hits.
    const falls=sides.flatMap(s=>s.fighters||[]).filter(x=>x.koRound>0).sort((a,b)=>a.koRound-b.koRound);
    if(falls.length)prose.push(`<p>${falls.map((x,i)=>x.koBy?`${i?'Then ':''}${esc(x.koBy)} puts ${esc(x.name)} down.`:`${esc(x.name)} falls.`).join(' ')}</p>`);
  }
  const survivors=(winning.fighters||[]).filter(x=>x.hp>0&&x.name).map(x=>esc(x.name));
  const mvp=[...(winning.fighters||[])].filter(x=>x.name).sort((a,b)=>b.dmg-a.dmg)[0];
  const list=survivors.length>1?survivors.slice(0,-1).join(', ')+' and '+survivors[survivors.length-1]:survivors[0];
  const ending=`When it is finally quiet, ${team} stands victorious and there is no one left of ${rival} to argue the point.`+
    (survivors.length===1?` ${list} is the last one standing.`:survivors.length?` ${list} are still on their feet.`:'')+
    (mvp&&mvp.dmg>0?` If one name gets told afterward, it will be ${esc(mvp.name)}, who did more than anyone to break them.`:'');
  return `<div class="da-story da-novel"><p>${opening}</p>${!beats.length?'<p class="note">Archived fight: only knockout records are available; individual attacks were not saved.</p>':''}${prose.join('')}<p>${ending}</p></div>`;
}
// The one picture of a fight: a bar per character for the damage they dealt, on one scale for both teams.
function daDamageBars(combat,leftScore,rightScore,leftName,rightName){
  const sides=combat.sides||[];
  if(sides.length!==2)return '';
  const all=sides.flatMap(s=>s.fighters||[]);
  const hasHealth=all.length>0&&all.every(f=>Number.isFinite(f.hp)&&Number.isFinite(f.maxHp));
  const cands=[leftScore,rightScore].map(s=>new Map((s?.rows||[]).filter(r=>r.cand).map(r=>[r.cand.id,r.cand])));
  const max=Math.max(1,...all.map(f=>Math.max(0,Number(f.dmg)||0))),teamNames=[leftName,rightName];
  const teams=sides.map((side,i)=>{
    const fs=[...(side.fighters||[])].sort((a,b)=>(Number(b.dmg)||0)-(Number(a.dmg)||0)),alive=fs.filter(f=>f.hp>0).length;
    const rows=fs.map(f=>{
      const c=cands[i].get(f.id),name=f.name||c?.n||f.id,dmg=Math.max(0,Number(f.dmg)||0),out=hasHealth&&!(f.hp>0);
      return `<div class="da-damage-row ${out?'is-out':''}" data-fighter="${esc(f.id)}">${c&&typeof avatar==='function'?avatar(c):''}<div class="da-damage-main"><span class="da-damage-name">${esc(name)}${out?' <small>fell</small>':''}</span><div class="da-damage-track" role="img" aria-label="${esc(name)}: ${dmg} damage dealt${out?', fell in the fight':''}"><span style="width:${Math.min(100,100*dmg/max)}%"></span></div></div><b class="num">${dmg}</b></div>`;
    }).join('');
    return `<div class="da-damage-team ${i?'is-opponent':'is-your-team'}"><h4>${esc(teamNames[i])}${hasHealth?` <small>${alive} of ${fs.length} standing</small>`:''}</h4>${rows}</div>`;
  }).join('');
  return `<div class="da-damage" role="group" aria-label="Damage dealt by each character">${teams}</div>`;
}
function daBattleStatistics(combat,leftScore,rightScore,leftName,rightName){
  const sides=combat.sides||[];
  if(sides.length!==2)return '';
  const all=sides.flatMap(s=>s.fighters||[]);
  const hasHealth=all.length>0&&all.every(f=>Number.isFinite(f.hp)&&Number.isFinite(f.maxHp));
  const scoreMaps=[leftScore,rightScore].map(s=>new Map((s.rows||[]).filter(r=>r.cand).map(r=>[r.cand.id,r.cand])));
  const teamNames=[leftName,rightName];
  const metrics=[['dmg','Damage dealt'],['abs','Damage taken'],['mit','Damage blocked'],['kos','Eliminations']];
  const value=(f,key)=>Math.max(0,Number(f[key])||0);
  const maxima=Object.fromEntries(metrics.map(([key])=>[key,Math.max(1,...all.map(f=>value(f,key)))]));
  const bar=(key,label,amount,max,display=amount)=>`<div class="da-fighter-metric" data-metric="${key}"><div class="da-fighter-metric-label"><span>${label}</span><b class="num">${display}</b></div><div class="da-battle-track" role="img" aria-label="${label}: ${display}"><span style="width:${Math.min(100,Math.max(0,100*amount/max))}%"></span></div></div>`;
  const card=(f,i)=>{
    const c=scoreMaps[i].get(f.id),portrait=c&&typeof avatar==='function'?avatar(c):'';
    const name=f.name||c?.n||f.id;
    const status=hasHealth?`<small class="da-fighter-status ${f.hp>0?'is-alive':'is-eliminated'}">${f.hp>0?'Survived':`Eliminated${f.koRound?` · R${f.koRound}`:''}${f.koBy?` · by ${esc(f.koBy)}`:''}`}</small>`:'';
    return `<article class="da-battle-cell da-fighter-card" data-fighter="${esc(f.id)}"><div class="da-battle-name">${portrait}<span>${esc(name)}</span></div>${status}${metrics.map(([key,label])=>bar(key,label,value(f,key),maxima[key])).join('')}${hasHealth?bar('hp','Remaining HP',Math.max(0,f.hp),Math.max(1,f.maxHp),`${Math.max(0,f.hp)}/${f.maxHp}`):''}</article>`;
  };
  const teams=sides.map((s,i)=>{
    const fs=s.fighters||[],alive=fs.filter(f=>f.hp>0).length;
    return `<div class="da-battle-team ${i?'is-opponent':'is-your-team'}"><div class="da-battle-team-heading"><b>${esc(teamNames[i])}</b>${hasHealth?`<small>${fs.length-alive} eliminated · ${alive} survived</small>`:''}</div>${fs.map(f=>card(f,i)).join('')}</div>`;
  }).join('');
  return `<section class="da-battle-stats da-fighter-stats">${hasHealth?'<h4>Casualties &amp; survivors</h4>':'<p class="note">Individual survivor data was not saved for this result.</p>'}<div class="da-battle-grid">${teams}</div><p class="note da-fighter-stats-note">Each statistic uses the same scale across both teams; HP is relative to each fighter's maximum. Damage dealt includes excess on finishing blows. Damage taken is actual HP lost to enemy attacks. Damage blocked includes shields. Eliminations credit the final blow.</p></section>`;
}
function daComparison(sport,leftScore,rightScore,leftPoints,rightPoints,leftName='Your team',rightName='Opponent',seed='',options={}) {
  if(!leftScore?.rows||!rightScore?.rows)return '';
  // In Head-to-Head the left/right columns swap with the viewing player.
  // Seed each team's projections by its stable match-side identity instead of
  // its current on-screen column so both clients see identical box scores.
  const stableSideKeys=options.stableSideKeys||['left','right'];
  const left=daBoxScore(sport,leftScore,leftPoints,seed+':'+stableSideKeys[0],{note:options.note,side:options.leftSide||0,opponentPoints:rightPoints,combatSide:options.combat?.sides?.[0],supportScorer:options.supportScorer});
  const right=daBoxScore(sport,rightScore,rightPoints,seed+':'+stableSideKeys[1],{note:options.note,side:options.rightSide||0,opponentPoints:leftPoints,combatSide:options.combat?.sides?.[1],supportScorer:options.supportScorer});
  const primary=sport==='brawl'&&!options.combat?'KOs':daMetricKey(sport);
  const total=(rows,key)=>rows.reduce((sum,row)=>sum+(row.stats.find(x=>x[0]===key)?.[1]||0),0);
  const leftTotal=total(left,primary),rightTotal=total(right,primary),denom=Math.max(1,leftTotal+rightTotal);
  const lPct=Math.round(100*leftTotal/denom);
  const fighterLogs=(options.combat?.sides||[]).map(side=>new Map((side?.fighters||[]).map(f=>[f.id,f])));
  const cell=(r,side=0)=>{
    if(!r)return '<span class="muted">—</span>';
    const main=daLineupMetric(r,sport);
    const log=sport==='brawl'?fighterLogs[side]?.get(r.id):null;
    // Native nested details avoid an additional dialog and explain the actual
    // per-character outcome; never claim DMG is an immutable lore attribute.
    let explanation='';
    if(log&&typeof log.attacks==='number'){
      const hits=Number(log.hits)||0,attempts=Number(log.attacks)||0;
      // Every target is listed so the breakdown always adds up to the DMG total.
      const targets=Object.values(log.targets||{}).sort((a,b)=>b.dmg-a.dmg);
      const targetSum=targets.reduce((sum,t)=>sum+(Number(t.dmg)||0),0);
      const overkill=Number(log.overkill)||0;
      const domainNote=log.skillDomain==='sport'?'Skill ratings come from sport, not combat: Touch, Accuracy and Game IQ count only partly in a fight; physical traits count in full.':
        log.skillDomain==='sport-trained'?'Skill ratings come from sport, with documented fight training: Touch, Accuracy and Game IQ count partly in a fight.':'';
      const why=[
        log.apexRank===2?`Apex form: exceptional damage${log.apexOneAction?'':', a second attack per round'} and +${Number(log.apexHp)||0} combat HP.`:
          log.apexRank===1?`Empowered form: enhanced damage${log.apexOneAction?'':', a second attack per round'} and +${Number(log.apexHp)||0} combat HP.`:'',
         `${hits} hits from ${attempts} attacks over ${Number(log.roundsAlive)||0} rounds alive`+
           (Number(log.avgHitChance)>0?` (average chance to hit ${Math.round(log.avgHitChance*100)}%; each attack is rolled separately).`:'.'),
        log.intrinsicRank?`Intrinsic cosmic power: +${Number(log.intrinsicHp)||0} combat HP, ×${Number(log.combatMultiplier).toFixed(2)} attack power, up to two actions per round.`:'',
        Number.isFinite(log.offenseCredibility)?`Offensive capability: ${Math.round(log.offenseCredibility*100)}% · attack fit ${Number(log.attackFit).toFixed(1)} · team damage multiplier ×${Number(log.teamSupport).toFixed(2)} (from the whole team's rating, including commander and reinforcement).`:'',
        domainNote,
        log.proficiency?`Documented ${esc(log.proficiency)} fighting proficiency (${esc(log.proficiencyTechnique)}): the technique carries the blow instead of raw strength.`:'',
        Array.isArray(log.weakTo)&&log.weakTo.length?`Documented weakness to ${esc(log.weakTo.join(', '))} attacks.`:'',
        log.powerUses?`${esc(daShownMove(log.name,log.powerMove)||'Signature move')}: ${log.powerUses} attempts, ${Number(log.powerDmg)||0} DMG (already in total).`:'',
        targets.length?'Targets: '+targets.map(t=>`${esc(t.name)} (${t.dmg} DMG, ${Number(t.hits)||0} hits)`).join(', ')+
          `. Total ${targetSum} DMG`+(overkill?`, of which ${overkill} was excess on a finishing blow.`:'.'):'No successful hits recorded.',
        typeof log.receivedHits==='number'?`Took ${Number(log.abs)||0} damage from ${log.receivedHits} hits; blocked ${Number(log.mit)||0}${log.shieldAbsorbed?` (${Number(log.shieldAbsorbed)} by a ${esc(log.shieldKind)} shield)`:''}.`:'',
        log.rage?`Rage: he got angrier as he was hurt, hitting harder and shrugging off more. He ended the fight ${esc(DA_RAGE.stage(log.rage)?.label||'angry')}.`:'',
        log.rangeSkips?`Out of range: ${log.rangeSkips} action opportunities skipped until front-line access opened.`:'',
        log.intercepts?`Intercepted ${log.intercepts} attacks for rear allies.`:'',
        log.redirected?`${log.redirected} incoming attacks intercepted by allies.`:'',
        log.mended?`Steady healing: gave teammates ${Number(log.mended)} HP over the fight.`:'',
        log.regenerated?`Regeneration: recovered ${Number(log.regenerated)} HP over the fight.`:'',
        log.wardHp?`Bounded power ward: +${log.wardHp} protective HP at start.`:'',
        log.wear?`Ability strain: ${log.wear} HP lost (not credited as opponent DMG).`:'',
        log.koRound?`Knocked out in round ${log.koRound}${log.koBy?' by '+esc(log.koBy):''}.`:
          `Remaining HP: ${Number(log.hp)||0}/${Number(log.maxHp)||0}.`,
        log.powerLimit?`Limit: ${esc(log.powerLimit)}`:''
      ].filter(Boolean).join(' ');
      // Source links are shown only for allowlisted editorial publishers.
      // Variant metadata is not assumed safe to interpolate into a URL.
      const source=String(log.powerSource||'');
      const trusted=/^https:\/\/(?:www\.)?(?:dc\.com|marvel\.com|tolkiengateway\.net)\//.test(source);
      const sourceHTML=trusted?` <a href="${esc(source)}" target="_blank" rel="noopener noreferrer">Source material</a>`:'';
      explanation=`<details class="da-fighter-why"><summary>Why this DMG?</summary><div>${why}${sourceHTML}</div></details>`;
    }
    return `<div class="da-player"><span class="da-name">${esc(r.name)}</span><span class="da-primary">${main?`<b class="num">${main[1]}</b> <small>${esc(main[0])}</small>`:'—'}</span>
      <span class="da-secondary">${r.stats.filter(x=>x!==main).map(([key,value])=>`<span>${esc(key)} <b class="num">${value}</b></span>`).join('')}</span>${explanation}${daSupportExplanation(r)}</div>`;
  };
  const pairs=Array.from({length:Math.max(left.length,right.length)},(_,i)=>{
    const a=left[i],b=right[i],role=a?.role||b?.role||'';
    return `<tr><td class="da-side">${cell(a,0)}</td><th scope="row" class="da-role">${esc(role)}</th><td class="da-side">${cell(b,1)}</td></tr>`;
  }).join('');
  const active=rows=>rows.filter(r=>!['hc','mgr','cmd','bn'].includes(r.position));
  const leading=rows=>active(rows).slice().sort((a,b)=>(daLineupMetric(b,sport)?.[1]||0)-(daLineupMetric(a,sport)?.[1]||0))[0];
  const winner=leftPoints===rightPoints?'draw':leftPoints>rightPoints?'left':'right';
  const leader=leading(winner==='right'?right:left);
  const leadMetric=leader&&daLineupMetric(leader,sport);
  const versions=[
    `${esc(leftName)} and ${esc(rightName)} finished ${leftPoints}–${rightPoints}.`,
    `The final score was ${leftPoints}–${rightPoints}, ${winner==='draw'?'with neither team ahead':winner==='left'?esc(leftName)+' on top':esc(rightName)+' on top'}.`,
    `${winner==='draw'?'Neither side separated itself':esc(winner==='left'?leftName:rightName)+' finished ahead'} in a ${leftPoints}–${rightPoints} matchup.`
  ];
  const narrative=versions[Math.floor(daHash(seed||leftName+rightName)*versions.length)] +
    (leader&&leadMetric?` ${esc(leader.name)} led the ${esc(winner==='right'?rightName:leftName)} projections with ${leadMetric[1]} ${esc(leadMetric[0])}.`:'') +
    (sport==='brawl'&&options.combat?' These gameplay contributions came from the simulated combat exchanges, not canonical fight footage.':' Player contributions are simulated estimates, not recorded play-by-play.');
  const extra=options.breakdown?`<details class="da-inner-details"><summary>How the match was calculated</summary>${options.breakdown}</details>`:'';
  const story=options.summaryHTML||'';
  const totals=`<div class="da-totals" role="group" aria-label="Team comparison">
      <div><span class="da-team-name">${esc(leftName)}</span><strong class="num">${leftPoints}</strong><small>${esc(primary)}: <b class="num">${leftTotal}</b></small></div>
      <div><span class="da-team-name">${esc(rightName)}</span><strong class="num">${rightPoints}</strong><small>${esc(primary)}: <b class="num">${rightTotal}</b></small></div>
    </div>
    <div class="da-sharebar" role="img" aria-label="${esc(primary)} estimate: ${leftTotal} for ${esc(leftName)} and ${rightTotal} for ${esc(rightName)}"><span style="width:${lPct}%"></span></div>
    <p class="da-estimate">${sport==='brawl'?(options.combat?'Damage, absorption, mitigation and KOs come from simulated combat exchanges; DMG includes any excess on a finishing blow. These are gameplay values, not canonical feats.':'Legacy match: no combat exchange log was recorded. KOs are estimated; damage statistics are unavailable.'):'Player contributions are simulated estimates.'}</p>`;
  const table=`<div class="tbl-wrap"><table class="t da-player-table"><thead><tr><th scope="col">${esc(leftName)}</th><th scope="col">Role</th><th scope="col">${esc(rightName)}</th></tr></thead><tbody>${pairs}</tbody></table></div>
      ${extra}`;
  // A fight's after-action page is two things: the damage bars and the story. Everything else is one fold away.
  if(sport==='brawl'&&options.combat)return `<section class="panel da-result da-simple" aria-label="After-action report">
    ${typeof DA_BATTLE_THEATER!=='undefined'?DA_BATTLE_THEATER.button(options.combat,leftName,rightName,seed):''}
    ${daDamageBars(options.combat,leftScore,rightScore,leftName,rightName)}
    <h4 class="da-simple-h">Battle Story</h4>
    ${daBattleStory(options.combat,leftName,rightName,seed)}
    <details class="da-toggle da-detail-toggle da-full">
      <summary>Full breakdown</summary>
      ${options.contextHTML||''}
      ${totals}
      <details class="da-toggle"><summary>Battle Statistics</summary>${daBattleStatistics(options.combat,leftScore,rightScore,leftName,rightName)}</details>
      ${story?`<details class="da-toggle"><summary>Match Context &amp; Variant Surges</summary><div class="da-battle-stats">${story}</div></details>`:''}
      <details class="da-toggle"><summary>Combat Analysis &amp; Fighter Breakdown</summary>${table}</details>
    </details>
  </section>`;
  return `${options.contextHTML||''}<section class="panel da-result" aria-label="Match statistics comparison">
    ${totals}
    <details class="da-toggle da-summary-toggle"><summary>Read Summary</summary><div class="da-story"><p>${narrative}</p>${story}</div></details>
    <details class="da-toggle da-detail-toggle">
      <summary>View Detailed Stats</summary>
      ${table}
    </details>
  </section>`;
}
function daMatchBrowser(sport,sim,teams,selected,summaryHTML='') {
  const matches=daUserMatches(sim);
  if(!matches.length)return '<div class="panel" style="padding:14px">No matches available for this team.</div>';
  const ix=selected==null||selected===''?matches.length-1:Math.min(matches.length-1,Math.max(0,Math.floor(Number(selected)||0)));
  const game=matches[ix],opp=game.a===0?game.b:game.a,left=teams[0],right=teams[opp];
  const aPts=daPointsFor(game,0),bPts=daPointsFor(game,opp);
  const sideA=game.w===-1?(game.a===0?0:1):(game.w===0?0:1);
  const sideB=game.w===-1?(game.a===opp?0:1):(game.w===opp?0:1);
  const firstIndex=game.a===0?0:1;
  const factors=daMatchBreakdown(game.breakdown,teams[game.a]?.score,teams[game.b]?.score,teams[game.a]?.name,teams[game.b]?.name,game.w===-1?'draw':null,game.combat);
  const orderedCombat=game.combat&&(game.a===0?game.combat:{...game.combat,sides:[...game.combat.sides].reverse(),winner:1-game.combat.winner});
  const recap=ix===matches.length-1?summaryHTML:'';
  return `<section class="da-match-browser">
    <label class="field-label"><span>Match</span><select data-input="report-match" id="report-match">${matches.map((g,i)=>`<option value="${i}" ${i===ix?'selected':''}>${esc(g.label)} · ${esc(teams[g.a===0?g.b:g.a].name)}</option>`).join('')}</select></label>
    <p class="da-match-outcome"><b>${game.w===-1?'Draw':game.w===0?'Win':'Loss'}</b> vs ${esc(right.name)} · <span class="num">${aPts}–${bPts}</span></p>
    ${daComparison(sport,left.score,right.score,aPts,bPts,left.name,right.name,game.key,{note:game.line[2],leftSide:sideA,rightSide:sideB,breakdown:factors,combat:orderedCombat,summaryHTML:recap,contextHTML:typeof armyReportHTML==="function"?armyReportHTML(game.combat,[teams[game.a].name,teams[game.b].name]):""})}
  </section>`;
}


if(typeof module!=='undefined'&&module.exports)module.exports={daSupportImpact,daAllocate,daHash,daFootballBreakdown,daVolleyballPoints,daBoxScore,daReport,daGameReport,daUserMatches,daMatchBreakdown,daComparison,daMetricKey,daLineupMetric,daPointsFor,daMatchBrowser,daBattleStory,daBattleStatistics,daDamageBars};
