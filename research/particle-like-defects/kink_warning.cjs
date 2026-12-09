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

// One fixed schedule per seed. All policies receive exactly nine sites per frame.
const totals = {short:0, complete:0, twoOrMore:0, outcomes:{}, paired:{}, conditional:{}};
function count(table,key){table[key]=(table[key]||0)+1;}
function read(frame,centre,previous) {
  const word=api.bitvec(frame.x.v,frame.x.p);
  const candidates=[];
  for(let d=-3;d<=4;d++){
    const v=wrap(centre+d);
    if(word[wrap(v-1)]==='0' && word[v]==='1' &&
       previous.some(p=>distance(p,v)<=18)) candidates.push(v);
  }
  return {word,candidates};
}
const groups = [new Map(),new Map(),new Map()];
for(let seed=2000001;seed<=2120000;seed++){
  api.clear();
  const {states}=api.replay(seed,32);
  if(states.length<32){totals.short++;continue;}
  totals.complete++;
  const start=states[19], centre=start.pos, startWord=api.bitvec(start.x.v,start.x.p);
  const mid=read(states[25],centre,[centre]).candidates;
  if(mid.length>=2) totals.twoOrMore++;
  const nearest=mid.reduce((best,v)=>best===null||distance(v,centre)<distance(best,centre)?v:best,null)??centre;
  const relative=mid.map(v=>((v-centre+54)%36)-18);
  // Centre the interval from the leftmost predecessor to the rightmost boundary.
  const balanced=relative.length<2?nearest:wrap(centre+Math.round((Math.min(...relative)-1+Math.max(...relative))/2));
  const cameras={nearest,hold:mid.length>=2?centre:nearest,balanced};
  const calls={};
  for(const [policy,camera] of Object.entries(cameras)){
    const {word,candidates}=read(states[31],camera,mid);
    const matches=candidates.filter(v=>{
      for(let d=-4;d<=4;d++){
        const slot=wrap(v+d);
        if(distance(slot,camera)<=4 && word[slot]!==startWord[wrap(centre+d)]) return false;
      }
      return true;
    });
    const choice=candidates.length===1?candidates[0]:matches.length===1?matches[0]:null;
    calls[policy]=choice===null?'unresolved':choice===states[31].pos?'correct':'wrong';
    count(totals.outcomes,policy+' '+calls[policy]);
    if(mid.length>=2)count(totals.conditional,policy+' '+calls[policy]);
  }
  if(mid.length>=2){
    const crop=w=>Array.from({length:9},(_,i)=>w[wrap(centre+i-4)]).join('');
    const group=groups[seed<=2010000?0:seed<=2020000?1:2];
    const key=crop(api.bitvec(states[25].x.v,states[25].x.p));
    if(!group.has(key)) group.set(key,{correct:0,wrong:0,unresolved:0});
    group.get(key)[calls.nearest]++;
  }
}

const flags=[...groups[0]].filter(([,v])=>v.wrong>0 && v.correct===0).map(([key])=>key);
console.log(JSON.stringify({flags,batches:groups.map(group=>{
  const total={correct:0,wrong:0,unresolved:0}, flagged={...total};
  for(const [key,row] of group) for(const outcome of Object.keys(total)){
    total[outcome]+=row[outcome];
    if(flags.includes(key)) flagged[outcome]+=row[outcome];
  }
  return {total,flagged};
})},null,2));
