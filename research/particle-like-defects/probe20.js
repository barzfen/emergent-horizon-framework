"use strict";
const cap=9;

function makeSeeds(n){
 const candidates=[];
 for(let a=2;a<=5;a++)for(let g=2;g<=5;g++)for(let b=2;b<=5;b++){
   if(a+g+b>cap)continue;
   const v5=11-a-b, zeros=n-11-g, mid=Math.floor(zeros/2);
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
 const code={4:0,5:1,slide:2,flip:3,both:4}[L];
 const k=packed(v)*8+code;
 if(!cache.has(k)){
   const len=L===4?4:5;
   let E=edges(v,len);
   if(L==="slide"||L==="flip"||L==="both"){
      const w=LIT(v), ring=w+w;
      E=E.filter(({slot})=>{
        const segment=ring.slice(slot,slot+5);
        const slide=["00110","01100","11001","10011"].includes(segment);
        const flip=["01111","11110","10000","00001"].includes(segment);
        return L==="both"?(slide||flip):L==="slide"?slide:flip;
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



function offsetMove(v,e){
 const n=sums(v);let a=0,b=0;
 for(let j=0;j<6;j++){
   if((a-e.slot+n)%n>e.L)return a-b;
   a+=v[j];b+=e.u[j];
 }
 throw Error("no fixed wall outside reversal");
}
function absoluteReach(seed,lengths){
 const n=sums(seed), q=[{v:seed,ph:0,path:[]}];
 const seen=new Set([packed(seed)*128]);let kinkMoves=null, restoredBackground=null;
 for(const {v,ph,path} of q)for(const L of lengths)for(const e of get(v,L)){
   const u=e.u;
   if(width(u)>cap)continue;
   const p=(ph+offsetMove(v,e)+n)%n,k=packed(u)*128+p;
   if(seen.has(k))continue;seen.add(k);
   const next=path.concat(e);
   q.push({v:u,ph:p,path:next});
   const d=(p+u[0]-seed[0]+n)%n;
   if(Math.min(d,n-d)<2||String(u.slice(1,4))!==String(seed.slice(1,4)))continue;
   if(!kinkMoves)kinkMoves={path:next,phase:p};
   if(p===0&&u[5]===seed[5]&&!restoredBackground)restoredBackground={path:next,phase:p};
 }
 return {count:seen.size,kinkMoves,restoredBackground};
}

function anchoredReach(seed,lengths){
 const n=sums(seed), q=[{v:seed,path:[]}], seen=new Set([packed(seed)]);
 for(const {v,path} of q)for(const L of lengths)for(const e of get(v,L)){
    if(width(e.u)>cap||e.u[5]!==v[5])continue;
    let a=0,b=0,keep=false;
    for(let j=0;j<6;j++){
      if((a-e.slot+n)%n>e.L){keep=a===b;break;}
      a+=v[j];b+=e.u[j];
    }
    if(!keep)continue;
    const k=packed(e.u);if(seen.has(k))continue;seen.add(k);
    const next=path.concat(e);if(moved(e.u,seed))return next;
    q.push({v:e.u,path:next});
 }
 return null;
}

function verifyPhysical(v,path){
 const n=sums(v), mod=x=>(x+n)%n, word=(q,p)=>{const w=LIT(q),k=mod(-p);return w.slice(k)+w.slice(0,k);};
 let ph=0;
 for(const e of path){
   const bits=word(v,ph), a=[...bits], j=mod(ph+e.slot), p=mod(ph+offsetMove(v,e));
   for(let l=0;l<e.L;l++)a[(j+l)%n]=bits[(j+e.L-1-l)%n];
   if(a.join("")!==word(e.u,p)||width(e.u)>cap)throw Error("fixed-site replay mismatch");
   v=e.u;ph=p;
 }
 return {v,ph};
}
for(const n of [36,48])for(const {v,shape,shift} of makeSeeds(n)){
 if(shift===0)for(const L of [4,5])check(v,L);
 const modes={base:[0,5],slide:[.25,"slide"],flip:[.25,"flip"],
  both:[.25,"both"],rare:[.05,"both"],broad:[.25,5]};
 const reachability={};
 for(const [name,lengths] of Object.entries({base:[4],slide:[4,"slide"],flip:[4,"flip"],both:[4,"both"],broad:[4,5]}))
   reachability[name]=reach(v,lengths);
 const rates={};
 for(const [name,[freq,family]] of Object.entries(modes))rates[name]=simulate(v,freq,true,family);
 
 const fixed={};
 for(const [name,lengths] of Object.entries({base:[4],slide:[4,"slide"],both:[4,"both"],broad:[4,5]}))
   fixed[name]=!!anchoredReach(v,lengths);
 const restored=!reachability.slide.witness?absoluteReach(v,[4,"both"]).restoredBackground:null;
 if(restored){
   const e=verifyPhysical(v,restored.path);
   if(e.ph!==0||e.v[5]!==v[5]||!moved(e.v,v))throw Error("bad restored-background witness");
 }
 console.log(JSON.stringify({n,v,shape,shift,reachability,rates,fixed,restored}));
}
