"use strict";
{ // Six-run kink: mobility and matched-move persistence.

const cap=9;

function makeSeeds(n){
 const candidates=[];
 for(let a=2;a<=5;a++)for(let g=2;g<=5;g++)for(let b=2;b<=5;b++){
   if(a+g+b>cap)continue;
   const v5=n-36+11-a-b, zeros=25-g, mid=Math.floor(zeros/2);
   for(const shift of [-2,0,2])candidates.push({shape:[a,g,b],shift,
      v:[mid+shift,a,g,b,zeros-mid-shift,v5]});
 }
 if(candidates.length!==60)throw Error("unexpected shape count");
 return candidates;
}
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
function check(v,L){
 const key=e=>e.slot+":"+String(e.u);
 const a=edges(v,L).map(key).sort(), b=literalEdges(v,L).map(key).sort();
 if(String(a)!==String(b))throw Error("literal reversal cross-check failed "+v+" "+L+" "+a+" vs "+b);
}
const cache=new Map();
function get(v,L){
 const code={4:0,5:1,slide:2,single:3}[L];
 const k=packed(v)*8+code;
 if(!cache.has(k)){
   const len=L===4?4:5;
   let E=edges(v,len);
   if(L==="slide"||L==="single"){
      const w=LIT(v), ring=w+w;
      E=E.filter(({slot})=>{
        const segment=ring.slice(slot,slot+5);
        const allow=["00110","01100","11001","10011"].includes(segment);
        return L==="slide"?allow:!allow;
      });
   }
   cache.set(k,E);
 }
 return cache.get(k);
}
function moved(v,seed){return Math.abs(v[0]-seed[0])>=2&&v[1]===seed[1]&&v[2]===seed[2]&&v[3]===seed[3];}
function reach(seed,lengths){
 const q=[{v:seed,path:[]}],seen=new Set([packed(seed)]);let w=null;
 for(let i=0;i<q.length;i++){
   const {v,path}=q[i];
   for(const L of lengths)for(const e of get(v,L)){
     if(width(e.u)>cap)continue;
     const p=packed(e.u);
     if(seen.has(p))continue;
     seen.add(p);
     const next=path.concat(e);q.push({v:e.u,path:next});
     if(!w&&moved(e.u,seed))w=next;
   }
 }
 return {states:q.length,witness:w};
}
function simulate(seed,f5,attraction,family=5){
 const scores=v=>attraction?v.filter(k=>k<=3).length:0;
 let mass=new Map();mass.set(packed(seed),{v:seed,free:1,hit:0});
 for(let t=0;t<24;t++){
    const next=new Map();
    for(const {v,free,hit} of mass.values()){
       const eligible=[];
       if(f5<1)eligible.push([get(v,4),1-f5]);
       if(f5>0)eligible.push([get(v,family),f5]);
       const types=eligible.filter(r=>r[0].length>0);
       const norm=types.reduce((a,[e,p])=>a+p,0);
       const combined=[];
       if(!norm)combined.push({u:v,p:1});
       else for(const [es,f] of types){
         const old=scores(v), ws=es.map(e=>2**Math.min(0,scores(e.u)-old));
         const Z=ws.reduce((a,b)=>a+b,0);
         for(let i=0;i<es.length;i++)combined.push({u:es[i].u,p:f/norm*ws[i]/Z});
       }
       for(const {u,p} of combined){
         if(width(u)>cap)continue;
         const k=packed(u);let r=next.get(k);
         if(!r){r={v:u,free:0,hit:0};next.set(k,r);}
         if(moved(u,seed))r.hit+=(free+hit)*p;else{r.free+=free*p;r.hit+=hit*p;}
       }
    }
    mass=next;
 }
 const stay=[...mass.values()].reduce((a,x)=>a+x.free+x.hit,0);
 const joint=[...mass.values()].reduce((a,x)=>a+x.hit,0);
 if(joint>stay+1e-12||stay>1+1e-12)throw Error("invalid probability mass");
 return {stay,joint};
}


function mod(i,n){return (i%n+n)%n;}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const r=a%b;a=b;b=r;}return a;}
function shift(v,e){
 const n=sums(v);let a=0,b=0;
 for(let j=0;j<6;j++){
   if(mod(a-e.slot,n)>e.L)return a-b;
   a+=v[j];b+=e.u[j];
 }
 throw Error("unchanged wall required");
}
function orbit(seed,lengths){
 const n=sums(seed), ids=new Map([[packed(seed),0]]), q=[seed];
 let step=n, firstNonzero=null;
 for(const v of q){
   const p=ids.get(packed(v));
   for(const L of lengths)for(const e of get(v,L)){
     if(width(e.u)>cap)continue;
     const k=packed(e.u), ph=mod(p+shift(v,e),n);
     if(!ids.has(k)){ids.set(k,ph);q.push(e.u);}
     const d=mod(ph-ids.get(k),n);
     if(d&&!firstNonzero)firstNonzero=d;
     step=gcd(step,d);
   }
 }
 return {states:q.length,phaseCount:n/step,step,firstNonzero};
}
const families={four:[],slide:[.25,"slide"],all:[.25,5]};
for(const n of [35,36,37,38,39,40,41,42,43,44,45]){
 const seeds=makeSeeds(n).filter(r=>r.shift===0);
 const rows=[];
 for(const {v,shape} of seeds){
   const rates={};
   for(const [name,p] of Object.entries(families)){
      const family=p[1], f=p[0]||0, lengths=family?[4,family]:[4];
      const reachability=reach(v,lengths);
      rates[name]={...simulate(v,f,true,family),canMove:!!reachability.witness,
          orbit:orbit(v,lengths)};
   }
   rows.push({v,shape,rates});
 }
 console.log(JSON.stringify({n,rows}));
}

