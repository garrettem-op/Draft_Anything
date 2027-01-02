# Editing hub

The owner edits the game in one place, the **Draft Anything editing hub** (a private claude.ai page:
https://claude.ai/artifact/39MXPjUrkxr9jni5tqTyVo, artifact slug `115ce037-4b5e-4cf7-bea8-c4f2845c80d6`).
It shows every character (with its Variant Surge form chances), synergy tag, Campaign challenge tag, army,
item and battle terrain (with its background music) from `main`, with text fields,
attribute sliders, ability cards, yes/no tag switches and tag member lists. Pressing **Save** stores one
**change set** in the page's database. An apply session turns each saved change set into one pull request.

**Owner decision (GMAN, 2026-12-19):** a hub pull request **merges itself once every test passes**. If a test
fails, the pull request stays open and the hub shows the change set as `failed` with the reason.

Everything the owner sets in the hub is an **owner ruling**. Where a game gate needs a source and he gave no
link, the record cites `docs/OWNER_RULINGS.md`, which the apply script writes, one section per change set.

## Files

| File | What it does |
| --- | --- |
| `tools/editing-hub/extract.js` | Runs inside the game page and returns the hub snapshot (characters, groups, Campaign verdicts, armies, items). |
| `tools/editing-hub/snapshot.cjs` | Serves a checkout, opens it in headless Chromium and writes the snapshot (`--root`, `--out`). |
| `tools/editing-hub/apply.cjs` | Applies a change set's mechanical edits; lists the rest under `manual` with the reason. Never guesses. |
| `tools/editing-hub/verify.cjs` | `--before`: which ops conflict with current main. `--after`: which ops did not land in the game. |
| `tools/editing-hub/repin-golden.cjs` | Re-pins the seeded V1 golden digests when the set's own rating or tag edits move them, with a revision entry. |
| `tools/editing-hub/challenges.cjs` | Ruling challenges: Supabase dispute rows to hub documents (`import`), the owner's decisions back to SQL (`writeback`). |
| `tests/editing-hub-apply.test.cjs` | Unit tests for the apply script. |
| `tests/editing-hub-challenges.test.cjs` | Unit tests for the challenge sync. |

## Change set shape

`changesets/<id>` in the hub database: `{ id, createdAt, status, note, base: {commit, date}, ops: [...], pr, log, problems }`.
`status` is `pending` (saved), `applying`, `merged`, `open` (PR open, tests failed or waiting), `failed` or `conflict`.

Each op is `{ t, k, f, key?, from, to, why? }`:

| t | k | f / key | Applied by |
| --- | --- | --- | --- |
| `char` | `pool:Name` | `t` (blurb), `attr`/key, `from`, `desc`, `group`/group id | script |
| `char` | | `emoji` | script for built-in pools; registered pools take the archetype icon |
| `char` | | `camp`/one of the eleven audited tags (sword … shorties) | script (record in `data/campaign-audits/<tag>.js`, ruling logged) |
| `char` | | `camp`/one of the 16 core tags, `abilities` | by hand (below). A camp op from a ruling challenge also carries `src` (first https source) and `challenge` (dispute ids). |
| `form` | `pool:Name\|Form` | `attr`/key (the form's change from the base) | script |
| `group` | group id | `name`, `strength` (0–100) | script (built-in pool tags; label tags rename every member row) |
| `group` | | `create`, `delete`; any `arch:`/`tag:` membership | by hand |
| `rule` | Campaign rule | `name`, `delete` | by hand |
| `army` | army id | `name`, `unitType`, `units`, `attr`/rating | script (catalog.js and profiles/<id>.json) |
| `army` | | `doctrine`, `support` | by hand (`army-beta/battle.js` ARMY_DOCTRINE, SUPPORT) |
| `doctrine` | doctrine id | `summary`, a number | script |
| `item` | item id | `name`, `effectText`, `best`, `limits`, `weight`, `effect.<path>` | script |
| `item` | | `create`, `delete` | by hand |
| `suggest` | suggestion id | `build` (with the edited item in `data`) | by hand: build the item per `docs/V3_ITEMS.md` |
| `odds` | `pool:Name` | `pick` (`to` = `{form: percent}` for every form; `null` clears) | script (`VARIANT_ODDS_OVERRIDES` in `data/campaign-strategy.js`) |
| `odds` | | `lands`/form name (chance a lone form lands, 0–100; `null` clears) | script (same table) |
| `terrain` | terrain name | `frontage` (2–60), `range` (0–1), `medium` (land/water/air), `space` (close/medium/open), `challenges` (rule ids) | script (`fields` in `army-beta/battle.js`) |
| `terrain` | | `music` (`to` = `{asset, file, bytes, seconds}` or `null`) | script, once the apply session has saved the asset (step 5) |
| `terrain` | | `name`, `create`, `delete` | by hand (the battle viewer draws each terrain by name; tests use the first five) |

## Apply procedure

Do the change sets oldest first, one pull request each.

1. Read pending sets: `db_query` on the hub slug, collection `changesets`, `where status == pending`. None: stop.
2. Mark the set `applying` (`db_write` merge with `ifVersion`).
3. Fresh shallow clone of `main`, branch `hub/<set id>`. Save the set's JSON to a scratch file.
4. `node tools/editing-hub/snapshot.cjs --out /tmp/before.json`, then `verify.cjs <set> /tmp/before.json --before`.
   A conflicting op (main no longer has its `from`) is dropped and listed in `problems`; the rest go ahead.
   If every op conflicts, mark the set `conflict` and stop.
5. Music: for each `terrain`/`music` op with an asset, `read_asset` (hub slug, that id, `byte_offset` parts of
   4 MiB when larger) and copy the saved file to `/tmp/music/<asset id>.webm` (join parts in order, check the
   sha256 `read_asset` gives). The hub page storage takes no mp3, so the page converts the owner's mp3 to an
   Opus WebM before upload; the apply script turns it back into `assets/music/<terrain>.mp3` with ffmpeg (160 kbps)
   and points `data/terrain-music.js` at it. Then
   `node tools/editing-hub/apply.cjs <set> --snap /tmp/before.json --music-dir /tmp/music --report /tmp/report.json`.
6. Do each `manual` op by hand:
   - **Core Campaign tag** (women, red, kids, mortal and the 12 power families): follow `docs/ADDING_A_CHARACTER.md` §4.
     Disposition record in `data/campaign-dispositions/editing-hub.cjs` (create it on first use, same helpers),
     reason = `Owner ruling (GMAN, editing hub): <his reason>`, source = his link or the `OWNER_RULINGS.md` anchor.
     A yes needs a runtime grant: an ability record (`data/character-abilities.js`, `verification: "owner-ruling"`,
     `ruling` text) or a trait entry (`data/new-pool-traits.js`). A no removes the grant. Then run the regeneration
     list in §4 and `tools/campaign-tag-completeness.cjs`.
   - **Abilities**: edit the character's records in `data/character-abilities.js` (`verification: "owner-ruling"`);
     a deleted family removes its record (and any grant it gave). Regenerate as above.
   - **New or deleted tag, renamed Campaign challenge, army doctrine/support, new or removed item, built suggestion**:
     edit the defining file named in the table. A built suggestion gets a catalog entry in `data/items.js`, an
     `ITEM_LOOK`/`ITEM_SHAPE` drawing in index.html, and only the effect primitives `data/items.js` already supports
     unless the PR adds the mechanic with a test.
   - If a manual op cannot be done safely (missing data, a rule it would break), skip it and say why in `problems`.
7. Run the tests: `node --test tests/*.test.cjs`, `node tests/volleyball-score-audit.test.js`, `node tests/browser-smoke.cjs`.
   If only the seeded golden digests fail and the set changed ratings, tags or blurbs, run
   `node tools/editing-hub/repin-golden.cjs --reason "Editing hub <set id>: <what changed>"` and rerun those tests.
   Seeded tests that reshuffle (army rival, terrains) are fixed the way roster adds fix them: raise sample sizes,
   never skip or loosen a check to get green.
8. `node tools/editing-hub/snapshot.cjs --out /tmp/after.json` and `verify.cjs <set> /tmp/after.json --after`.
   Anything still missing is fixed or listed in `problems`.
9. Commit (`Editing hub <set id>: <summary>`), push, open the PR with a table of every op (what, from, to, applied
   by script / by hand / skipped and why) and what was and was not tested. Assign `garrettem-op`.
10. All tests pass: squash-merge. Otherwise leave it open.
11. Write back: `status` (`merged`, `open` or `failed`), `pr` (URL), `log` (one line), `problems` (list).
12. After a merge, refresh the hub: `snapshot.cjs` on the new `main`, publish it as `data/hub.json` on the hub
    artifact (`publish_files`, patch mode, only that file).

## Ruling challenges (owner request, GMAN, 2026-12-19)

When a player challenges a Campaign ruling in the game ("Maui should count for Under the Sea"), the
`character-knowledge` edge function researches it and stores it in `public.character_disputes`
(Supabase project `pbwpyzfgqdcmchfciqeu`). The hub's **Challenges** tab lists every one the owner has not
decided: the character (tap to open its editor), the ruling being challenged, the player's claim and what
the research found, with **Approve** and **Deny**.

- **Approve** saves a change set at once (no Save press): one `char`/`camp` op giving the character that
  tag, `why` = his note or the research feat plus the first source, `src`, `challenge` = dispute ids. Every
  open challenge for the same character and tag is decided together. If the character already has the tag,
  Approve only closes the challenge.
- **Deny** closes it. Either can be undone until the sync below records it.

Hub collection `challenges/<dispute id>`: `{ id, k, pool, name, rule, claim, sourceUrl, feat, rationale,
aiStatus, aiVerdict, aiReason, confidence, sources, createdAt, status: open|approved|denied, found, inGame,
decidedAt, note, changeset, synced, syncedAt }`.

### Sync (every apply run, before the change sets)

1. **New challenges in:** `node tools/editing-hub/challenges.cjs sql` prints the query. Run it with the
   Supabase `execute_sql` tool (wrap it as `select json_agg(t) from (<query>) t`), save the rows to
   `/tmp/disputes.json`, list the hub's `challenges` ids to `/tmp/have.json`, then
   `node tools/editing-hub/challenges.cjs import /tmp/disputes.json --snap <hub.json> --have /tmp/have.json`
   and `db_write` each printed `{path, data}` as a `set` (50 per call). The snapshot is the live
   `data/hub.json` (or a fresh `snapshot.cjs`) and fills `found` / `inGame`.
2. **Decisions out:** `db_query` `challenges` where `status in [approved, denied]`, save them, run
   `node tools/editing-hub/challenges.cjs writeback /tmp/decided.json`, run the printed `sql` with
   `execute_sql` (it is one transaction and safe to re-run), then merge `{synced: true, syncedAt}` into each
   printed id. Approve marks the dispute `approved` and writes the `character_knowledge` fact, so every
   player gets the tag right away; deny marks it `rejected`. Both log a `character_knowledge_reviews` row.
3. The approval's change set then goes through the normal apply procedure (core Campaign tag, by hand,
   §6), with the op's `why` as his reason and `src` as the source.
