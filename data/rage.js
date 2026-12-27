/* Rage: a fighter who gets stronger as he is hurt (docs/option-c/FIGHT_RULES.md, "Rage").
 *
 * "The madder Hulk gets, the stronger Hulk gets." As his health falls past each mark in STAGES he hits harder
 * and shrugs off more of each blow. Rage never cools during a fight, even if he is healed. The last stage is
 * the cap, and a knockout by a finisher ignores rage, so he can always be beaten.
 *
 * TUNING: change the numbers in STAGES. WHO lists the roster identities; their forms are included.
 */
(function (root) {
  'use strict';
  const STAGES = [
    { below: 0.75, hit: 0.05, resist: 0, label: 'angry' },
    { below: 0.50, hit: 0.15, resist: 0.05, label: 'furious' },
    { below: 0.25, hit: 0.30, resist: 0.15, label: 'in a blind rage' },
  ];
  const WHO = ['mcu:Hulk'];

  const has = c => !!c && WHO.includes(c.pool + ':' + (c.variantBase || c.n));
  // 0 = calm; otherwise the number of marks his health has fallen past.
  const stageAt = (hp, maxHp) => STAGES.filter(s => hp < maxHp * s.below).length;
  const stage = n => STAGES[n - 1] || null;
  // The engine's hook: scales one settled blow by the attacker's and the target's rage.
  const strike = (damage, attacker, target) => damage <= 0 ? damage :
    Math.max(1, Math.round(damage * (1 + (stage(attacker)?.hit || 0)) * (1 - (stage(target)?.resist || 0))));

  const api = { STAGES, WHO, has, stageAt, stage, strike };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DA_RAGE = api;
})(typeof window !== 'undefined' ? window : globalThis);
