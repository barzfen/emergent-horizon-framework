'use strict';
// Probe 35: fixed-seed watcher replay and exact finite-horizon continuation.
// Uses the neighbouring Probe 33 source without running its CLI.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const CORE=fs.readFileSync(require.resolve('./probe33.js'),'utf8');
const {graph,legal,step,width,mod,bitvec,shape,order,checkCycle,clear}=vm.runInNewContext(CORE+
  ';({graph,legal,step,width,mod,bitvec,shape,order,checkCycle,clear(){cache.clear();options.clear()}})',{}, {timeout:2000});
const N=36,H=24,CAP=100000,host=graph(N,6);
const start={v:[11,2,3,3,11,6],p:0,c:Array.from({length:N},(_,i)=>i)};
const left=x=>mod(x.p+x.v[0],N), signed=d=>mod(d+N/2,N)-N/2;
const span=4,bit=(j)=>1n<<BigInt(j);
function isInside(slot,x){return mod(slot-left(x),N)<width(x.v)}
function outsidePair(earlier,states) {
 // Anchors are only an audit: the detector signature itself never uses vertex IDs.
 let mask=(1n<<36n)-1n;
 for(const f of states){
   let rem=0n;for(let j=0;j<N;j++)if(f.x.c[j]!==earlier.x.c[j]||isInside(j,f.x))rem|=bit(j);
   mask&=~rem;
   if(!(mask&(mask-1n)))return [];
 }
 const out=[];for(let j=0;j<N;j++)if(mask&bit(j))out.push([j,earlier.x.c[j]]);
 return out;
}
function signature(x,g=host){
 const anchor=left(x), w=width(x.v), word=bitvec(x.v,x.p);
 const win=Array.from({length:w+2*span},(_,i)=>mod(anchor-span+i,N));
 const local=win.map(j=>word[j]).join('');
 const moves=legal(g,x).flatMap(e=>{
   const rel=signed(e.i-anchor);
   // Both replacement links must be fully inside the window.
   if(rel-1 < -span || rel+e.L>=w+span)return [];
   return [[rel,e.L,width(e.u)-w,signed(left(step(x,e))-anchor)]];
 }).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 let chords='';
 for(let i=0;i<win.length;i++)for(let j=i+1;j<win.length;j++)
   chords+=g[x.c[win[i]]].has(x.c[win[j]])?'1':'0';
 return {local,moves,chords,key:JSON.stringify([local,moves])};
}
function replay(id,h=128){
 let rng=id>>>0,x=start,states=[],streak=0,oldOrigin=0,legacy=null,origin=0;
 for(let t=1;t<=h;t++){
   const moves=legal(host,x);if(!moves.length)break;
   rng=(Math.imul(rng,1664525)+1013904223)>>>0;
   x=step(x,moves[Math.floor(rng/2**32*moves.length)]);
   const pos=left(x);origin+=signed(pos-left(states.at(-1)?.x??start));
   states.push({t,x,pos,origin});
   if(!legacy){
     if(width(x.v)>8)streak=0;
     else{if(!streak)oldOrigin=pos;streak++;if(streak>=8&&Math.abs(signed(pos-oldOrigin))>=3)legacy=t}
   }
 }
 return {states,legacy};
}
function classify(states){
 let best=null, weak=null, byShape=new Map(), hits=0;
 const firstAt=new Map();
 for(let i=0;i<states.length;i++){
   const a=states[i],w=width(a.x.v);
   if(w>8){byShape=new Map();continue}
   const form=shape(a.x.v);
   const prior=byShape.get(form)||[];
   for(const j of prior){
     const b=states[j],d=a.origin-b.origin;if(Math.abs(d)<3||Math.abs(d)>=N/2)continue;
     const refs=outsidePair(b,states.slice(j,i+1));if(refs.length<2)continue;
     hits++;
     const sa=b.sig??=signature(b.x),sb=a.sig??=signature(a.x);
     const sameMoves=sa.key===sb.key&&sa.moves.some(m=>w+m[2]<=8);
     // A geometry match is stronger than a move match; it is still only local.
     const sameChords=sa.chords===sb.chords;
     let tier=sameMoves?(sameChords?3:2):1;
     const key=tier===3?'chord-window':tier===2?'move-signature':'shape-only';
     firstAt.set(key,firstAt.get(key)??a.t);
     const info={from:b.t,to:a.t,fromSlot:b.pos,toSlot:a.pos,shift:d,shape:form,kind:key,
       tier,refs,fromMoves:sa.moves,toMoves:sb.moves,localColorsMatch:sa.local===sb.local,
       localChordsMatch:sameChords};
     if(!weak)weak=info;
     if(!best||best.tier<tier)best=info;
   }
   prior.push(i);byShape.set(form,prior);
 }
 return {best,firstTranslation:weak,qualifyingPairs:hits,firstAt:Object.fromEntries(firstAt)};
}
function inspect(id){
 clear();
 const {states,legacy}=replay(id);
 return {trial:id,legacyFlag:legacy,scoredMoves:states.length,...classify(states)};
}
const l=x=>mod(x.p+x.v[0],N), two=m=>Boolean(m&(m-1n));
function fixed(m,x,base){
 let mask=0n;
 for(let j=0;j<N;j++)if(x.c[j]!==base.c[j]||mod(j-l(x),N)<width(x.v))mask|=1n<<BigInt(j);
 return m&~mask;
}
function prepare(row,b){
 const a=replay(row.trial).states;
 const x=a[b.to-1].x, y=a[b.from-1].x;
 assert.equal(shape(x.v),shape(y.v));assert.equal(a[b.to-1].origin-a[b.from-1].origin,b.shift);
 assert(a.slice(b.from-1,b.to).every(f=>width(f.x.v)<=8));
 const dir=Math.sign(b.shift), mask=b.refs.reduce((m,[j,v])=>{
    assert(a.slice(b.from-1,b.to).every(f=>f.x.c[j]===v&&mod(j-l(f.x),N)>=width(f.x.v)));
    return m|(1n<<BigInt(j));
 },0n);
 assert(two(mask));checkCycle(x.c,host);
 return {x,mask,dir,trial:row.trial,from:b.from,to:b.to,kind:b.kind};
}
function assess(root){
 clear();
 const {x,mask,dir}=root,target=shape(x.v), keys=new Map(), moves=new Map();
 const keyOf=state=>{const k=order(state);if(!keys.has(k))keys.set(k,keys.size);return keys.get(k)};
 const goal=a=>a.d>=3&&a.d<18&&shape(a.x.v)===target&&two(a.m);
 function next(a){
  const k=keyOf(a.x);
  if(!moves.has(k)){
   const opts=legal(host,a.x);
   const compact=opts.flatMap(e=>{const x=step(a.x,e);return width(x.v)<=8?[{x,move:[e.i,e.L]}]:[]});
   moves.set(k,{n:opts.length,compact});
  }
  const {n,compact}=moves.get(k), out=[];
  for(const e of compact){
   const m=fixed(a.m,e.x,x);if(!two(m))continue;
   out.push({x:e.x,m,d:a.d+dir*signed(l(e.x)-l(a.x)),w:1/n,move:e.move});
  }
  return out;
 }
 const initial={x,m:mask,d:0}, k=a=>keyOf(a.x)+'|'+a.m+'|'+a.d;
 const queue=[{...initial,depth:0,parent:-1}], seen=new Set([k(initial)]);
 let found=null, truncated=false;
 for(let i=0;i<queue.length;i++){
   const a=queue[i];
   if(goal(a)){found=a;break}
   for(const b of next(a)){
    const id=k(b);if(seen.has(id))continue;seen.add(id);
    if(queue.length>=CAP){truncated=true;break}
    queue.push({...b,depth:a.depth+1,parent:i});
   }
   if(truncated)break;
 }
 let p24=0, calculated=true;
 if(truncated||found?.depth<=H){
  const memo=new Map();
  function p(a,h){
   if(goal(a))return 1;
   if(!h)return 0;
   const id=k(a)+'|'+h;if(memo.has(id))return memo.get(id);
   if(memo.size>=300000)throw Error('Probability calculation limit reached');
   let total=0;for(const b of next(a))total+=b.w*p(b,h-1);
   memo.set(id,total);return total;
  }
  try{p24=p(initial,H)}catch(e){if(e.message!=='Probability calculation limit reached')throw e;calculated=false;p24=null}
 }
 const path=[];
 for(let a=found;a&&a.parent>=0;a=queue[a.parent])path.push({move:a.move,x:a.x,d:a.d});
 path.reverse();
 return {p24,calculated,shortest:found?.depth??null,closed:!found&&!truncated,states:queue.length,path};
}
const firstSeed=1000001, count=186256;
const saved={completed:count,legacy:0,hits:[]};
for(let id=firstSeed;id<firstSeed+count;id++){
 const r=inspect(id);
 if(r.legacyFlag) saved.legacy++;
 if(r.best) saved.hits.push(r);
}
// Preserve the watcher's descending export order, including tie-breaking.
saved.hits.reverse();
const unique=new Map();
for(const row of saved.hits){
 if(!row.best)continue;
 for(const b of [row.best,row.firstTranslation].filter(Boolean)){
  const root=prepare(row,b), id=order(root.x)+'|'+root.dir+'|'+root.mask;
  const other=unique.get(id);if(!other||b.kind!=='shape-only'&&other.kind==='shape-only')unique.set(id,root);
 }
}
const scored=[];
for(const root of unique.values()){
 const a=assess(root);
 scored.push({trial:root.trial,from:root.from,to:root.to,kind:root.kind,signature:order(root.x)+'|'+root.dir,root:root.x,dir:root.dir,anchors:root.mask.toString(),...a});
}
const endStates=new Set(scored.map(x=>x.signature)), sigStates=new Set(scored.filter(x=>x.kind!=='shape-only').map(x=>x.signature));
const passed=new Set(scored.filter(x=>x.p24>=.01).map(x=>x.signature));
const found=new Set(scored.filter(x=>x.shortest!==null||x.p24>0).map(x=>x.signature));
const shortlist=scored.filter(x=>x.p24>0).sort((a,b)=>b.p24-a.p24);
const top=[];for(const x of shortlist)if(!top.some(y=>y.signature===x.signature))top.push(x);
const result={completed:saved.completed,legacy:saved.legacy,hitTrials:saved.hits.length,
 signatureHitTrials:saved.hits.filter(x=>x.best.kind!=='shape-only').length,
 chordWindowTrials:saved.hits.filter(x=>x.best.kind==='chord-window').length,
 checkpoints:unique.size,distinctStates:endStates.size,signatureStates:sigStates.size,routeStates:found.size,
 routeStatesWithin24:new Set(scored.filter(x=>x.shortest!==null&&x.shortest<=H).map(x=>x.signature)).size,
 cutoffCount:scored.filter(x=>!x.calculated||!x.closed&&x.shortest===null&&x.p24===0).length,
 passed:passed.size,signaturePassed:new Set(scored.filter(x=>x.p24>=.01&&x.kind!=='shape-only').map(x=>x.signature)).size,top:top.slice(0,12),all:scored};
