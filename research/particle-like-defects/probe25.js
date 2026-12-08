"use strict";
// Probe 25. Run: node probe25.js
// Reversal kernel and independent literal binary-word check adapted from Probe 24.
// Minimal-trigger framing inspired by Savyaraj Deshmukh's Faraday-wave post.


function packed(v){return v[0]+v[1]*128+v[2]*16384+v[3]*2097152+v[4]*268435456+v[5]*34359738368;}
function sums(v){return v.reduce((a,b)=>a+b,0);}

const width=v=>v[1]+v[2]+v[3];
const LIT=v=>v.map((k,i)=>String(i%2).repeat(k)).join("");
function edges(v,L){
 const out=[], n=sums(v);
 let start=0;
 for(let j=0;j<6;j++){
   const l=(j+5)%6,r=(j+1)%6,k=v[j],d=L-k;
   function add(m,slot){
      const u=v.slice();u[l]+=m;u[r]-=m;
      if(u[l]>=2&&u[r]>=2)out.push({u,L,slot:(slot+n)%n});
   }
   if(d>=1){
     add(-d,start-d);
     add(d,start);
   }
   for(let a=1;a<d;a++){
     const b=d-a;
     if(a===b||a>v[l]||b>v[r])continue;
     add(b-a,start-a);
   }
   start+=k;
 }
 return out;
}
function literalEdges(v,L){
 const bits=LIT(v),n=bits.length, B=[0];let acc=0;
 for(let j=0;j<5;j++){acc+=v[j];B.push(acc);}
 const out=[];
 for(let slot=0;slot<n;slot++){
   const rot=bits.slice(slot)+bits.slice(0,slot);
   const reversed=rot.slice(0,L).split("").reverse().join("")+rot.slice(L);
   if(rot===reversed)continue;
   const a=reversed.slice(n-slot)+reversed.slice(0,n-slot);
   let count=0,single=false;
   for(let j=0;j<n;j++){
      if(a[j]!==a[(j+n-1)%n])count++;
      if(a[j]!==a[(j+n-1)%n]&&a[j]!==a[(j+1)%n])single=true;
   }
   if(count!==6||single)continue;
   const j=B.findIndex(z=>(z-slot+n)%n>L);
   if(j<0)throw Error("cannot find unchanged wall");
   const u=Array(6).fill(0);let at=j;
   for(let t=0;t<n;t++){
       const k=(B[j]+t)%n;
       if(t&&a[k]!==a[(k+n-1)%n])at=(at+1)%6;
       u[at]++;
   }
   out.push({u,L,slot});
 }
 return out;
}

