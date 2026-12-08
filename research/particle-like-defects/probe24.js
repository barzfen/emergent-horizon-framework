"use strict";
// Unconditional survival by finite-state propagation; then sample motion conditional on survival.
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


const H=24, TRIALS=8000, N0=36;
const seeds=makeSeeds(N0).filter(x=>x.shift===0&&x.shape[0]<=x.shape[2]);
const inside=v=>String(v.slice(1,4));
const mod=(x,n)=>(x%n+n)%n;
function rand(seed){
 let x=seed|0;
 return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;};
}
function delta(v,e){
 if(!e.L)return [0,0,0];
 let a=0,b=0;const n=sums(v);
 for(let j=0;j<6;j++){
   if(mod(a-e.slot,n)>e.L){
      const d=a-b;return [d+e.u[0]-v[0],d-(e.u[5]-v[5]),d];
   }
   a+=v[j];b+=e.u[j];
 }
 throw Error("no unchanged exterior wall");
}
const score=v=>v.filter(x=>x<=3).length;
function step(v,fn){
 const g=v.map(x=>Math.max(0,x-3)), Z=g.reduce((a,b)=>a+b);
 for(let i=0;i<6;i++)if(g[i]){
    const u=v.slice();u[i]++;
    if(width(u)>cap)continue;
    const G=g[i]/Z, a=get(u,4), b=get(u,"both"), old=score(u);
    for(const [es,f] of [[a,b.length?.75:1],[b,a.length?.25:1]]){
       if(!es.length)continue;
       const w=es.map(e=>2**Math.min(0,score(e.u)-old)), S=w.reduce((a,b)=>a+b);
       let j=0;
       for(const e of es){
          const P=G*f*w[j++]/S;
          if(width(e.u)<=cap)fn(e,P,i,u);
       }
    }
    if(!a.length&&!b.length)fn({u,L:0,slot:0},G,i,u);
 }
}
function world(h){
 const memo=Array.from({length:h},()=>new Map());
 const sampleMemo=Array.from({length:h},()=>new Map());
 function live(v,t){
    if(t===h)return 1;
    const m=memo[t], k=packed(v);
    if(m.has(k))return m.get(k);
    let s=0;step(v,(e,p)=>{s+=p*live(e.u,t+1);});
    m.set(k,s);return s;
 }
 function conditioned(v,t){
    const m=sampleMemo[t], k=packed(v);
    if(m.has(k))return m.get(k);
    let total=0;const list=[];
    step(v,(e,p,i,u)=>{
       const w=p*live(e.u,t+1);
       if(!w)return;
       total+=w;list.push({e,c:total,i,d:delta(u,e)});
    });
    if(Math.abs(total-live(v,t))>1e-12)throw Error("bad conditional mass");
    m.set(k,{total,list});return {total,list};
 }
 return {live,conditioned};
}
const short=world(4), long=world(H);
function analyse(seed,code){
 const R=rand(code), B=rand(code^0x31f0076);
 const ref0=seed[5], start=seed[0];
 const count={shape:0,mover:0,refBack:0,refStill:0,onlyRef:0,ever:0,pureGap:0};
 let example=null;
 for(let q=0;q<TRIALS;q++){
   const sites=Array.from({length:N0},(_,i)=>i);
   let v=seed,ph=0,K=0,A=0,P=0,sameEver=true,moved=false;const track=q<500&&example===null?[]:null;
   function unchanged(){
      if(v[5]!==ref0)return false;
      for(let j=0;j<ref0;j++)if(sites[mod(ph-ref0+j,sites.length)]!==N0-ref0+j)return false;
      return true;
   }
   for(let t=0;t<H;t++){
      const {total,list}=long.conditioned(v,t), f=total*R(), option=list.find(e=>e.c>f);
      if(!option)throw Error("empty survivor step");
      const {e,i,d}=option, n=sites.length;
      const offset=2+Math.floor(B()*(v[i]-3)), ip=mod(ph+v.slice(0,i).reduce((a,b)=>a+b,0)+offset,n);
      sites.splice(ip,0,n);if(ip<=ph)ph++;
      const slot=mod(ph+e.slot,n+1);
      ph=mod(ph+d[2],n+1);v=e.u;K+=d[0];A+=d[1];P+=d[2];
      sameEver=sameEver&&i!==5&&unchanged();
      const actual=sites[(ph+v[0])%sites.length];
      if(Math.abs(K)>=2&&actual!==start&&inside(v)===inside(seed))moved=true;
      if(track)track.push({v,ph,ip,slot,L:e.L,i,K,P,start:actual,ref:unchanged()});
   }
   if(moved)count.ever++;
   if(inside(v)!==inside(seed))continue;
   count.shape++;
   const actual=sites[(ph+v[0])%sites.length];
   if(K===0&&Math.abs(P)>=2)count.pureGap++;
   if(actual===start&&!unchanged())count.onlyRef++;
   if(Math.abs(K)<2||actual===start)continue;
   count.mover++;
   if(unchanged()){
     count.refBack++;
     if(track)example=track;
   }
   if(sameEver)count.refStill++;
 }
 return {count,example};
}
function validate(seed,example){
 let v=seed,ph=0,sites=Array.from({length:N0},(_,i)=>i);
 const word=(u,p)=>{const s=LIT(u),i=mod(-p,s.length);return s.slice(i)+s.slice(0,i);};
 for(const row of example){
   const s=word(v,ph),u=s.slice(0,row.ip)+String(row.i%2)+s.slice(row.ip),n=u.length,a=[...u];
   for(let j=0;j<row.L;j++)a[mod(row.slot+j,n)]=u[mod(row.slot+row.L-1-j,n)];
   if(v[row.i]<4||width(v)+Number(row.i>=1&&row.i<=3)>cap||
      a.join("")!==word(row.v,row.ph)||width(row.v)>cap)throw Error("literal path mismatch");
   sites.splice(row.ip,0,sites.length);
   v=row.v;ph=row.ph;
   const back=v[5]===seed[5]&&Array.from({length:v[5]},(_,j)=>sites[mod(ph-v[5]+j,sites.length)])
       .every((k,j)=>k===N0-seed[5]+j);
   if(sites[(ph+v[0])%sites.length]!==row.start||back!==row.ref)throw Error("site ancestry mismatch");
 }
}
const screen=seeds.map(({v,shape})=>{
 const [a,g,b]=shape;return {v,shape,width:width(v),forecast:short.live([12,a,g,b,12,6],0)};
}).sort((a,b)=>b.forecast-a.forecast);
for(const [j,row] of screen.entries()){
 const s=long.live(row.v,0);
 if(!s)throw Error("no survival");
 const test=analyse(row.v,1777771+7373*j);
 if(test.example)validate(row.v,test.example);
 console.log(JSON.stringify({...row,s,trials:TRIALS,...test}));
}
