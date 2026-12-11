'use strict';
/* Campaign tag dispositions: Mortal Kombat batch (PR #754), Shao Kahn and General Shao.
 * Pilot record for tools/campaign-tag-completeness.cjs. */
const WIKI = 'https://mortalkombat.fandom.com/wiki/Shao_Kahn';
const OWNER = 'https://github.com/garrettem-op/Draft_Anything/pull/756';
const BASE = 'games:Shao Kahn', FORM = 'games:Shao Kahn|General Shao';
const d = (decision, why, src, more = {}) => ({ decision, why, src, ...more });
const open = (why, disputed, needed, src = []) => ({ decision: 'unresolved', why, disputed, needed, src });

module.exports = { records: {
  [BASE]: {
    identity: BASE,
    continuity: 'Emperor of Outworld across the Mortal Kombat games (1993-2023, original timeline) and the MK comics; the MK1 General Shao incarnation is its own form record.',
    sources: {
      w: { url: WIKI, locator: 'Powers and Abilities; Signature Moves; Trivia (General); Appearance; About Shao Kahn' },
      o: { url: OWNER, locator: 'Owner ruling merged 2026-12-09: base Shao Kahn and active-form General Shao qualify for Seeing Red' }
    },
    tags: {
      flight: open('The Powers and Abilities section says green energy propels him over great distances, but his listed moves are leaps and a hammer lunge, not sustained flight.',
        'Whether green-energy propulsion over great distances is powered flight for Skyborne.', 'A game or comic scene showing him airborne under his own power, or an owner ruling that long energy-driven leaps are not flight.', ['w']),
      magic: d('yes', 'Powers and Abilities credits soul absorption and soul theft through portals, and he revived Goro and Mileena (Trilogy); Dark Priest enchants his hammer, and he taught Skarlet Blood Magik.', ['w']),
      psychic: d('yes', 'He enslaved the thousands of souls that make up Ermac, and in the Battlewave comic he hypnotized and brainwashed Sonya; Powers and Abilities also lists lifting and throwing foes at range.', ['w']),
      aquatic: d('no', 'Powers and Abilities, Signature Moves and Trivia list soul, portal, energy-beam and hammer powers; the only swimming reference is a Mortal Kombat 11 Aftermath taunt that the page does not treat as an ability.', ['w']),
      fire: open('Mortal Kombat 11 Ridicule and Humiliate wreathe foes in green flame, but the page describes it as a green-energy buff or debuff, not fire control.',
        'Whether the green flame in Ridicule and Humiliate counts as fire control or a fire weapon.', 'Move descriptions or footage showing whether the flame burns opponents, or an owner ruling on energy-flame effects.', ['w']),
      ice: d('no', 'Every attack on the page is hammer, energy, soul or portal based; the single ice link is that Sub-Zero freed him from prison in Mortal Kombat 1, which is not an ice power of his.', ['w']),
      electric: d('no', 'The page describes his energy as green beams from his eyes and hands plus force fields, and never as lightning or electricity.', ['w']),
      tech: d('no', 'His kit is spiked armor, gauntlets, a helmet, the Wrath Hammer and magic shields; none of it is powered or mechanical, and his ties to the Cyber Lin Kuei are an alliance, not his own technology.', ['w']),
      stealth: d('no', 'He is shown entering and leaving fights openly through green portals and attacking with armored brute force; the page lists no concealment or infiltration feat for him, and a role or title alone does not qualify.', ['w']),
      teleport: d('yes', 'He uses portals to reach realms\' souls and enters and exits Mortal Kombat 11 fights through green portals, which fits the portals tag.', ['w']),
      healing: d('yes', 'He healed and revived Goro and revived Mileena in Mortal Kombat Trilogy, and Ridicule healed him in Deception and Armageddon.', ['w']),
      giants: open('The page estimates him at about 7 ft 6 in in the 2D games and calls him the tallest fighter on the Mortal Kombat 11 roster, just under the roughly eight foot giants line.',
        'Whether an estimated 7 ft 6 in to 7.5 ft counts as "about 8 ft" for Giant Problems.', 'An official height for him, or an owner ruling on the tolerance below eight feet.', ['w']),
      women: d('no', 'He is male: he is Kitana\'s and Mileena\'s father and Sindel\'s husband, and the page uses male pronouns throughout.', ['w']),
      red: d('yes', 'Owner ruling merged in #756 holds that base Shao Kahn qualifies for Seeing Red. The wiki page does not state armor or cape colors, so the ruling itself is the evidence for the red design.', ['o']),
      kids: d('no', 'He is an adult ruler shown as over 10,000 years old; the only childhood material is the Mortal Kombat 1 backstory, which belongs to the General Shao form.', ['w']),
      mortal: d('no', 'Powers and Abilities calls him an immensely powerful being with superhuman strength and longevity, and Deception suggests he may be a god.', ['w'])
    }
  },
  [FORM]: {
    identity: FORM,
    continuity: 'Mortal Kombat 1 (2023) new timeline: General Shao, Outworld\'s top general under Empress Sindel, with the Light, Khaos and Dark variants. Original-timeline Shao Kahn feats stay on the base record.',
    sources: {
      w: { url: WIKI, locator: 'Mortal Kombat 1 bio; Signature Moves (MK1: Axe Quake, Dark Energy, Smoldering Wrath); About Shao Kahn' },
      tl: { url: 'https://mortalkombat.fandom.com/wiki/Shao_Kahn/Current_Timeline', locator: 'Mortal Kombat 1 biography: born a weak child, improved by his father, becomes top general' },
      k: { url: 'https://www.kamidogu.com/mortal-kombat-1/general-shao', locator: 'Basic Attacks, Special Moves (Axe Quake, Axe Recall, Power Strike) and Fatal Blow "War God" move list' },
      s: { url: 'https://srk.shib.live/w/Mortal_Kombat_1/General_Shao/Strategy', locator: 'Kameos at a Glance: Away We Go and the Motaro teleport come from the Kameo partner' },
      o: { url: OWNER, locator: 'Owner ruling merged 2026-12-09: active-form General Shao qualifies for Seeing Red' }
    },
    formDelta: {
      changes: 'The younger new-timeline general replaces the Wrath Hammer with a battle axe, gains large black horns and the War God Fatal Blow, and no longer shows the original emperor\'s portal, resurrection and self-heal feats.',
      carriesOver: 'Male sex, adult age, Outworld allegiance, supernatural dark-magic power and the red design (owner ruling) carry over because it is the same character rebuilt in a new timeline.'
    },
    tags: {
      flight: d('no', 'The full Mortal Kombat 1 move list (Basic Attacks, Special Moves, Axe Quake, Axe Recall, Power Strike) contains only ground axe strikes and stance changes; the original emperor\'s energy-propulsion line belongs to the base record.', ['k', 'w']),
      magic: d('yes', 'The Mortal Kombat 1 bio says he uses dark magic to boost his axe, and Dark Energy and Smoldering Wrath enchant it.', ['w']),
      psychic: d('yes', 'The Mortal Kombat 1 bio says he telekinetically controls his axe, matching the Axe Quake and Axe Recall specials.', ['w', 'k']),
      aquatic: d('no', 'The Mortal Kombat 1 move list and biography are about axe combat and military command; neither gives him any swimming, breathing or water power.', ['k', 'tl']),
      fire: open('Smoldering Wrath is listed as an axe enchantment in Mortal Kombat 1, but the page gives no description of what the enchantment does.',
        'Whether Smoldering Wrath is a flame weapon or a generic dark-energy buff.', 'The in-game move description or footage of Smoldering Wrath, or an owner ruling on named enchantments.', ['w']),
      ice: d('no', 'Nothing in the Mortal Kombat 1 move list or biography involves cold; every special is an axe move, a stance change or a dark-energy enchantment.', ['k', 'w']),
      electric: d('no', 'The Mortal Kombat 1 specials are axe strikes and the Axe Quake shockwave, which the page describes as the axe levitating, not as lightning.', ['k', 'w']),
      tech: d('no', 'He fights with a battle axe and plain armor, and the Mortal Kombat 1 biography gives him no gadget, machine or powered suit.', ['k', 'tl']),
      stealth: d('no', 'He is a front-line general who confronts Liu Kang and Raiden openly in Mortal Kombat 1, and his move list has no hiding or invisibility option.', ['k', 'tl']),
      teleport: d('no', 'The only teleport in his Mortal Kombat 1 play is Away We Go, which comes from a Kameo partner, and Campaign rules do not count an ally\'s ability as his own; his own move list has no portal or blink.', ['s', 'k']),
      healing: d('no', 'His Mortal Kombat 1 move list has no heal or revive, and the self-heal in Ridicule and the Goro and Mileena revivals are original-timeline feats of the emperor.', ['k', 'w']),
      giants: open('The Mortal Kombat 1 pages read do not state a height for General Shao, and the base record\'s 7 ft 6 in estimate is for the original-timeline emperor.',
        'How tall General Shao is in Mortal Kombat 1 compared with the roughly eight foot giants line.', 'An official height or model comparison for Mortal Kombat 1 General Shao.', ['w']),
      women: d('no', 'General Shao is male in Mortal Kombat 1, voiced by Ike Amadi, and is the same man as the original emperor.', ['w']),
      red: d('yes', 'Owner ruling merged in #756 holds that active-form General Shao qualifies for Seeing Red. The wiki page does not state his armor colors, so the ruling itself is the evidence for the red design.', ['o']),
      kids: d('no', 'Although born a sickly child, the playable General Shao is a grown soldier who rose to be Outworld\'s top general under Empress Sindel.', ['tl']),
      mortal: d('no', 'His father made him a physically improved perfect soldier, he boosts his axe with dark magic, and his Fatal Blow is titled War God.', ['tl', 'w', 'k'])
    }
  }
}};
