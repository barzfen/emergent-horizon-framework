// Run beside the original probe35.cjs and probe33.js with Node.js.
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const original = fs.readFileSync(require.resolve('./probe35.cjs'), 'utf8');
const api = vm.runInNewContext(original.split('const firstSeed=')[0] +
  ';({replay,classify,bitvec,clear})', {require});
const wrap = x => (x % 36 + 36) % 36;
const distance = (a,b) => Math.min(wrap(a-b), wrap(b-a));

function compare(frames, indices) {
  let camera = frames[0].pos;
  let greedy = camera;
  let hypotheses = [camera];
  let shapeCall = null;
  let lastTick = frames[0].t;
  for (const i of indices) {
    const {word,t} = frames[i];
    const visible = [];
    for (let offset = -3; offset <= 4; offset++) {
      const slot = wrap(camera + offset);
      if (word[wrap(slot-1)] === '0' && word[slot] === '1') visible.push(slot);
    }
    // Under the fixed host's four/five-site moves and minimum run length two,
    // a boundary can shift at most three slots per update.
    hypotheses = visible.filter(v => hypotheses.some(h => distance(v,h) <= 3*(t-lastTick)));
    // Compare only observed colours. Missing template offsets impose no constraint.
    const templateMatches = hypotheses.filter(v => {
      for (let offset=-4; offset<=4; offset++) {
        const slot=wrap(v+offset);
        if (distance(slot,camera)<=4 &&
            word[slot]!==frames[0].word[wrap(frames[0].pos+offset)]) return false;
      }
      return true;
    });
    shapeCall = hypotheses.length===1 ? hypotheses[0] :
      templateMatches.length===1 ? templateMatches[0] : null;
    const nearest = visible.filter(v => visible.every(w => distance(v,camera) <= distance(w,camera)));
    if (greedy !== null) greedy = nearest.length === 1 ? nearest[0] : null;
    if (nearest.length) camera = nearest[0]; // shared camera even after a tie
    lastTick = t;
  }
  const truth = frames.at(-1).pos;
  const g = greedy === null ? 'ambiguous' : greedy === truth ? 'correct' : 'wrong';
  const h = hypotheses.length !== 1 ? 'ambiguous' : hypotheses[0] === truth ? 'correct' : 'wrong';
  return [g,h,shapeCall===null ? "ambiguous" : shapeCall===truth ? "correct" : "wrong"];
}
const count = Number(process.argv[2] || 186256);
const firstSeed = 1000001 + Number(process.argv[3] || 0);
const totals = {};
let hits = 0;
function score(name,outcomes) {
  const row = totals[name] ??= [{},{},{},{}];
  for (const [i,key] of [...outcomes,outcomes.join('/')].entries()) row[i][key]=(row[i][key]||0)+1;
}
for (let seed=firstSeed;seed<firstSeed+count;seed++) {
  if (seed===1006490) continue; // development example
  api.clear();
  const {states}=api.replay(seed);
  const leg=api.classify(states).firstTranslation;
  if (!leg) continue;
  hits++;
  const frames=states.slice(leg.from-1,leg.to).map(f=>({...f,word:api.bitvec(f.x.v,f.x.p)}));
  const end=frames.length-1;
  for(let i=1;i<=end;i++) assert.ok(distance(frames[i].pos,frames[i-1].pos)<=3);
  
  
  // Test every strictly interior target, using one intermediate glimpse when possible.
  for (let target=1; target<end; target++) {
    const prefix=frames.slice(0,target+1);
    const schedule=target===1 ? [target] : [Math.floor(target/2),target];
    const changed=frames[target].x.v.slice(1,4).some((n,j)=>n!==frames[0].x.v[j+1]);
    const result=compare(prefix,schedule);
    score(changed ? 'changed' : 'restored',result);
    if(result[1]==='ambiguous' && result[2]==='wrong' && !totals.witness)
      totals.witness={seed,start:frames[0].t,target:frames[target].t};
  }
}
if (firstSeed === 1000001 && count === 186256) assert.equal(hits, 222);
console.log(JSON.stringify({firstSeed,count,hits,totals},null,2));
