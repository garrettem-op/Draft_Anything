/* V3 pilot: the simulated clock. NOT loaded by the game (see v3-engine/README.md).
 *
 * Time is whole milliseconds, so two things can happen at exactly the same instant and the result never depends on
 * rounding. Everything due at one instant is handled in the fixed order of PHASE, and everything in one phase is
 * handed over together, so no fighter gains from being listed first.
 */
(function (root) {
  'use strict';
  // Order inside one instant. IMPACT before RELEASE: a blow that lands as a cast finishes stops the cast.
  const PHASE = Object.freeze({ EXPIRE: 0, RECOVER: 1, IMPACT: 2, RELEASE: 3, DECIDE: 4 });

  function createClock() {
    const heap = [];
    let seq = 0, now = 0;
    const before = (a, b) => a.at - b.at || a.phase - b.phase || a.seq - b.seq;
    function push(event) {
      heap.push(event);
      for (let i = heap.length - 1; i > 0;) {
        const up = (i - 1) >> 1;
        if (before(heap[up], heap[i]) <= 0) break;
        [heap[up], heap[i]] = [heap[i], heap[up]]; i = up;
      }
    }
    function pop() {
      const top = heap[0], last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        for (let i = 0; ;) {
          let next = i;
          for (const kid of [2 * i + 1, 2 * i + 2]) if (kid < heap.length && before(heap[kid], heap[next]) < 0) next = kid;
          if (next === i) break;
          [heap[next], heap[i]] = [heap[i], heap[next]]; i = next;
        }
      }
      return top;
    }
    return {
      get now() { return now; },
      get size() { return heap.length; },
      schedule(at, phase, data) {
        const due = Math.round(at);
        if (!Number.isFinite(due) || due < now) throw new Error('V3 clock: cannot schedule in the past (' + at + ' < ' + now + ')');
        push({ at: due, phase, seq: seq++, data });
      },
      // Every event that shares the next instant and phase, in the order it was scheduled.
      nextBatch() {
        if (!heap.length) return null;
        const first = pop(), batch = [first.data];
        now = first.at;
        while (heap.length && heap[0].at === first.at && heap[0].phase === first.phase) batch.push(pop().data);
        return { at: first.at, phase: first.phase, events: batch };
      },
    };
  }

  // A roll is addressed by name ("harry's 3rd action, hit"), not taken from a shared stream. Removing one move from a
  // fight therefore leaves every other roll as it was, which is what lets a report say what that move changed.
  function createDice(seed) {
    return function roll(...address) {
      const text = seed + '|' + address.join('|');
      let h = 0x811c9dc5;
      for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
      h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
    };
  }

  const api = { PHASE, createClock, createDice };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DA_V3_CLOCK = api;
})(typeof window !== 'undefined' ? window : globalThis);
