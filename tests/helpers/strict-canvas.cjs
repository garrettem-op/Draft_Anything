const assert = require('node:assert/strict');

// A canvas context that refuses what a real browser refuses. The lenient stub above let a figure with an
// unknown glow colour through, and in the browser that stopped the whole battle (2026-12-22).
function strictCanvas() {
  const state = { depth: 0 };
  const number = (name, list) => { for (const v of list) if (!Number.isFinite(v)) throw new TypeError(name + ' needs finite numbers: ' + list); };
  const colour = c => /^(#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|rgba?\([\d., %e-]+\)|hsla?\([\d., %a-z-]+\)|(?!undefined|null|NaN)[a-z]+)$/i.test(String(c));
  const gradient = (count, radii) => (...a) => {
    assert.equal(a.length, count); number('gradient', a); for (const i of radii) if (a[i] < 0) throw new RangeError('negative gradient radius');
    return { addColorStop(at, c) { if (!(at >= 0 && at <= 1)) throw new RangeError('colour stop ' + at); if (!colour(c)) throw new SyntaxError('not a colour: ' + c); } };
  };
  const real = { save() { state.depth++; }, restore() { state.depth--; }, createLinearGradient: gradient(4, []), createRadialGradient: gradient(6, [2, 5]), measureText: s => ({ width: String(s).length * 8 }),
    arc(x, y, r) { number('arc', [x, y, r]); if (r < 0) throw new RangeError('negative arc radius'); },
    ellipse(x, y, a, b) { number('ellipse', [x, y, a, b]); if (a < 0 || b < 0) throw new RangeError('negative ellipse radius'); },
    translate(x, y) { number('translate', [x, y]); }, rotate(a) { number('rotate', [a]); }, scale(x, y) { number('scale', [x, y]); },
    roundRect(x, y, w, h, r) { number('roundRect', [x, y, w, h]); if (r < 0) throw new RangeError('negative corner radius'); } };
  const ctx = new Proxy(real, { get: (o, k) => k in o ? o[k] : () => {}, set: (o, k, v) => { o[k] = v; return true; } });
  const window = { devicePixelRatio: 3, Image: class {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {}, performance };
  return { ctx, state, canvas: { clientWidth: 844, getContext: () => ctx, ownerDocument: { defaultView: window, createElement: () => ({ getContext: () => strictCanvas().ctx }) } } };
}

module.exports = { strictCanvas };
