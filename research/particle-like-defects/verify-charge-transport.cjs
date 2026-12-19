'use strict';
// node research/particle-like-defects/verify-charge-transport.cjs
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
function binaryWitness() {
  const source = fs.readFileSync(require.resolve('./probe33.js'),'utf8');
  const benchmark = fs.readFileSync(require.resolve('./probe35.cjs'),'utf8');
  const a=benchmark.indexOf('const N=36'), b=benchmark.indexOf('function classify');
  assert(a>=0 && b>a,'Missing Probe 35 replay helper');
  const output=vm.runInNewContext(source+';(function(){'+benchmark.slice(a,b)+`
    return replay(1006490).states.filter(({t})=>t>=25&&t<=47).map(({t,x})=>{
      const a=bitvec(x.v,x.p).split('').map(Number), l=left(x), w=width(x.v);
      const j=Array.from({length:w+1},(_,k)=>a[(l+k)%36]-a[mod(l+k-1,36)]);
      return {t,l,w,Q:j.reduce((x,y)=>x+y,0),D:j.reduce((x,y)=>x+Math.abs(y),0),shape:x.v.slice(1,4)};
    });
  })();`, {}, {timeout:5000});
  assert.equal(output.length,23);
  assert.equal(output[0].l,14);
  assert.equal(output[22].l,11);
  assert(output.every(f=>f.Q===0&&f.D===4&&f.w<=8));
  return output;
}
function threeColourControls() {

const mod=(x,n)=>(x%n+n)%n;
const proper=a=>a.every((x,i)=>x!==a[(i+1)%a.length]);
const occ=a=>a.map((x,i)=>Number((a[(i+1)%a.length]-x+3)%3===2));
const sums=x=>[x.reduce((c,k)=>c+k),mod(x.reduce((c,k,i)=>c+i*k,0),x.length)];
const rev=(a,i)=>{let v=a.slice(),j=(i+2)%a.length;[v[i],v[j]]=[v[j],v[i]];return v};
let counts={rings:0,moves:0};for(let n=5;n<=10;n++){const v=a=>{if(a.length<n){for(let z=0;z<3;z++)if(a.at(-1)!==z)v([...a,z]);return}if(!proper(a))return;counts.rings++;for(let i=0;i<n;i++){let c=rev(a,i);if(String(a)===String(c)||!proper(c))continue;counts.moves++;if(String(sums(occ(a)))!==String(sums(occ(c))))throw Error("invariant")}};v([0])}
const bg=Array.from({length:12},(_,i)=>i%2);let x=bg.slice();[x[4],x[5]]=[x[5],x[4]];
let a=[0];for(let i=0;i<11;i++)a.push(mod(a.at(-1)+(x[i]?-1:1),3));if(!proper(a)||String(occ(a))!==String(x))throw Error("seed");
const read=a=>({colours:a.join(""),occupied:occ(a).join(""),excess:occ(a).flatMap((x,i)=>x===bg[i]?[]:[[i,x-bg[i]]]),W:(12-2*sums(occ(a))[0])/3,M:sums(occ(a))[1]});
let neutral=[read(a)];for(let k of [3,1,11,9,7,5]){let a2=rev(a,k);if(!proper(a2)||String(a2)===String(a))throw Error("neutral step "+k);a=a2;neutral.push(read(a))}
if(neutral.some((r,i)=>r.W||r.M!==neutral[0].M||r.excess.length!==2||!r.excess.some(([j,k])=>j===mod(4-2*i,12)&&k===1)||!r.excess.some(([j,k])=>j===mod(5-2*i,12)&&k===-1)))throw Error("neutral transport");

// Charged translation control: legal endpoints, but different conserved moment.
const make=(x)=>{let a=[0];for(let i=0;i<x.length-1;i++)a.push(mod(a.at(-1)+(x[i]?-1:1),3));if(!proper(a)||String(occ(a))!==String(x))throw Error("not a closed colouring");return a};
const charged=[0,2].map(d=>read(make(bg.map((x,j)=>[0,2,4].some(k=>j===k+d)?1:x))));
if(charged.some(c=>c.W!==-2)||mod(charged[1].M-charged[0].M,12)!==6)throw Error("charged control");
return {counts,neutral,charged}
}
const threeColour=threeColourControls();
assert.equal(threeColour.counts.rings,672);
assert.equal(threeColour.counts.moves,768);
console.log(JSON.stringify({binary:binaryWitness(),threeColour},null,2));
