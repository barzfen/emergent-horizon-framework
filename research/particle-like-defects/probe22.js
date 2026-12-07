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


const H=36;
const S23=[11,2,3,3,11,6], S32=[11,3,2,3,12,5];
const controls=[S23,S32,[11,2,3,3,12,5],[11,3,2,3,11,6]];
const shape=v=>v.slice(1,4).join(",");
const score=v=>v.filter(x=>x<=3).length;
function each(v,mix,emit){
 const g=v.map(x=>Math.max(0,x-3)), sum=g.reduce((a,b)=>a+b,0);
 for(let i=0;i<6;i++)if(g[i]){
   const u=v.slice();u[i]++;
   const G=g[i]/sum;
   if(width(u)>cap){emit(u,G,"insertion",i,null);continue;}
   const four=get(u,4), five=mix?get(u,"both"):[];
   if(!four.length&&!five.length){emit(u,G,"hold",i,null);continue;}
   const old=score(u);
   function share(es,budget){
     const probs=es.map(e=>2**Math.min(0,score(e.u)-old));
     const total=probs.reduce((a,b)=>a+b,0);
     let j=0;
     for(const e of es){
       let label="four";
       if(e.L===5){
          const w=LIT(u);const sub=(w+w).slice(e.slot,e.slot+5);
          label=["00110","01100","11001","10011"].includes(sub)?"slide":"flip";
       }
       emit(e.u,G*budget*probs[j++]/total,label,i,e.slot);
     }
   }
   if(four.length)share(four,five.length?.75:1);
   if(five.length)share(five,four.length?.25:1);
 }
}
const world=[false,true].map(mix=>{
 const mem=Array.from({length:H},()=>new Map());
 function survive(v,t){
    if(width(v)>cap)return 0;
    if(t===H)return 1;
    const k=packed(v), m=mem[t];
    if(m.has(k))return m.get(k);
    let result=0;
    each(v,mix,(u,p)=>{result+=p*survive(u,t+1);});
    m.set(k,result);
    return result;
 }
 return survive;
});
function push(start,mix){
 let live=new Map([[packed(start),{v:start,p:1}]]);const checkpoints={};
 for(let t=0;t<=H;t++){
   if([0,1,2,4,8,16,24,36].includes(t)){
      let fourAfter=0,bothAfter=0,p=0;
      for(const x of live.values()){
        p+=x.p;
        fourAfter+=x.p*world[0](x.v,t);
        bothAfter+=x.p*world[1](x.v,t);
      }
      checkpoints[t]={p,fourAfter,bothAfter};
   }
   if(t===H)break;
   const next=new Map();
   for(const x of live.values())each(x.v,mix,(v,w)=>{
       if(width(v)>cap)return;
       const k=packed(v);const y=next.get(k);
       if(y)y.p+=x.p*w;else next.set(k,{v,p:x.p*w});
   });
   live=next;
 }
 return checkpoints;
}
function forks(seed,mix){
 const by=new Map();
 each(seed,mix,(v,p,label)=>{
   const id=label+":"+shape(v);
   if(!by.has(id))by.set(id,{label,shape:shape(v),w:width(v),p:0,F:0,M:0});
   const x=by.get(id);
   x.p+=p;x.F+=p*world[0](v,1);x.M+=p*world[1](v,1);
 });
 return [...by.values()];
}
for(const seed of controls){
 for(const L of [4,5])check(seed,L);
 const four=world[0](seed,0),both=world[1](seed,0),first=[forks(seed,false),forks(seed,true)];
 const only=seed===S23||seed===S32;
 const curves=only?[push(seed,false),push(seed,true)]:null;
 const sum=(rows,k)=>rows.reduce((a,x)=>a+x[k],0);
 if(Math.abs(sum(first[0],"F")-four)>1e-12||Math.abs(sum(first[1],"M")-both)>1e-12)
   throw Error("first-step decomposition did not sum");
 if(curves&&(Math.abs(curves[0][36].p-four)>1e-12||Math.abs(curves[1][36].p-both)>1e-12))
   throw Error("forward and backward probabilities disagree");
 console.log(JSON.stringify({seed,four,both,first,curves}));
}
