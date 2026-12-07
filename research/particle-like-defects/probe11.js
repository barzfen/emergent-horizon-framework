// Exact fixed-window experiment. No dependencies.
"use strict";
const seeds={near:[10,2,2,3,3,4,2,2],far:[7,2,2,3,6,4,2,2]};
const key=v=>v.join(",");
const rot=(v,k)=>v.slice(k).concat(v.slice(0,k));
const width=(v,i)=>v[i]+v[(i+1)%8]+v[(i+2)%8];
const clean=v=>width(v,1)<=9&&width(v,5)<=9&&width(v,3)>9&&width(v,7)>9;
function edges(v,hold=false){
 const out=[];let start=0;
 for(let i=0;i<8;i++){
   const k=v[i],l=(i+7)%8,r=(i+1)%8,d=4-k;
   if(k===2||k===3)for(const [from,to,s] of [[l,r,(start-d+28)%28],[r,l,start]]){
     if(v[from]>=d+2){const u=v.slice();u[from]-=d;u[to]+=d;out.push({v:u,s,i});}
   }
   start+=k;
 }
 if(hold&&out.length<28)out.push({v:v.slice(),s:"hold"});
 return out.filter(x=>clean(x.v));
}

const N=28;
const mod=x=>(x+N)%N;
const sumTo=(v,k)=>v.slice(0,k).reduce((a,b)=>a+b,0);
const id=(v,phase)=>key(v)+":"+phase;
function bits(v,phase){
 const w=v.map((n,i)=>String(i%2).repeat(n)).join("");
 return w.slice(mod(-phase))+w.slice(0,mod(-phase));
}
function build(start,hold){
 const initial={v:start,phase:0};
 const states=[initial], byId=new Map([[id(start,0),0]]), adj=[], path=[[]];
 for(let ptr=0;ptr<states.length;ptr++){
   const {v,phase}=states[ptr], before=bits(v,phase);
   adj[ptr]=edges(v,hold).map(({v:u,s,i})=>{
     // Keep a boundary not touched by the reversal fixed in laboratory coordinates.
     const j=s==="hold"?0:[0,1,2].find(j=>j!==i&&j!==(i+1)%8);
     const next=mod(phase+sumTo(v,j)-sumTo(u,j));
     const slot=s==="hold"?s:mod(phase+s);
     const after=before.split("");
     if(slot!=="hold")for(let k=0;k<4;k++)after[(slot+k)%N]=before[(slot+3-k)%N];
     if(after.join("")!==bits(u,next))throw Error("absolute-position replay disagrees");
     const label=id(u,next);
     if(!byId.has(label)){
       byId.set(label,states.length);states.push({v:u,phase:next});
       path.push(path[ptr].concat(slot));
     }
     return {to:byId.get(label),slot};
   });
 }
 const strings=states.map(({v,phase})=>bits(v,phase));
 const swap=states.map(({v,phase})=>byId.get(id(rot(v,4),mod(phase+sumTo(v,4)))));
 if(swap.some((x,i)=>x!==undefined&&(x===i||strings[x]!==strings[i])))throw Error("invalid swap");
 return {states,adj,path,strings,swap};
}
function project(w,origin,k){return (w+w).slice(origin,origin+k);}
function firstAmbiguities(graph,origin){
 const {strings,adj,path}=graph;
 // For each window size, find the earliest diagonal state with a fork
 // into two different lifts of the same reading. Until such a fork any
 // compatible pair must remain diagonal, so this also certifies uniqueness.
 const first=Array(N+1).fill(null);
 for(let i=0;i<adj.length;i++)for(let a=0;a<adj[i].length;a++)for(let b=0;b<a;b++){
   const A=adj[i][a], B=adj[i][b];
   if(A.to===B.to)continue;
   const x=strings[A.to], y=strings[B.to];
   let k=0;
   while(k<N&&x[(origin+k)%N]===y[(origin+k)%N])k++;
   for(let z=1;z<=k;z++)if(!first[z])
      first[z]={ticks:path[i].length+1,prefix:path[i],a:A.slot,b:B.slot,
                from:strings[i],endA:x,endB:y};
 }
 return first;
}
function roleWitness(g,origin,k){
 const {strings,adj,swap}=g, n=strings.length;
 const obs=strings.map(w=>project(w,origin,k));
 const seen=new Uint8Array(n*n);
 const q=[{a:0,b:0,prev:-1}];
 seen[0]=1;
 for(let i=0;i<q.length;i++){
   const {a,b}=q[i];
   if(swap[a]===b){
     const endA=g.states[a],endB=g.states[b],p=[],r=[];
     let t=i;
     while(q[t].prev>=0){p.push(q[t].sa);r.push(q[t].sb);t=q[t].prev;}
     p.reverse();r.reverse();
     let x=0,y=0;
     for(let tick=0;tick<p.length;tick++){
       x=adj[x].find(e=>e.slot===p[tick]).to;
       y=adj[y].find(e=>e.slot===r[tick]).to;
       if(project(strings[x],origin,k)!==project(strings[y],origin,k))
         throw Error("mismatched views in witness replay");
     }
     if(x!==a||y!==b||strings[a]!==strings[b])throw Error("swap replay mismatch");
     return {visited:q.length,witness:{ticks:p.length,p,r,endA,endB}};
   }
   for(const x of adj[a])for(const y of adj[b]){
     if(obs[x.to]!==obs[y.to])continue;
     const z=x.to*n+y.to;
     if(seen[z])continue;
     seen[z]=1; q.push({a:x.to,b:y.to,prev:i,sa:x.slot,sb:y.slot});
   }
 }
 return {visited:q.length,witness:null};
}
for(const [name,seed] of Object.entries(seeds))for(const hold of [true,false]){
 const g=build(seed,hold);
 const perOrigin=Array.from({length:N},(_,origin)=>firstAmbiguities(g,origin));
 const mins=perOrigin.map(first=>first.findIndex((x,i)=>i>0&&!x));
 if(mins.some(x=>x<1))throw Error("even full-rate complete view ambiguous");
 const last=perOrigin[0][mins[0]-1];
 const examples=[1,2,3,4,5,6,7,10,23,24,25].map(k=>({k,...roleWitness(g,0,k)}));
 console.log(JSON.stringify({name,hold,states:g.states.length,swaps:g.swap.filter(x=>x!==undefined).length,returns:g.states.filter(x=>key(x.v)===key(seed)).map(x=>x.phase).sort((a,b)=>a-b),exchangedReturns:g.states.filter(x=>key(x.v)===key(rot(seed,4))).map(x=>x.phase).sort((a,b)=>a-b),exchangeOffset:sumTo(seed,4),mins,last,examples}));
}
