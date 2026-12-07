// Exact observation tests for Probe 10. No dependencies.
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
     if(v[from]>=d+2){const u=v.slice();u[from]-=d;u[to]+=d;out.push({v:u,s});}
   }
   start+=k;
 }
 if(hold&&out.length<28)out.push({v:v.slice(),s:"hold"});
 return out.filter(x=>clean(x.v));
}
function literal(v){return v.map((n,i)=>String(i%2).repeat(n)).join("");}
function literalProjection(w,mirror){
 let options=[];for(let i=0;i<w.length;i++){
   options.push(w.slice(i)+w.slice(0,i));
   if(mirror)options.push(options[options.length-1].split("").reverse().join(""));
 }
 return options.sort()[0];
}
function replay(seed,path){
 let v=seed, states=[v];
 for(const slot of path){
    const row=edges(v,true).find(e=>e.s===slot);
    if(!row)throw Error("illegal witness move");
    if(slot!=="hold"){
      const w=literal(v), u=w.split("");
      for(let i=0;i<4;i++)u[(slot+i)%28]=w[(slot+3-i)%28];
      if(literalProjection(u.join(""),false)!==literalProjection(literal(row.v),false))
         throw Error("run and literal reversals disagree");
    }
    v=row.v;states.push(v);
 }
 return states;
}

function histogram(bits,k){
 const ring=bits+bits;
 return [...bits].map((_,i)=>ring.slice(i,i+k)).sort().join("|");
}
function build(seed,hold){
 const states=[seed], ids=new Map([[key(seed),0]]), adj=[];
 for(let i=0;i<states.length;i++){
   adj[i]=edges(states[i],hold).map(({v,s})=>{
     const label=key(v);
     if(!ids.has(label)){ids.set(label,states.length);states.push(v);}
     // Check every legal clean edge against a literal cyclic reversal.
     const a=literal(states[i]), b=a.split("");
     if(s!=="hold")for(let j=0;j<4;j++)b[(s+j)%28]=a[(s+3-j)%28];
     if(literalProjection(b.join(""),false)!==literalProjection(literal(v),false))
        throw Error("run transition does not match literal reversal");
     return {to:ids.get(label),path:[s]};
   });
 }
 return {states,adj};
}
function strideEdges(adj,stride){
 return adj.map((_,start)=>{
   let frontier=new Map([[start,[]]]);
   for(let t=0;t<stride;t++){
     const next=new Map();
     for(const [v,p] of frontier)for(const {to,path} of adj[v])
       if(!next.has(to))next.set(to,p.concat(path));
     frontier=next;
   }
   return [...frontier].map(([to,path])=>({to,path}));
 });
}
function inspect(seed,graph,stride,observe){
 const {states,adj}=graph, steps=strideEdges(adj,stride), n=states.length;
 const obs=states.map(v=>observe(literal(v)));
 const swaps=states.map(v=>key(rot(v,4)));
 const keys=states.map(key);
 const q=[{a:0,b:0,p:[],r:[]}], seen=new Set([0]);
 let first=null, swap=null;
 for(let i=0;i<q.length;i++){
   const x=q[i];
   if(x.a!==x.b){
     if(!first)first=x;
     if(!swap&&swaps[x.a]===keys[x.b])swap=x;
   }
   for(const a of steps[x.a])for(const b of steps[x.b]){
     if(obs[a.to]!==obs[b.to])continue;
     const k=a.to*n+b.to;
     if(seen.has(k))continue;
     seen.add(k);
     q.push({a:a.to,b:b.to,p:x.p.concat(a.path),r:x.r.concat(b.path)});
   }
 }
 function validate(x){
   if(!x)return null;
   const as=replay(seed,x.p), bs=replay(seed,x.r);
   if(as.some((a,i)=>i%stride===0 && observe(literal(a))!==observe(literal(bs[i]))))
     throw Error("witness has a distinguishable sampled frame");
   if(key(as.at(-1))!==keys[x.a]||key(bs.at(-1))!==keys[x.b])
     throw Error("witness replay ended elsewhere");
   return {ticks:x.p.length,a:x.p,b:x.r,endA:states[x.a],endB:states[x.b]};
 }
 return {visited:seen.size,first:validate(first),swap:validate(swap)};
}
for(const [name,seed] of Object.entries(seeds))for(const hold of [true,false]){
 const graph=build(seed,hold);
 const widths=Array.from({length:28},(_,i)=>inspect(seed,graph,1,w=>histogram(w,i+1)));
 const min=widths.findIndex(x=>!x.first)+1;
 const noSwap=widths.findIndex(x=>!x.swap)+1;
 if(graph.states.some(v=>key(v)===key(rot(v,4))))throw Error('role-symmetric lifted state');
 if(!min||!noSwap)throw Error("whole-ring positive control failed");
 if(widths.slice(min-1).some(x=>x.first)||widths.slice(noSwap-1).some(x=>x.swap))
    throw Error("histogram nesting violated");
 const parity=new Map([[0,0]]), queue=[0];
 let bipartite=true;
 for(let i=0;i<queue.length;i++)for(const {to} of graph.adj[queue[i]]){
   if(to===queue[i])continue; // measure parity of successful flips, not attempts
   const opposite=1-parity.get(queue[i]);
   if(!parity.has(to)){parity.set(to,opposite);queue.push(to);}
   if(parity.get(to)!==opposite)bipartite=false;
 }
 const index=new Map(graph.states.map((v,i)=>[key(v),i]));
 const swapParity=[...new Set(graph.states.map((v,i)=>parity.get(i)^parity.get(index.get(key(rot(v,4))))))];
 if(graph.states.some(v=>!index.has(key(rot(v,4)))))throw Error("swap leaves component");
 for(const v of graph.states)for(const k of [2,6])
   if(clean(rot(v,k)))throw Error("non-role rotation survived clean filter");
 const cadence=Array.from({length:13},(_,i)=>i+1).map(s=>inspect(seed,graph,s,w=>literalProjection(w,false)));
 if(cadence[0].visited!==graph.states.length)throw Error("Probe 09 baseline mismatch");
 const joint=[2,3].map(stride=>{
    const rows=Array.from({length:28},(_,i)=>inspect(seed,graph,stride,w=>histogram(w,i+1)));
    const threshold=rows.findIndex(x=>!x.first);
    return {stride,min:threshold<0?null:threshold+1};
 });
 console.log(JSON.stringify({joint,bipartite,swapParity:bipartite?swapParity:null,name,hold,states:graph.states.length,min,noSwap,
    lastAmbiguous:widths[min-2],lastSwap:widths[noSwap-2],cadence}));
}
