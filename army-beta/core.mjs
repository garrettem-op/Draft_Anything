// Experimental pure state primitives; not wired into production.
export const ATTRIBUTES = Object.freeze(['meleeOffense','rangedOffense','meleeDefense','rangedDefense','antiAir','antiArmor','mobility','moraleResilience']);
function count(n) { if (!Number.isSafeInteger(n) || n < 0) throw new RangeError('Invalid unit count'); return n; }
export function validateRatings(ratings) {
  if (!ratings || Object.keys(ratings).length !== ATTRIBUTES.length || ATTRIBUTES.some(k => !Object.hasOwn(ratings,k) || !Number.isFinite(ratings[k]) || ratings[k]<0 || ratings[k]>100)) throw new TypeError('Invalid army ratings');
  return true;
}
export function deploy(total, heroIds) {
  count(total);
  if (!Array.isArray(heroIds) || heroIds.length !== 5 || new Set(heroIds).size !== 5 || heroIds.some(id=>typeof id !== 'string' || !id.trim())) throw new TypeError('Five distinct heroes required');
  return {initial:total, casualties:0, reserve:0, companies:heroIds.map((id,i)=>({id,alive:true,units:Math.floor(total/5)+(i<total%5?1:0)}))};
}
export function verify(state) {
  count(state.initial); count(state.casualties); count(state.reserve);
  if (state.companies.length!==5 || new Set(state.companies.map(c=>c.id)).size!==5) throw new Error('Invalid companies');
  let sum=state.casualties+state.reserve;
  for(const c of state.companies) { count(c.units); if(typeof c.alive!=='boolean'||(!c.alive&&c.units!==0)) throw new Error('Invalid company'); sum+=c.units; }
  if(sum!==state.initial) throw new Error('Unit conservation violated');
  return true;
}
// Atomic casualty + hero defeat event. Damage conversion belongs to the evaluator.
export function resolveCompanyEvent(state,id,losses,heroDefeated=false) {
  verify(state); count(losses);
  if(typeof heroDefeated!=='boolean') throw new TypeError('Invalid defeat flag');
  const next={...state,companies:state.companies.map(c=>({...c}))};
  const i=next.companies.findIndex(c=>c.id===id);
  if(i<0||!next.companies[i].alive) throw new Error('Target not active');
  const c=next.companies[i], actual=Math.min(c.units,losses);
  c.units-=actual; next.casualties+=actual;
  if(heroDefeated) {
    c.alive=false;
    // Existing battle order, wrapping only if an earlier hero is still alive.
    const recipient=[...next.companies.slice(i+1),...next.companies.slice(0,i)].find(x=>x.alive);
    if(recipient) recipient.units+=c.units; else next.reserve+=c.units;
    c.units=0;
  }
  verify(next); return next;
}
