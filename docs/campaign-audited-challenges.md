# Audited Campaign challenges (2026-12)

Ten Campaign challenges added at the owner's request on 2026-12-12 (he named **Swordsman** and **Dragons**; the other eight were proposed by Claude). Unlike the original sixteen tags, these never read descriptions, legacy name lists, the ability index or player appeals. **Only a roster-wide audit record can qualify a pick.** An eleventh, The Shorties, followed on 2026-12-28.

## How the gate works

- Records live in `data/campaign-audits/<tag>.js`, one file per challenge, keyed by exact roster identity (`pool:Name`, or `pool:Name|Form` for a catalog form).
  - `['yes', feat, url]`: the feat names its depiction (film, episode, game, comic issue) and the https source supports it.
  - `['no', reason]`: the reason is about the character ("a pacifist monk who never carries weapons"), never about missing research ("not documented", "unknown"). An optional https source may follow.
- `campaignAuditLive(tag)` in `data/campaign.js` keeps a challenge **out of the rotation** until every Mashup identity and every catalog form has a record. A character added later without a record takes the challenge back out of the rotation until it is audited, so nothing unvetted is ever shown.
- `node tools/campaign-audited-challenges.cjs` prints yes/no/missing counts per tag and fails on malformed records. `--missing <tag>` lists identities still to audit.
- Research scope follows CLAUDE.md: the roster's own source, everything that continues it, and any comic depiction. A form is judged on its own depiction.

## Standards

| Challenge | Tag | Yes when the character… | Does not count |
| --- | --- | --- | --- |
| The Swordsmen | `sword` | fights with a sword in at least one cited scene: any long blade made as a sword (katana, sabre, broadsword, rapier, cutlass), lightsabers and energy swords included | knives and daggers, axes, spears, claws, a sword only held or carried, never swung in a fight |
| Here Be Dragons | `dragon` | is a dragon in its own canon (including dragon-type or Pokédex-described dragons), can turn into one, or is Dragonborn (owner ruling 2026-12-12) | riding, taming, slaying or raising a dragon; dragon-themed names or titles (Dragon Warrior, Black Dragon clan) |
| Bullseye | `archer` | has a bow or crossbow as a signature weapon, shown in a cited scene (owner ruling 2027-01-02) | occasional or one-off bow use, thrown weapons, slingshots, arrows used without a bow |
| Quick Draw | `gunslinger` | fires a handheld firearm or blaster in combat | vehicle, ship or mounted weapons; arm cannons built into the body (those are tech) |
| Dojo Masters | `martial-arts` | is trained in a named martial art or formal hand-to-hand combat and uses it in a fight | untrained brawling, pure super-strength punching |
| Shifting Shapes | `shapeshifter` | can change into other people, creatures or objects | growing or shrinking alone (Giant Problems covers that), one fixed alter-form (Banner to Hulk), costumes and make-up |
| Royal Court | `royalty` | holds a royal title by birth, marriage or reign: king, queen, prince, princess, emperor, pharaoh, sultan and the like | elected office, military rank, nicknames ("King of Pop"), titles in name only |
| Graveyard Shift | `undead` | is undead, a ghost or a spirit of the dead: vampires, zombies, wraiths, liches, skeletons | coming back to life as a living person, near-death, ghost-themed names |
| Earthshakers | `earth` | controls earth, stone or sand, or has a body of rock; Ground- and Rock-type Pokémon count | throwing rocks, digging, super-strength ground pounds |
| Animal Instincts | `animal` | is an animal or creature (real or fantastical, talking or not; Pokémon count), an animal hybrid, or can turn into an animal | animal-themed costumes or codenames (Batman, Black Panther) |
| The Shorties | `shorties` | stands 5'3" (160 cm) or shorter, to the nearest inch, at its normal size. A published height decides; without one, its size on screen beside ordinary adults does. Pokémon go by Pokédex height | shrinking powers (Ant-Man, the Atom); four-legged animals and vehicles longer than that (lions, race cars); being short but over the line (Vegeta at 5'5", Damian Wayne at 5'4") |

The Shorties was added on 2026-12-28 at the owner's request, and he set the limit at 5'3" on 2026-12-31. For a character from a film or series, the performer's published height stands in where the character has none. A form is judged at its own size, so Pettigrew's rat form counts and Mega Mario does not. The roster's own source comes before an adaptation, so Tolkien's Dwarves count although the film Thorin is 5'2". A character who grows up on the page is judged at the height of most of their story, so Harry Potter and his classmates, who are children only at the start, do not count. When the grown version is a form of its own, the base is the child (Simba). Jon Kent counts at the age of his Superboy stories.

Judgement calls the owner may overturn: lightsabers count as swords; Pokémon count as animals; Ground- and Rock-type Pokémon count for Earthshakers.

## Rollout

One challenge tag per PR, matching the owner's rule for the original sixteen. Each audit PR adds a record for all 1,627 live identities (1,256 bases and 265 forms from the core roster, plus the 100 Action Movies and 6 Power Rangers bases the Mashup also draws from, as of main ad02230). Ranger mantle forms follow their base's record, so the challenge goes live when it merges.
