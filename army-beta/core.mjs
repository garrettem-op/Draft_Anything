export const ATTRIBUTES = Object.freeze(['meleeOffense','rangedOffense','meleeDefense','rangedDefense','antiAir','antiArmor','mobility','moraleResilience']);
function count(n) { if (!Number.isSafeInteger(n) || n < 0) throw new RangeError('Invalid unit count'); return n; }
export function validateRatings(ratings) {
  if (!ratings || Object.keys(ratings).length !== ATTRIBUTES.length || ATTRIBUTES.some(k => !Object.hasOwn(ratings,k) || !Number.isFinite(ratings[k]) || ratings[k]<0 || ratings[k]>100)) throw new TypeError('Invalid army ratings');
  return true;
}
export function deploy(total, heroIds, reinforcementId, commanderId) {
  count(total);
  const ids=[...heroIds,reinforcementId,commanderId];
  if (heroIds.length !== 5 || new Set(ids).size !== 7 || ids.some(id=>typeof id !== 'string' || !id.trim())) throw new TypeError('Seven distinct characters required');
  return {initial:total, casualties:0, phase:'frontline', companies:ids.map((id,i)=>({
    id, role:i<5?'hero':i===5?'reinforcement':'commander', alive:true, active:i<5,
    units:i<5?Math.floor(total/5)+(i<total%5?1:0):0
  })), independent:0, transfers:[]};
}
export function verify(state) {
  count(state.initial); count(state.casualties); count(state.independent);
  if (state.companies.length!==7 || new Set(state.companies.map(c=>c.id)).size!==7) throw new Error('Invalid companies');
  let sum=state.casualties+state.independent;
  for(const c of state.companies) {
    count(c.units);
    if(typeof c.alive!=='boolean'||typeof c.active!=='boolean'||(!c.alive&&(c.units!==0||c.active)))throw new Error('Invalid company');
    sum+=c.units;
  }
  if(sum!==state.initial) throw new Error('Unit conservation violated');
  return true;
}
export function resolveCompanyEvent(state,id,losses,heroDefeated=false) {
  verify(state); count(losses);
  if(typeof heroDefeated!=='boolean') throw new TypeError('Invalid defeat flag');
  const next={...state,companies:state.companies.map(c=>({...c})),transfers:[...state.transfers]};
  const c=next.companies.find(c=>c.id===id);
  if(!c?.alive || !c.active) throw new Error('Target not active');
  const actual=Math.min(c.units,losses);
  c.units-=actual; next.casualties+=actual;
  if(heroDefeated) {
    c.alive=false; c.active=false;
    const recipient=c.role==='hero'?next.companies[5]:c.role==='reinforcement'?next.companies[6]:null;
    if(recipient) recipient.units+=c.units; else next.independent+=c.units;
    next.transfers.push({from:id,to:recipient?.id||null,units:c.units});
    c.units=0;
    if(c.role==='hero'&&!next.companies.slice(0,5).some(x=>x.alive)){
      next.phase='reinforcement'; next.companies[5].active=true;
    } else if(c.role==='reinforcement'){
      next.phase='commander'; next.companies[6].active=true;
    } else if(c.role==='commander') next.phase=next.independent?'independent':'eliminated';
  }
  verify(next); return next;
}
export function loseIndependent(state,losses) {
  verify(state); count(losses);
  if(state.phase!=='independent')throw new Error('Independent army is not active');
  const actual=Math.min(state.independent,losses);
  const next={...state,independent:state.independent-actual,casualties:state.casualties+actual};
  if(!next.independent)next.phase='eliminated';
  verify(next);return next;
}
