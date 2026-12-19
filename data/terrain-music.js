/* Background music per battle terrain (owner request 2026-12-19, set from the editing hub).
 * Keyed by the exact terrain name in army-beta/battle.js `fields`; the value is the mp3 path
 * under assets/music/. The battle viewer plays it, looped, while a battle on that ground plays.
 * Terrains not listed play no music. Written by tools/editing-hub/music.cjs: one line each.
 */
(function (root) {
  'use strict';
  const TERRAIN_MUSIC = {
  };
  const api = Object.freeze({ ...TERRAIN_MUSIC });
  if (root) root.DA_TERRAIN_MUSIC = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
