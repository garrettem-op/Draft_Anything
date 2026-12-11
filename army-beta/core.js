(function(root){
const ATTRIBUTES = Object.freeze(['meleeOffense','rangedOffense','meleeDefense','rangedDefense','antiAir','antiArmor','mobility','moraleResilience']);
function count(n) { if (!Number.isSafeInteger(n) || n < 0) throw new RangeError('Invalid unit count'); return n; }
function validateRatings(ratings) {
  if (!ratings || Object.keys(ratings).length !== ATTRIBUTES.length || ATTRIBUTES.some(k => !Object.hasOwn(ratings,k) || !Number.isFinite(ratings[k]) || ratings[k]<0 || ratings[k]>100)) throw new TypeError('Invalid army ratings');
  return true;
}
function deploy(total, heroIds, reinforcementId, commanderId) {
  count(total);
  const ids=[...heroIds,...[reinforcementId,commanderId].filter(Boolean)];
  if (heroIds.length < 1 || heroIds.length > 5 || new Set(ids).size !== ids.length || ids.some(id=>typeof id !== 'string' || !id.trim())) throw new TypeError('Distinct active characters required');
  return {initial:total, casualties:0, phase:'frontline', companies:ids.map((id,i)=>({
    id, role:i<heroIds.length?'hero':id===reinforcementId?'reinforcement':'commander', alive:true, active:i<heroIds.length,
    units:i<heroIds.length?Math.floor(total/heroIds.length)+(i<total%heroIds.length?1:0):0
  })), independent:0, transfers:[]};
}
function verify(state) {
  count(state.initial); count(state.casualties); count(state.independent);
  if (!state.companies.length || new Set(state.companies.map(c=>c.id)).size!==state.companies.length) throw new Error('Invalid companies');
  let sum=state.casualties+state.independent;
  for(const c of state.companies) {
    count(c.units);
    if(typeof c.alive!=='boolean'||typeof c.active!=='boolean'||(!c.alive&&(c.units!==0||c.active)))throw new Error('Invalid company');
    sum+=c.units;
  }
  if(sum!==state.initial) throw new Error('Unit conservation violated');
  return true;
}
function resolveCompanyEvent(state,id,losses,heroDefeated=false) {
  verify(state); count(losses);
  if(typeof heroDefeated!=='boolean') throw new TypeError('Invalid defeat flag');
  const next={...state,companies:state.companies.map(c=>({...c})),transfers:[...state.transfers]};
  const c=next.companies.find(c=>c.id===id);
  if(!c?.alive || !c.active) throw new Error('Target not active');
  const actual=Math.min(c.units,losses);
  c.units-=actual; next.casualties+=actual;
  if(heroDefeated) {
    c.alive=false; c.active=false;
    // The Reinforcement takes the first fallen hero's place and company at once. Every later leaderless
    // company falls back to guard the Commander, who fights only when nobody is left in front of him.
    const reinforcement=next.companies.find(x=>x.alive&&x.role==='reinforcement');
    const commander=next.companies.find(x=>x.alive&&x.role==='commander');
    const stepsIn=!!reinforcement&&!reinforcement.active;
    const recipient=stepsIn?reinforcement:commander||reinforcement;
    if(recipient) recipient.units+=c.units; else next.independent+=c.units;
    next.transfers.push({from:id,to:recipient?.id||null,units:c.units});
    c.units=0;
    if(stepsIn)reinforcement.active=true;
    else if(!next.companies.some(x=>x.active&&x.alive)){
      if(commander){next.phase='commander';commander.active=true;}
      else next.phase=next.independent?'independent':'eliminated';
    }
  }
  verify(next); return next;
}
function loseIndependent(state,losses) {
  verify(state); count(losses);
  if(state.phase!=='independent')throw new Error('Independent army is not active');
  const actual=Math.min(state.independent,losses);
  const next={...state,independent:state.independent-actual,casualties:state.casualties+actual};
  if(!next.independent)next.phase='eliminated';
  verify(next);return next;
}

root.DA_ARMY_CORE={ATTRIBUTES,validateRatings,deploy,verify,resolveCompanyEvent,loseIndependent};
})(globalThis);
