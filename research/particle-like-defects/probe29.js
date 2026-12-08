"use strict";
// Probe 29: first compactness loss using the standard Probe 26 updates.
// Run with node probe26.js. Reversal enumeration adapted from Probe 24.
const cap=9;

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



const H=48, TRIALS=120000, N0=36;
const same=(a,b)=>a.join(",")===b.join(",");
const mod=(x,n)=>(x%n+n)%n;
const near=(x,n)=>mod(x+Math.floor(n/2),n)-Math.floor(n/2);
const score=v=>v.filter(x=>x<=3).length;
const shape=v=>v.slice(1,4).join(",");
const rand=seed=>()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;};
function offset(v,e){
  if(!e.L)return 0;
  const n=sums(v);let a=0,b=0;
  for(let j=0;j<6;j++){
    if(mod(a-e.slot,n)>e.L)return a-b;
    a+=v[j];b+=e.u[j];
  }
  throw Error("phase cannot be lifted");
}
function G(v,R){
  const weights=v.map(x=>Math.max(0,x-3));
  let f=R()*weights.reduce((a,b)=>a+b);
  let j=0,off=0;
  for(;j<6;j++){if(f<weights[j])break;f-=weights[j];off+=v[j];}
  const u=v.slice();u[j]++;
  return [u,off+2+Math.floor(R()*weights[j])];
}
const law=new Map();
function F(v,R){
  const key=packed(v);
  if(!law.has(key)){
    const a=get(v,4),b=get(v,"both"),q=score(v);
    const w=arr=>{let acc=0;const es=arr.map(e=>({...e,c:acc+=2**Math.min(0,score(e.u)-q),delta:offset(v,e)}));return [es,acc];};
    law.set(key,[w(a),w(b)]);
  }
  const [a,b]=law.get(key),choice=b[1]&&(!a[1]||R()<.25)?b:a;
  if(!choice[1])return {u:v,slot:0,L:0,delta:0};
  const f=R()*choice[1];
  return choice[0].find(x=>x.c>f);
}

const classCache=new Map();
function classify(v,e){
 const key=packed(v)*1024+e.slot*8+e.L;
 if(!classCache.has(key)){
   const raw=LIT(v).repeat(2).slice(e.slot,e.slot+e.L), inv=raw.replace(/[01]/g,c=>c==="0"?"1":"0");
   const family=[raw,[...raw].reverse().join(""),inv,[...inv].reverse().join("")].sort()[0];
   const delta=width(e.u)-width(v), dest=delta<=0?(delta===0?"flat":"narrows"):e.u[2]>v[2]?"gap":"patch";
   classCache.set(key,{family:e.L+":"+family,delta,dest});
 }
 return classCache.get(key);
}
function run(seed,growing,rng){
 const R=rand(rng); const counts={qualified:0,alive:0,exits:0,afterExit:0}, tables=[{},{}],target=shape(seed);
 for(let trial=0;trial<TRIALS;trial++){
   let v=seed,p=0,K=0,baseK=0,baseId=v[0],after=false,deform=false;
   const sites=Array.from({length:N0},(_,i)=>i);
   function update(){
     if(after)return;
     if(shape(v)!==target){deform=true;return;}
     const id=sites[mod(p+v[0],sites.length)];
     if(deform&&Math.abs(K-baseK)>=2&&id!==baseId){after=true;counts.qualified++;}
     baseK=K;baseId=id;deform=false;
   }
   function event(a){
     const w=width(v),fail=w+a.delta>cap;
     const key=[w,a.family,a.dest,a.delta].join("|");
     function add(m){const r=m[key]??(m[key]=[0,0]);r[0]++;r[1]+=Number(fail);}
     add(tables[0]);if(after)add(tables[1]);
     if(fail){counts.exits++;if(after)counts.afterExit++;}
     return fail;
   }
   for(let t=1;t<=H;t++){
     if(growing){
       const [u,off]=G(v,R),delta=width(u)-width(v);
       if(event({family:"growth",delta,dest:delta===0?"outside":u[2]>v[2]?"gap":"patch"}))break;
       const ip=mod(p+off,sites.length);sites.splice(ip,0,sites.length);p+=Number(ip<=p);v=u;update();
     }
     const e=F(v,R);
     if(e.L){
       if(trial<80)check(v,e.L);
       if(event(classify(v,e)))break;
     }
     K+=e.delta+e.u[0]-v[0];p=mod(p+e.delta,sites.length);v=e.u;update();
     if(t===H)counts.alive++;
   }
 }
 if(counts.alive+counts.exits!==TRIALS)throw Error("outcome mass mismatch");
 tables.forEach((m,k)=>{if(Object.values(m).reduce((a,b)=>a+b[1],0)!==(k===0?counts.exits:counts.afterExit))throw Error("event attribution mismatch");});
 return {seed,growing,n:TRIALS,counts,tables};
}
function exact(){
 return [36,48,60].map(n=>{
   let states=0,moves=0;const kinds={};
   for(let a=2;a<=5;a++)for(let b=2;b<=5;b++)for(let c=2;c<=5;c++){
     const w=a+b+c;if(w>cap)continue;
     for(let x=2;x<=n-w-4;x++)for(let y=2;y<=n-w-x-2;y++){
       const v=[x,a,b,c,y,n-w-x-y];states++;
       if(x===2&&y===2){check(v,4);check(v,5);}
       for(const e of [...get(v,4),...get(v,"both")]){
         moves++;
         if(width(e.u)<=cap)continue;
         const a=classify(v,e),key=[w,a.family,a.dest,a.delta].join("|");
         kinds[key]=(kinds[key]??0)+1;
       }
     }
   }
   return {n,states,moves,kinds};
 });
}
function main(){
 const runs=[];
 for(const [j,g] of [true,false].entries())for(const [i,v] of [[11,2,3,3,11,6],[11,2,2,3,12,6],[11,3,2,3,12,5]].entries())
 runs.push(run(v,g,15974913+37849*j+66119*i));
 return {runs,exact:exact()};
}
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
