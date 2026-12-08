"use strict";
// Deterministic finite-state comparison at matched successful-reversal counts.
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

const cap=9;
const rules={flat:v=>0,
  repel2:v=>-v.filter(k=>k===2).length,
  attract2:v=>v.filter(k=>k===2).length,
  attract23:v=>v.filter(k=>k<=3).length};
const total=a=>[...a.values()].reduce((x,y)=>x+y,0);
function makeKernel(){
 const cache=new Map();
 return v=>{
   const k=key(v);
   if(!cache.has(k))cache.set(k,moves(v));
   return cache.get(k);
 };
}
const kernel=makeKernel();
function firstPass(start,rule,classify,T,original=null){
 // label-indexed states are used only by the scoring function, never by moves or weights.
 let live=new Map([[key(start),1]]), targets={}, checkpoints={};
 const score=rules[rule];
 for(let t=1;t<=T;t++){
   const next=new Map();
   for(const [id,m] of live){
     const v=id.split(",").map(Number), es=kernel(v), old=score(v);
     const ws=es.map(({u})=>2**Math.min(0,score(u)-old));
     const denom=ws.reduce((a,b)=>a+b,0);
     if(!denom){next.set(id,(next.get(id)||0)+m);continue;}
     for(let i=0;i<es.length;i++){
       const u=es[i].u,k=key(u), p=m*ws[i]/denom;
       const status=classify(u);
       if(status){
          const label=status==="recover"&&t===1&&k===original?"undo":status;
          targets[label]=(targets[label]||0)+p;
       }else next.set(k,(next.get(k)||0)+p);
     }
   }
   live=next;
   const pending=total(live);
   if(Math.abs(pending+Object.values(targets).reduce((a,b)=>a+b,0)-1)>1e-10)
      throw Error("mass not conserved");
   if(t===T||t===24)checkpoints[t]={...targets,pending};
 }
 return checkpoints;
}
const seed24=[5,2,3,3,5,6], seed36=[11,2,3,3,11,6], seed48=[17,2,3,3,17,6];
const ctrl24=[5,4,3,4,5,3], ctrl36=[11,4,3,4,11,3], ctrl48=[17,4,3,4,17,3];
function sameShape(a,b){return a[1]===b[1]&&a[2]===b[2]&&a[3]===b[3];}
function anyCompact(v){return [1,3,5].some(i=>v[i]+v[(i+1)%6]+v[(i+2)%6]<=cap);}
function widthSteps(v,rule){
 const f=rules[rule], old=f(v), p={};let norm=0;
 for(const {u} of moves(v)){
   const w=2**Math.min(0,f(u)-old), d=width(u)-width(v);
   p[d]=(p[d]||0)+w;norm+=w;
 }
 return Object.fromEntries(Object.entries(p).map(([d,w])=>[d,w/norm]));
}
for(const seed of [seed24,seed36,seed48]){
 const n=seed.reduce((a,b)=>a+b), stretched=kernel(seed).find(e=>e.slot===seed[0]-2).u;
 const ctrl=n===24?ctrl24:n===36?ctrl36:ctrl48;
 if(width(stretched)!==10||anyCompact(ctrl))throw Error("bad seeds");
 for(const v of [seed,stretched,ctrl])checkLiteral(v,kernel(v));
 for(const rule of Object.keys(rules)){
   const recovery=firstPass(stretched,rule,v=>width(v)<=8?"recover":width(v)>=12?"spread":"",96,key(seed));
   const mobility=firstPass(seed,rule,v=>width(v)>cap?"lost":
      sameShape(v,seed)&&v[5]===seed[5]&&Math.abs(v[0]-seed[0])>=2?"moved":"",24);
   const survival=firstPass(seed,rule,v=>width(v)>cap?"lost":"",24);
   const falsePositive=firstPass(ctrl,rule,v=>anyCompact(v)?"born":"",24);
   const q=recovery[96], notUndo=(q.recover||0)/(1-(q.undo||0));
   console.log(JSON.stringify({n,rule,recovery,mobility,survival,falsePositive,notUndo,steps:{intact:widthSteps(seed,rule),stretched:widthSteps(stretched,rule)}}));
 }
}
