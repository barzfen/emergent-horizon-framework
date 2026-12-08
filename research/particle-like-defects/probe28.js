"use strict";
// Probe 28: independent per-edge / per-slot Poisson rates, using Probe 27 moves.
function sums(v){return v.reduce((a,b)=>a+b,0);}

const LIT=v=>v.map((k,i)=>String(i%2).repeat(k)).join("");
function edges(v,L){
 const out=[], n=sums(v);
 let start=0;
 for(let j=0;j<v.length;j++){
   const l=(j+v.length-1)%v.length,r=(j+1)%v.length,k=v[j],d=L-k;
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
 for(let j=0;j<v.length-1;j++){acc+=v[j];B.push(acc);}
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
   if(count!==v.length||single)continue;
   const j=B.findIndex(z=>(z-slot+n)%n>L);
   if(j<0)throw Error("cannot find unchanged wall");
   const u=Array(v.length).fill(0);let at=j;
   for(let t=0;t<n;t++){
       const k=(B[j]+t)%n;
       if(t&&a[k]!==a[(k+n-1)%n])at=(at+1)%v.length;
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
 const k=String(v)+':'+code;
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





const H=8,N=80000,cap=9;
const P=v=>v[1]+v[2]+v[3], D=v=>v[5]+v[6]+v[7];
const rw=v=>v.filter(x=>x<=3).length;
const rand=seed=>()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;};
const memo=new Map();
// Interventions suppress only transfers across run 4; other propagation is still allowed.
function kernel(v,blocked){
  const key=String(v)+":"+Number(blocked);
  if(memo.has(key))return memo.get(key);
  let rate=0;
  const es=[];
  const add=(u,q,bridge=false)=>{rate+=q;es.push({u,q,c:rate,bridge});};
  for(const [L,f] of [[4,.75/5],["both",.25/5]]){
    for(const e of get(v,L)){
      const bridge=e.u[3]!==v[3]&&e.u[5]!==v[5];
      if(blocked&&bridge)continue;
      add(e.u,f*2**Math.min(0,rw(e.u)-rw(v)),bridge);
    }
  }
  v.forEach((x,i)=>{
    if(x>3){const u=v.slice();u[i]++;add(u,(x-3)/20);}
  });
  const out={rate,es};
  memo.set(key,out);
  return out;
}
const hazard=(v,blocked)=>kernel(v,blocked).es.reduce((a,e)=>a+(D(e.u)<=cap?e.q:0),0);
function exact(v,blocked){
  const h=hazard(v,blocked);
  const curvature=kernel(v,blocked).es.reduce((a,e)=>a+e.q*((D(e.u)<=cap?0:hazard(e.u,blocked))-h),0);
  const onBridge=kernel(v,blocked).es.reduce((a,e)=>a+(e.bridge&&D(e.u)<=cap?e.q:0),0);
  return {h,curvature,onBridge};
}
function sample(v,blocked,seed){
  const R=rand(seed),counts={hit2:0,hit8:0,withParent:0,byBridge:0};
  for(let j=0;j<N;j++){
    let t=0,u=v,parent=P(v)<=cap;
    // Constant hazards for legal moves until any event; total rate only drives elapsed time.
    for(;;){
      const {rate,es}=kernel(u,blocked);
      t-=Math.log(1-R())/rate;
      if(t>H)break;
      const z=R()*rate, e=es.find(x=>z<x.c);
      u=e.u;
      parent=parent&&P(u)<=cap;
      if(D(u)<=cap){
        counts.hit8++;if(t<=2)counts.hit2++;if(parent)counts.withParent++;
        if(e.bridge)counts.byBridge++;
        break;
      }
    }
  }
  return counts;
}
function main(){
  const rows=[];
  for(const [j,mode] of ["near","far","near-blocked"].entries())for(const [k,lab] of ["A","B"].entries())for(const [i,seeded] of [true,false].entries()){
    const [a,c]=lab==="A"?[3,3]:[2,4], gap=mode==="far"?12:4;
    const v=[24-gap-(seeded?0:2),a,seeded?2:4,c,gap,3,4,3],blocked=mode==="near-blocked";
    check(v,4);check(v,5);
    rows.push({mode,lab,seeded,v,initial:exact(v,blocked),N,...sample(v,blocked,8111547+j*11273+k*19763+i*39761)});
  }
  return rows;
}
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
