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

for(const n of [36,48])for(const {v,shape,shift} of makeSeeds(n)){
 for(const L of [4,5])check(v,L);
 const all=get(v,5), restricted=[...get(v,"slide"),...get(v,"single")];
 if(all.length!==restricted.length)throw Error("partition failed");
 const old=reach(v,[4]), broad=reach(v,[4,5]), slide=reach(v,[4,"slide"]), single=reach(v,[4,"single"]);
 const runs=[];
 for(const attraction of [true,false])runs.push({attraction,rates:{
    base:simulate(v,0,attraction), broad:simulate(v,.25,attraction),
    slide:simulate(v,.25,attraction,"slide"), single:simulate(v,.25,attraction,"single")
 }});
 console.log(JSON.stringify({n,v,shape,shift,old,broad,slide,single,runs}));
}
