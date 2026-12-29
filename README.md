# Draft Anything

Draft anyone into any sport: all-time NBA legends, Marvel, cartoons, Muppets, video game characters, Pokémon and Star Wars.

- **Championship**: fan-cast a dream lineup, share it as an image, then chase a perfect season against teams from every universe.
- **Dealt Hand**: draft from random three-card hands while rival teams draft alongside you.
- **Head-to-Head**: create a draft, send a friend the invite link, and draft live.
- **Daily Grid**: solve a new 3×3 character trivia puzzle every day at midnight Eastern. Every intersection combines a talent pool and an attribute threshold. Nine guesses maximum, one per cell, no repeated characters. Browse and play historical grids and share your results.

- **Gauntlet**: vote on head-to-head character matchups and build a ranking ladder.
- **Tap One**: choose one character from each set of four cards across eight rounds.

Live at https://garrettem-op.github.io/Draft_Anything/

## Version 2

Version 2 is the game on `main`. It is Version 1 plus researched character profiles in Battle Royale (powers, proficiency, durability, armour, counters), ten fight rules that read them (including prophecy, documented duels and bench support), attribute reviews of the template-built pools, the bench rework and shared chemistry groups. `?researchPowers=0` plays Battle Royale by Version 1's rules on that device.

- [Release gate: what was checked before release](docs/V2_RELEASE_GATE.md)
- [Combat profiles](docs/option-c/COMBAT_PROFILES.md) and [fight rules](docs/option-c/FIGHT_RULES.md)
- Development happens on `main`. `develop/v2-option-c` now only collects research and Gauntlet vote data from the scheduled workflows.
- The last Version 1 build is kept at `releases/v1.1.0` (`main` at `b38c02a`); the original freeze is `releases/v1.0.0`.

## Version 1 baseline (November 12, 2026)

The pre–Option C playable build was the **Version 1 baseline**. See [release scope, merged-work reconciliation, live publication status and known deferred issues](docs/V1_BASELINE_2026-11-12.md). The approved Option C evaluator remains a Version 2 project, not a shipped game feature.

## Home-screen app icon

Version 1 of the Draft Anything esports crest is the site's favicon and home-screen icon:
- **iPhone/iPad (Safari):** Open the live site, tap Share → Add to Home Screen → Add.
- **Android (Chrome):** Open the live site, use the browser menu → Add to Home screen / Install app.

The Apple Touch Icon and browser icons are stored under `icons/`; the project-scoped `manifest.webmanifest` supplies Android/PWA metadata. If the app was saved to a home screen before this change, remove the old shortcut and add it again to refresh the cached icon. No service worker/offline mode is implied by the manifest.

In single-pool **Dealt Hand** drafts, opposing teams receive distinct, location-inspired names from that talent pool (for example, **Gondor Shield**, **Rohan Riders**, and **Shire Folk** for Middle-earth). **Head-to-Head** offers different pool-specific default names for host and guest. Player-entered names are always preserved. **Mashup**, user-created pools, Campaign's mixed roster, and Perfect Season's cross-universe league retain the existing city-and-mascot naming system.

The page is a single `index.html`. Head-to-Head drafts are stored in Supabase (`docs` table with row-level security; edits go through the `doc_update` and `doc_acquire` functions). NBA prime stats come from Basketball-Reference.

Daily Grid puzzles are generated deterministically from the date so everyone on the same game version sees the same grid. Attempts, scores, and past-grid history are stored locally in the browser (they do not sync across devices). It uses the built-in character ratings, not paid AI research.

## Option C: character intelligence and sports rules

**Governing rule:** Character abilities are canonically grounded. Sporting applications are rules-constrained. Ratings are derived from the resulting competitive advantages, not used as substitutes for them.

Every character may use documented supernatural abilities **within the rules of the selected sport**. The game retains numeric athletic attributes and position ratings, while reviewed abilities, legal applications, opponents and match conditions inform actual performance. See [Option C — character-intelligence governing rule](docs/OPTION_C_CHARACTER_INTELLIGENCE.md) for design and implementation requirements. This is a guiding specification; the current game engine is not yet a complete Option C implementation.

## Built-in talent pools

The game includes NBA, MCU, Cartoons (including the Disney additions), Muppets, Video Games, Original 151 Pokémon, Star Wars, DC Comics, Middle-earth (The Hobbit / The Lord of the Rings / The Silmarillion), Harry Potter / Wizarding World, Action Movies, and a cross-universe Mashup.

DC (104 characters), Middle-earth (115), and Wizarding World (106) were added as provisional playable seed rosters. Their 12-attribute scores are initial archetype estimates, pending a canon-focused balancing audit. They work in regular drafts, Championship, Campaign, player cards, and the Character Guide.

For developer ownership, evidence requirements, and Claude's separately editable prose files, see [New Pool Collaboration](docs/NEW_POOL_COLLABORATION.md).
