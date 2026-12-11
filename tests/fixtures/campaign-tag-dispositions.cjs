'use strict';
/* Synthetic fixtures for the disposition gate. These are NOT roster data. */
const TAGS = ['flight', 'magic', 'psychic', 'aquatic', 'fire', 'ice', 'electric', 'tech', 'stealth', 'teleport', 'healing', 'giants', 'women', 'red', 'kids', 'mortal'];
const sources = { s1: { url: 'https://example.com/fixture/profile', locator: 'Powers and abilities section, second paragraph' } };
const WHY = {
  flight: 'The fixture character is a ground fighter whose profile lists leaps but explicitly states they cannot fly.',
  magic: 'Every attack in the fixture profile is martial or mechanical; the profile attributes no spell or sorcery.',
  psychic: 'The fixture profile credits training and reflexes only and describes no mind-based power.',
  aquatic: 'The fixture profile places the character on land and describes no underwater adaptation.',
  fire: 'The fixture moves are bladed strikes and the profile names no flame or heat ability.',
  ice: 'The fixture profile names no cold-based move and the costume is not ice themed.',
  electric: 'The fixture profile lists no lightning move and no shock-based equipment.',
  tech: 'The fixture character fights unarmed and the profile lists no gadget, armor or vehicle.',
  stealth: 'The fixture profile shows open duels and records no concealment feat by this character.',
  teleport: 'The fixture moves are all ground-bound strikes and the profile records no instant relocation.',
  healing: 'The fixture profile records injuries that persist and no self or ally restoration feat.',
  giants: 'The fixture character is listed at six feet, well under the eight foot giants threshold.',
  women: 'The fixture profile uses male pronouns and a male voice credit for this character.',
  red: 'The fixture character wears a grey tunic and black trousers in the cited profile render.',
  kids: 'The fixture profile states an adult age of thirty-four for this character.',
  mortal: 'The fixture profile describes an ordinary aging human body with no supernatural physiology.'
};
const tags = () => Object.fromEntries(TAGS.map(t => [t, { decision: 'no', why: WHY[t], src: ['s1'] }]));
const base = id => ({ identity: id, continuity: 'Fixture Saga main continuity, the original game incarnation', sources: JSON.parse(JSON.stringify(sources)), tags: tags() });
const form = id => ({ ...base(id), formDelta: {
  changes: 'Fixture form raises strength and lowers defense compared with the base incarnation.',
  carriesOver: 'Identity, species, gender and age carry over because the form is the same person in the same story.' } });
/* The failures we saw: 16 placeholders, and a form with a single reviewed tag. */
const placeholderBase = id => ({ identity: id, continuity: 'Fixture Saga', sources: {}, tags: Object.fromEntries(TAGS.map(t => [t,
  { decision: 'no', why: 'No individually evidenced qualifying ' + t + ' feat is currently indexed. This is not proof that the ability is impossible.', src: [] }])) });
const oneTagForm = id => ({ ...form(id), tags: { ice: { decision: 'no', why: WHY.ice, src: ['s1'] } } });
module.exports = { TAGS, WHY, base, form, placeholderBase, oneTagForm };
