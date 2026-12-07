"use strict";
// Exact finite-horizon first passage in the six-run fixed-ring model.
const key=v=>v.join(",");
const width=v=>v[1]+v[2]+v[3];
const literal=v=>v.map((k,i)=>String(i%2).repeat(k)).join("");
function canonical(s){return [...s].map((_,i)=>s.slice(i)+s.slice(0,i)).sort()[0];}
function moves(v){
 const rows=[];let start=0,n=v.reduce((a,b)=>a+b);
 for(let i=0;i<6;i++){
   const k=v[i],l=(i+5)%6,r=(i+1)%6,d=4-k;
   if(k===2||k===3)for(const [from,to,slot] of [[l,r,(start-d+n)%n],[r,l,start]]){
      if(v[from]>=2+d){
         const u=v.slice();u[from]-=d;u[to]+=d;
         rows.push({u,slot});
      }
   }
   start+=k;
 }
 return rows;
}
function checkLiteral(v,edges){
 const s=literal(v), found=[];
 for(let j=0;j<s.length;j++){
    const u=s.slice(j)+s.slice(0,j);
    const a=u.slice(0,4).split("").reverse().join("")+u.slice(4);
    let wall=0,valid=true;
    for(let i=0;i<a.length;i++){
      const prev=a[(i+a.length-1)%a.length],next=a[(i+1)%a.length];
      if(a[i]!==next)wall++;
      if(a[i]!==prev&&a[i]!==next)valid=false;
    }
    if(u!==a&&wall===6&&valid)found.push(canonical(a));
 }
 const expected=edges.map(({u})=>canonical(literal(u)));
 if(found.sort().join("|")!==expected.sort().join("|"))throw Error("literal edges disagree");
}
function analyse(seed,perturb,lo,hi,T=128){
 const original=key(seed), n=seed.reduce((a,b)=>a+b);
 const stretched=moves(seed).find(e=>e.slot===perturb).u;
 if(width(seed)!==8||width(stretched)!==10)throw Error("invalid stretch");
 const q=[stretched], via=[[]], ids=new Map([[key(stretched),0]]), adj=[];
 let recovery=null, spread=null;
 for(let i=0;i<q.length;i++){
   const edges=moves(q[i]);checkLiteral(q[i],edges);
   adj[i]=edges.map(({u,slot})=>{
     const k=key(u), w=width(u), path=via[i].concat(slot);
     if(w<=lo){
       if(i!==0&&!recovery)recovery={path,shape:u,width:w};
       return {kind:k===original?"original":"other"};
     }
     if(w>=hi){
       if(!spread)spread={path,shape:u,width:w};
       return {kind:"spread"};
     }
     if(!ids.has(k)){ids.set(k,q.length);q.push(u);via.push(path);}
     return {to:ids.get(k)};
   });
   if(!edges.length)adj[i].push({to:i});
 }
 function propagate(clock){
   const D=BigInt(clock==="attempt"?n:27720);
   let denom=1n,cur=Array(q.length).fill(0n);cur[0]=1n;
   let undo=0n,originalLater=0n,other=0n,spread=0n;const rows={};
   for(let t=1;t<=T;t++){
     const next=Array(q.length).fill(0n);denom*=D;
     undo*=D;originalLater*=D;other*=D;spread*=D;
     for(let i=0;i<q.length;i++){
       if(!cur[i])continue;
       const e=adj[i], w=clock==="attempt"?cur[i]:cur[i]*(D/BigInt(e.length));
       if(D%BigInt(e.length)&&clock!=="attempt")throw Error("bad denominator");
       for(const {to,kind} of e){
         if(kind==="original"){
           if(t===1&&clock==="successful")undo+=w;
           else originalLater+=w;
         }else if(kind==="other")other+=w;
         else if(kind==="spread")spread+=w;
         else next[to]+=w;
       }
       if(clock==="attempt")next[i]+=cur[i]*(D-BigInt(e.length));
     }
     cur=next;
     const stay=cur.reduce((a,b)=>a+b,0n);
     if(stay+undo+originalLater+other+spread!==denom)throw Error("mass leak");
     if(t===12||t===40||t===T){
       const f=x=>Number(x*1000000000000n/denom)/1000000000000;
       rows[t]={hit:f(undo+originalLater+other),undo:clock==="attempt"?null:f(undo),
         original:f(undo+originalLater),other:f(other),spread:f(spread),unresolved:f(stay)};
     }
   }
   return rows;
 }
 const deltas=moves(stretched).map(({u})=>width(u)-10);
 const allDrifts=q.map(v=>moves(v).reduce((a,{u})=>a+width(u)-width(v),0));
 return {seed,perturb,stretched,lo,hi,states:q.length,deltas,
     driftSigns:[-1,0,1].map(i=>allDrifts.filter(x=>Math.sign(x)===i).length),
     successful:propagate("successful"),attempt:propagate("attempt"),recovery,spread};
}
for(const [seed,slot] of [
 [[5,2,3,3,5,6],3],
 [[11,2,3,3,11,6],9],
 [[17,2,3,3,17,6],15],
])for(const [lo,hi] of [[8,12],[9,11],[8,14]])console.log(JSON.stringify(analyse(seed,slot,lo,hi)));
for(const [label,seed,slot] of [
 ["extend opposite zero flank",[5,2,3,3,17,6],3],
 ["extend stretched-side zero flank",[17,2,3,3,5,6],15],
 ["extend exterior one-run",[5,2,3,3,5,18],3],
])console.log(JSON.stringify({label,...analyse(seed,slot,8,12)}));