const forward=[];
const m36=x=>(x+72)%36, lo=x=>m36(x.p+x.v[0]),sd=x=>m36(x+18)-18;
for(const a of result.top.slice(0,3)){
 let open=[{x:a.root,m:BigInt(a.anchors),d:0,p:1}], hits=0;
 for(let h=1;h<=24;h++){
  const acc=new Map();
  for(const y of open){
   const opts=legal(host,y.x);
   for(const z of opts){
    const x=step(y.x,z),w=width(x.v);if(w>8)continue;
    const d=y.d+a.dir*sd(lo(x)-lo(y.x));let m=y.m;
    for(let j=0;j<36;j++)if(x.c[j]!==a.root.c[j]||m36(j-lo(x))<w)m&=~(1n<<BigInt(j));
    if(!(m&(m-1n)))continue;
    const p=y.p/opts.length;
    if(d>=3&&d<18&&shape(x.v)===shape(a.root.v)){hits+=p;continue}
    const k=order(x)+'|'+m+'|'+d;
    if(acc.has(k))acc.get(k).p+=p;else acc.set(k,{x,m,d,p});
   }
  }
  open=[...acc.values()];
 }
 assert.ok(Math.abs(hits-a.p24)<1e-12,'forward and backward probability disagree');
 forward.push({trial:a.trial,p24:hits});
}

const {all,top:ranked,...summary}=result;
summary.top=ranked.slice(0,3).map(({trial,from,to,kind,p24,shortest})=>({trial,from,to,kind,p24,shortest}));
summary.signatureCasesWithRoute=all.filter(r=>r.kind!=='shape-only'&&r.shortest!==null).length;
summary.forwardCrossCheck=forward;
const expected={completed:186256,legacy:353,hitTrials:223,signatureHitTrials:3,chordWindowTrials:0,
 checkpoints:152,distinctStates:150,routeStates:19,routeStatesWithin24:17,cutoffCount:0,passed:0,
 signatureCasesWithRoute:0};
for(const [key,value] of Object.entries(expected)) assert.equal(summary[key],value,key);
assert.equal(summary.top[0].trial,1006490);
assert.ok(Math.abs(summary.top[0].p24-0.000227651686025218)<1e-14);
console.log(JSON.stringify(summary,null,2));
