import {fields,forceIds,startBattle,cpuPick,validateForce} from './battle.mjs?v=20261203-last-stand';

export async function createArmyView(api) {
  const forces=await Promise.all(forceIds.map(async id=>{
    const response=await fetch(new URL('./profiles/'+id+'.json',import.meta.url));
    if(!response.ok) throw new Error('Army data unavailable');
    return validateForce(await response.json());
  }));
  const {slots,esc}=api;
  let rng, hand, deck, teams, field, picked, result, report, turn;
  let cpuFirst=Boolean(crypto.getRandomValues(new Uint8Array(1))[0]&1);
  function draw(){ hand=deck.splice(0,4); }
  function restart(){
    cpuFirst=!cpuFirst;
    rng=api.rngFrom(crypto.getRandomValues(new Uint32Array(1))[0]);
    deck=[...new Map(api.candidates().map(c=>[c.id,c])).values()];
    for(let i=deck.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
    turn=0; teams=[{},{}];field=null;picked=[null,null];result=null;draw();
  }
  function commanderValue(side){return force=>teams[side].cmd.id===force.commanderId?1.08:1;}
  function cpu(){return cpuPick(forces.filter(f=>!picked.includes(f)),field,commanderValue(1),commanderValue(0));}
  function pick(id){
    if(result)return;
    if(!field){
      const card=hand.find(c=>c.id===id);
      if(!card)return;
      const slot=slots[turn];
      teams[0][slot.id]=card;
      teams[1][slot.id]=hand.filter(c=>c!==card).sort((a,b)=>api.fit(b,slot)-api.fit(a,slot))[0];
      if(++turn<slots.length){draw();return;}
      field=fields[Math.floor(rng()*fields.length)];
      if(cpuFirst)picked[1]=cpu();
      return;
    }
    const force=forces.find(f=>f.id===id && !picked.includes(f));
    if(!force)return;
    picked[0]=force;
    if(!picked[1])picked[1]=cpu();
    const scores=teams.map(api.team);
    const army=startBattle(picked,scores,field,rng);
    result=api.combat(scores,rng,army);report=army.report();
  }
  const button=(id,label)=>'<button class="btn" data-act="army-pick" data-id="'+esc(id)+'">'+esc(label)+'</button>';
  function render(){
    const prompt=!field?'Draft your '+slots[turn].nm:!result?'Choose your force':result.winner===null?'Unresolved battle':result.winner===0?'Victory':'Defeat';
    let body;
    if(!field)body='<p>Pick '+(turn+1)+' of '+slots.length+' · CPU drafts from the same hand.</p>'+hand.map(c=>button(c.id,c.n)).join(' ');
    else if(!result)body='<p>'+esc(field.name)+' · '+(cpuFirst?'CPU picked '+esc(picked[1].name)+' first.':'You have first pick.')+'</p>'+forces.filter(f=>!picked.includes(f)).map(f=>button(f.id,f.name+' · '+f.deployment.units)).join(' ');
    else body='<p>'+esc(field.name)+' · '+result.rounds+' rounds</p>'+report.states.map((state,i)=>{
      const cmd=report.command[i];
      return '<section><h3>'+(i?'CPU':'Your team')+' · '+esc(picked[i].name)+'</h3><p>Commander '+esc(cmd.name)+' · command fit '+Math.round(cmd.fit)+(cmd.style?' · '+esc(cmd.style):'')+(cmd.affinity?' · canonical affinity':'')+'</p><p>'+state.casualties+' casualties / '+state.initial+' deployed · '+state.independent+' fighting independently</p><ul>'+state.companies.map(c=>'<li>'+esc(Object.values(teams[i]).find(hero=>hero.id===c.id).n)+(c.role==='hero'?'':' ('+c.role+')')+' · '+(c.active?'standing':c.alive?'held in reserve':'defeated')+' · '+c.units+' troops</li>').join('')+'</ul>'+ (state.transfers.some(t=>t.units)?'<h4>Fallbacks</h4><ul>'+state.transfers.filter(t=>t.units).map(t=>'<li>'+t.units+' troops fell back from '+esc(Object.values(teams[i]).find(hero=>hero.id===t.from).n)+' to '+(t.to?esc(Object.values(teams[i]).find(hero=>hero.id===t.to).n):'independent resistance')+'</li>').join('')+'</ul>':'')+'</section>';
    }).join('')+'<button class="btn" data-act="army-restart">Draft again</button>';
    return '<section class="card"><h2>Army Battle β · '+esc(prompt)+'</h2>'+body+'</section>';
  }
  restart();return {pick,render,restart};
}
