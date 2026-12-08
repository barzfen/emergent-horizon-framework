// Exact two-window experiment. No dependencies.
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

const FULL=(1<<N)-1;
function mask(positions){return positions.reduce((m,j)=>m|(1<<mod(j)),0);}
function interval(start,len){return mask(Array.from({length:len},(_,j)=>start+j));}
function count(x){let n=0;while(x){x&=x-1;n++;}return n;}
function differences(graph){
 const {strings,adj,path}=graph, bits=strings.map(w=>[...w].reduce((m,v,i)=>m|(Number(v)<<i),0));
 const out=new Map();
 for(let i=0;i<adj.length;i++)for(let a=0;a<adj[i].length;a++)for(let b=0;b<a;b++){
   const x=adj[i][a],y=adj[i][b];
   if(x.to===y.to)continue;
   const d=bits[x.to]^bits[y.to];
   if(d===0)throw Error("complete one-step observation cannot distinguish a fork");
   if(!out.has(d))out.set(d,{prefix:path[i],a:x.slot,b:y.slot,
     before:strings[i],endA:strings[x.to],endB:strings[y.to]});
 }
 return out;
}
function reduce(d){
 const rows=[...d.keys()].sort((a,b)=>count(a)-count(b)||a-b);
 const keep=[];
 for(const x of rows)if(!keep.some(y=>(x&y)===y))keep.push(x);
 return keep;
}
function best(constraints){
 const layouts=new Map();
 function add(c,parts){if(!layouts.has(c))layouts.set(c,parts);}
 add(FULL,[[0,N]]);
 for(let start=0;start<N;start++)for(let len=1;len<N;len++){
   add(interval(start,len),[[start,len]]);
   for(let gap=1;len+gap<=N-2;gap++)for(let l2=1;len+gap+l2<N;l2++){
     const second=mod(start+len+gap);
     add(interval(start,len)|interval(second,l2),[[start,len],[second,l2]]);
   }
 }
 if(layouts.size!==1+N*(N-1)+2*(N*(N-1)*(N-2)*(N-3)/24))
   throw Error("layout enumeration count mismatch");
 let min=N, optimal=[], equal=N, opposite=N, one=N, example=null;
 for(const [c,parts] of layouts){
   if(constraints.some(x=>!(x&c)))continue;
   const n=count(c);
   if(n<min){min=n;optimal=[];example=parts;}
   if(n===min)optimal.push(parts);
   if(parts.length===1)one=Math.min(one,n);
   else if(parts[0][1]===parts[1][1]){
     equal=Math.min(equal,n);
     if(Math.abs(parts[0][0]-parts[1][0])===N/2)opposite=Math.min(opposite,n);
   }
 }
 return {min,nOptimal:optimal.length,example,equal,opposite,one,optimal};
}
const groups={attempts:new Map(),successful:new Map()};
for(const [name,seed] of Object.entries(seeds))for(const hold of [true,false]){
 const graph=build(seed,hold), forks=differences(graph), constraint=reduce(forks);
 const result=best(constraint);
 const {optimal,...shown}=result;
 const group=groups[hold?"attempts":"successful"];
 for(const [d,w] of forks)if(!group.has(d))group.set(d,{name,...w});
 console.log(JSON.stringify({name,hold,states:graph.states.length,forks:forks.size,constraints:constraint.length,...shown}));
}
for(const [clock,group] of Object.entries(groups)){
 const constraint=reduce(group);
 const result=best(constraint), {optimal,...shown}=result;
 const [first,second]=result.example;
 const cover=interval(...first)|interval(...second);
 const caught=constraint.filter(x=>!(x&interval(...first)));
 if(!caught.length||caught.some(x=>!(x&cover)))throw Error("second window does not repair first");
 const witness=group.get(caught[0]);
 const observed=[...witness.endA].reduce((d,c,j)=>d|(c!==witness.endB[j]?1<<j:0),0);
 if(observed!==caught[0])throw Error("readout witness disagrees");
 
 let arbitraryAttempt=null, relocation=null;
 if(clock==="attempts"){
   // In the order that advances +3 sites, these are gaps of one or two steps.
   const d36=new Set(Array.from({length:N},(_,i)=>[mask([i,i+3]),mask([i,i+6])]).flat());
   if(d36.size!==constraint.length||constraint.some(x=>!d36.has(x)))
     throw Error("unexpected attempted-clock difference basis");
   const hidden=Array.from({length:Math.floor(N/3)},(_,i)=>mod(9*i));
   if(constraint.some(x=>!(x&(FULL^mask(hidden)))))throw Error("sparse layout failed");
   arbitraryAttempt={hidden,observed:N-hidden.length};
   const good=interval(0,11)|interval(14,11), bad=interval(0,11)|interval(13,11);
   if(constraint.some(x=>!(x&good))||!constraint.some(x=>!(x&bad)))
     throw Error("relocation comparison failed");
   const near=build(seeds.near,true);
   const blindPair=mask([24,27]);
   const example=differences(near).get(blindPair);
   if(!example||!(good&blindPair)||(bad&blindPair))throw Error("relocation witness failed");
   relocation={good:[[0,11],[14,11]],bad:[[0,11],[13,11]],blindPair:[24,27],example};
 }
 console.log(JSON.stringify({clock,forks:group.size,constraints:constraint.length,...shown,witness,arbitraryAttempt,relocation,optimal:optimal.slice(0,12)}));
}