const sample=makeSeeds(36).find(r=>String(r.shape)==="2,2,5"&&r.shift===0).v;
console.log(JSON.stringify({samePrimeDifferentPlacement:[0,4,5].map(i=>{
 const v=sample.map((l,j)=>l+Number(i===j));
 return {v,transport:!!reach(v,[4,5]).witness,orbit:orbit(v,[4,5])};
})}));

}
{ // Eight-run encounters: exact absolute return phases.
// Exact fixed-window experiment. No dependencies.

const seeds={near:[10,2,2,3,3,4,2,2],far:[7,2,2,3,6,4,2,2]};
const key=v=>v.join(",");
const rot=(v,k)=>v.slice(k).concat(v.slice(0,k));
const width=(v,i)=>v[i]+v[(i+1)%8]+v[(i+2)%8];
const clean=v=>width(v,1)<=9&&width(v,5)<=9&&width(v,3)>9&&width(v,7)>9;
function edges(v,hold=false){
 const out=[];let start=0;
 for(let i=0;i<8;i++){
   const k=v[i],l=(i+7)%8,r=(i+1)%8,d=4-k;
   if(k===2||k===3)for(const [from,to,s] of [[l,r,(start-d+N)%N],[r,l,start]]){
     if(v[from]>=d+2){const u=v.slice();u[from]-=d;u[to]+=d;out.push({v:u,s,i});}
   }
   start+=k;
 }
 if(hold&&out.length<N)out.push({v:v.slice(),s:"hold"});
 return out.filter(x=>clean(x.v));
}

let N=28;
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

function gcd(a,b){while(b){const d=a%b;a=b;b=d;}return a;}
for(N=27;N<=45;N++)for(const [name,seed] of Object.entries(seeds)){
 const v=seed.slice();v[0]+=N-28;
 const graph=build(v,false);
 const returns=graph.states.filter(x=>key(x.v)===key(v)).map(x=>x.phase).sort((a,b)=>a-b);
 const step=returns.reduce(gcd,N);
 if(returns.length!==N/step)throw Error("bad phase orbit");
 console.log(JSON.stringify({n:N,name,states:graph.states.length,step,returns,absoluteSwap:graph.swap.some(x=>x!==undefined)}));
}

}
