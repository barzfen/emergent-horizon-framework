// Local observer on the published Probe 35 seed and first-leg interval.
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(require.resolve('./probe33.js'), 'utf8');
const {graph, legal, step, bitvec} = vm.runInNewContext(source +
  ';({graph, legal, step, bitvec})', {});
const size = 36;
const wrap = i => (i % size + size) % size;
const host = graph(size, 6);
let state = {v:[11,2,3,3,11,6], p:0, c:Array.from({length:size}, (_,i)=>i)};
let rng = 1006490;
const frames = [];
for (let tick = 1; tick <= 47; tick++) {
  const options = legal(host, state);
  rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
  state = step(state, options[Math.floor(rng / 2**32 * options.length)]);
  if (tick >= 25) frames.push({tick, word:bitvec(state.v,state.p),
    reference:wrap(state.p + state.v[0])});
}
// Acquire once. Subsequent choices use only the nine observed colours.
function track(sample) {
  let position = 14;
  const rows = [];
  for (const frame of sample.slice(1)) {
    const offsets = [];
    for (let d = -3; d <= 4; d++) {
      if (frame.word[wrap(position+d-1)] === '0' &&
          frame.word[wrap(position+d)] === '1') offsets.push(d);
    }
    const nearest = offsets.filter(d => Math.abs(d) === Math.min(...offsets.map(Math.abs)));
    if (nearest.length !== 1) throw Error('Ambiguous or missing nearest boundary');
    position = wrap(position + nearest[0]);
    rows.push({tick:frame.tick, position, reference:frame.reference,
      candidates:offsets.length});
  }
  return rows;
}
assert.equal(frames[0].reference,14);
const dense = track(frames);
const sparse = track([frames[0],frames.at(-1)]);
console.log(JSON.stringify({updates:dense.length, correct:dense.filter(r=>r.position===r.reference).length,
  crowded:dense.filter(r=>r.candidates>1).length, sparse}, null, 2));
