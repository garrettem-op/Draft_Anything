# Draft Anything: instructions for Claude Code

Version 2 is live on `main` (since 2026-12-04), and `main` is the game: merging to it publishes to GitHub Pages.

## Branches

- Start every branch from the newest `origin/main` (fetch first; several sessions merge each day) and open the PR against `main`.
- `develop/v2-option-c` belongs to the research automation. `.github/workflows/v2-research-tick.yml` merges Gemini research JSON there and `gauntlet-publish.yml` writes vote counts there. Target it only for work on those two pipelines.
- `releases/v1.0.0` and `releases/v1.1.0` are frozen recovery copies.

## Before you change something, read its guide

- Adding or completing a character or form: `docs/ADDING_A_CHARACTER.md`. A character ships only when it and every form are complete, Campaign tags included.
- Campaign challenges and who qualifies: `docs/campaign-audited-challenges.md`.
- Fight results, ratings or research powers: `docs/option-c/FIGHT_RULES.md` and `docs/option-c/COMBAT_PROFILES.md`.
- Items: `docs/V3_ITEMS.md`. Armies: `army-beta/SCORING.md`.
- V3 battle engine pilot (simulated clock, moves that can be lost; the game does not load it): `v3-engine/README.md`.
- Battle animations, figures, sounds, finishers, open battle: `battle-viewer/README.md`.
- Changes saved from the owner's editing hub: `docs/EDITING_HUB.md`.
- Gauntlet: `docs/GAUNTLET.md`. Research pipeline: `docs/V2_RESEARCH_AUTOMATION.md`.
- Goals and roles: `docs/PROJECT_VISION.md`. It predates the V2 release, so where it speaks of V1 as the live game or V2 as unreleased, this file wins.

The other dated documents in `docs/` record how a past change was made. Check the code before relying on one.

## Rules the code does not show

- Fix the general cause of a wrong result. Hardcoded winners and tuning toward a particular team are out.
- Every power, feat and source must be real and cited. Record a gap as unknown.
- A power tag says a character has a power. It does not show skill in combat.
- `teamScore` and `gameRatings` already include the chemistry, coach, sidekick, bench and signature effects. Apply each effect once.
- The battle viewer only stages what the engine decided. Seeded replays depend on it leaving the engine's random numbers alone.
- Generated files are rebuilt with their tool in `tools/`, never edited by hand. `docs/ADDING_A_CHARACTER.md` lists the commands.

## Research scope

Owner ruling 2026-11-20: every fictional character is researched across the roster's own source, everything that continues it (sequels, prequels, later seasons, series or games in the same continuity; not remakes or reboots) and **any comic depiction** of the character. All three count equally, and every feat, result and condition names its depiction. A form held as its own roster identity keeps its feats in its own record. NBA players are exempt. Details: `docs/V2_RESEARCH_AUTOMATION.md`.

## Tests

CI runs these on every PR (`.github/workflows/after-action-tests.yml`):

- `node --test tests/*.test.cjs army-beta/core.test.mjs`
- `node tests/volleyball-score-audit.test.js`
- `node tests/browser-smoke.cjs`, `node tests/draft-settings-browser.cjs` and `node tests/army-beta-browser.cjs` (all need Playwright)

There is no `package.json`; install Playwright the way the workflow does. While fixing a failure, rerun only the failing file.

## Merging and what stays with the owner

Claude merges its own PRs into `main` once CI is green and the PR says what was and was not tested, without asking each time (owner, 2026-12-08). The same standing approval covers releases, tags and the Gauntlet Supabase edge functions.

Get the owner's explicit go-ahead in the conversation for: the frozen V1 releases, credentials and secrets, repository security settings, new paid API spend, and force-pushes.

## Keeping this file true

When a change makes a line here wrong, correct the line in the same PR.