const mod=(x,n)=>(x%n+n)%n;
const inside=v=>String(v.slice(1,4));
const score=v=>v.filter(x=>x<=3).length;
const memoMoves=new Map();
const get=(v,L)=>{
  const key=packed(v)*2+L-4;
  if(memoMoves.has(key))return memoMoves.get(key);
  const w=LIT(v).repeat(2);
  const E=edges(v,L).filter(e=>L===4||
      ["00110","01100","11001","10011","01111","11110","10000","00001"].includes(w.slice(e.slot,e.slot+L)));
  memoMoves.set(key,E);return E;
};
function phaseDelta(v,e){
  let a=0,b=0;
  for(let j=0;j<6;j++){
    if(mod(a-e.slot,sums(v))>e.L)return a-b;
    a+=v[j];b+=e.u[j];
  }
  throw Error("No unchanged wall");
}
// Grown placements do not affect the normal geometry kernel, but they
// matter for distinguishing an exact, same-sites immediate undo.
function grow(v,fn){
  const counts=v.map(x=>Math.max(x-3,0)), all=counts.reduce((a,b)=>a+b,0);
  let start=0;
  v.forEach((len,i)=>{
    if(counts[i]){
      const u=v.slice();u[i]++;
      fn(u,counts[i]/all,start,counts[i]);
    }
    start+=len;
  });
}
function flip(v,fn){
  const a=get(v,4), b=get(v,5), q=score(v);
  if(!a.length&&!b.length){fn({u:v,L:0,slot:0},1);return;}
  for(const [es,f] of [[a,b.length?.75:1],[b,a.length?.25:1]]){
    const weights=es.map(e=>2**Math.min(0,score(e.u)-q));
    const Z=weights.reduce((x,y)=>x+y,0);
    es.forEach((e,i)=>fn(e,f*weights[i]/Z));
  }
}
const zero=()=>[0,0,0,0,0]; // immediate undo, growth return, other return, spread, unresolved
const memoRec=new Map();
function recovery(v,k,max,H){
  const target=inside(v), root=k.u, n=sums(v), p=mod(phaseDelta(v,k),n);
  if(width(root)>max)return [0,0,0,1,0];
  const memoKey=target+':'+max;
  if(!memoRec.has(memoKey))memoRec.set(memoKey,new Map());
  const memo=memoRec.get(memoKey);
  function rec(u,h){
    if(!h)return [0,0,0,0,1];
    const key=h+":"+packed(u);
    if(memo.has(key))return memo.get(key);
    const out=zero();
    grow(u,(g,P)=>{
      if(width(g)>max){out[3]+=P;return;}
      if(inside(g)===target){out[1]+=P;return;}
      flip(g,(e,Q)=>{
        if(width(e.u)>max)out[3]+=P*Q;
        else if(inside(e.u)===target)out[2]+=P*Q;
        else rec(e.u,h-1).forEach((x,j)=>out[j]+=P*Q*x);
      });
    });
    memo.set(key,out);return out;
  }
  const out=zero();
  grow(root,(g,P,off,count)=>{
    if(width(g)>max){out[3]+=P;return;}
    if(inside(g)===target){out[1]+=P;return;}
    flip(g,(e,Q)=>{
      if(!e.L)throw Error("Hold on first tick: immediate-undo clock needs revisiting");
      if(width(e.u)>max){out[3]+=P*Q;return;}
      if(inside(e.u)===target){
        let exactUndo=0;
        if(e.L===k.L)for(let j=0;j<count;j++){
          const ip=mod(p+off+2+j,n);
          if(mod(ip-k.slot,n)>0&&mod(ip-k.slot,n)<k.L)continue;
          const grownP=p+Number(ip<=p);
          const expected=k.slot+Number(ip<=k.slot);
          if(mod(grownP+e.slot,n+1)===expected)exactUndo++;
        }
        out[0]+=P*Q*exactUndo/count;
        out[2]+=P*Q*(1-exactUndo/count);
      }else rec(e.u,H-1).forEach((x,j)=>out[j]+=P*Q*x);
    });
  });
  if(Math.abs(out.reduce((x,y)=>x+y,0)-1)>1e-10)throw Error("Mass not conserved");
  return out;
}
const configs=[
  ["probe24-36",[11,2,3,3,11,6]],
  ["probe24-36",[11,3,2,3,12,5]],
  ["same-exterior-36",[11,3,2,3,11,6]],
  ["same-exterior-48",[17,2,3,3,17,6]],
  ["same-exterior-48",[17,3,2,3,17,6]]
];
const rows=[];
for(const [config,v] of configs){
  const w=LIT(v).repeat(2);
  const check=(v,L)=>{
    const ids=E=>E.map(e=>e.slot+':'+e.u).sort().join(';');
    if(ids(edges(v,L))!==ids(literalEdges(v,L)))throw Error('Literal cross-check failed');
  };
  check(v,4);check(v,5);
  const moves=[...get(v,4),...get(v,5)];
  for(const k of moves)grow(k.u,g=>{check(g,4);check(g,5);});
  rows.push({config,v,moves:moves.map(k=>{
    const kicked=inside(k.u), motif=w.slice(k.slot,k.slot+k.L);
    return {slot:k.slot,L:k.L,motif,kicked,width:width(k.u),u:k.u,
      // Exterior-only pushes are recorded but do not require shape repair.
      ...kicked===inside(v)?{status:"shape unchanged"}:{
        main:recovery(v,k,Math.min(9,Math.max(width(v),width(k.u))),12),
        cap9:recovery(v,k,9,12),short:recovery(v,k,Math.min(9,Math.max(width(v),width(k.u))),4)
      }
    };
  })});
}
if(typeof module!=='undefined')module.exports=rows;
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(rows,null,2));
