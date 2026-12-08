"use strict";
// Probe 13: fixed labelled run order is ground truth, never used by the rules.
const seeds={near:[10,2,2,3,3,4,2,2],far:[7,2,2,3,6,4,2,2],unseeded:[4,3,4,3,4,3,4,3]};
function makeRng(seed){
 let x=seed|0;
 return n=>{ x^=x<<13;x^=x>>>17;x^=x<<5;return Math.floor((x>>>0)*n/4294967296); };
}
const width=(v,i)=>v[i]+v[(i+1)&7]+v[(i+2)&7];
const both=v=>width(v,1)<=9&&width(v,5)<=9;
const extra=v=>width(v,3)<=9||width(v,7)<=9;
const pairs=v=>Number(width(v,1)<=9)+Number(width(v,3)<=9)+Number(width(v,5)<=9)+Number(width(v,7)<=9);
const literal=v=>v.map((n,i)=>String(i&1).repeat(n)).join("");
function trials(seed,growth,schedule,count,rngSeed,save=false){
 const rng=makeRng(rngSeed), from=new Int8Array(16),to=new Int8Array(16),center=new Int8Array(16);
 const cnt={cont:0,cleanCont:0,endpoint:0,recovered:0,cleanBridge:0,liveBridge:0,
   separated:0,through:0,cleanThrough:0,everTwo:0,endpointTwo:0,moves:0};
 let witness=null;
 for(let s=0;s<count;s++){
   const v=seed.slice(), record=save&&!witness?[]:null;
   let n=28, cont=both(v), clean=cont&&!extra(v), touched=false, live=-1,
     widened=false,separated=false,everTwo=pairs(v)>=2;
   for(let t=1;t<=28;t++){
     let insertion=-1;
     if(growth!=="fixed"){
       let total=0;
       for(let i=0;i<8;i++)total+=growth==="uniform"?v[i]+1:Math.max(0,v[i]-3);
       if(total<=0)throw Error("no eligible insertion");
       let k=rng(total);
       for(let i=0;i<8;i++){
         k-=growth==="uniform"?v[i]+1:Math.max(0,v[i]-3);
         if(k<0){v[i]++;insertion=i;n++;break;}
       }
       cont=cont&&both(v);clean=clean&&cont&&!extra(v);
       everTwo=everTwo||pairs(v)>=2;
     }
     let m=0;
     if(schedule!=="none")for(let i=0;i<8;i++){
       const k=v[i];if(k!==2&&k!==3)continue;
       const d=4-k,l=(i+7)&7,r=(i+1)&7;
       if(v[l]>=d+2){from[m]=l;to[m]=r;center[m++]=i;}
       if(v[r]>=d+2){from[m]=r;to[m]=l;center[m++]=i;}
     }
     const q=schedule==="attempt"?rng(n):schedule==="legal"&&m?rng(m):m;
     let move=null;
     if(q<m){
       cnt.moves++;
       const i=center[q],a=from[q],b=to[q],d=4-v[i];
       const cleanBefore=both(v)&&!extra(v);
       v[a]-=d;v[b]+=d;
       if(record)move=[i,a,b];
       cont=cont&&both(v);clean=clean&&cont&&!extra(v);
       const bridge=(i===0||i===4)&&cleanBefore&&both(v)&&!extra(v);
       if(bridge){
          touched=true;
          if(cont&&live<0)live=i;
       }
       if(cont&&live>=0&&b===live)widened=true;
       everTwo=everTwo||pairs(v)>=2;
     }
     if(cont&&live>=0&&widened&&v[live]>=5&&!extra(v))separated=true;
     if(record)record.push([insertion,move,v.slice()]);
   }
   if(cont)cnt.cont++;
   if(clean)cnt.cleanCont++;
   if(both(v))cnt.endpoint++;
   if(both(v)&&!cont)cnt.recovered++;
   if(touched)cnt.cleanBridge++;
   if(live>=0)cnt.liveBridge++;
   if(separated)cnt.separated++;
   if(separated&&cont){cnt.through++;if(record&&clean)witness=record;}
   if(separated&&clean)cnt.cleanThrough++;
   if(everTwo)cnt.everTwo++;
   if(pairs(v)>=2)cnt.endpointTwo++;
 }
 return {count,rngSeed,...cnt,witness};
}
function verify(w,initial){
 let v=initial.slice();
 for(const [ins,m,after] of w){
   if(ins>=0){if(v[ins]<4)throw Error("ineligible growth");v[ins]++;}
   if(m){
      const [i,a,b]=m,k=v[i],d=4-k,n=v.reduce((x,y)=>x+y),start=v.slice(0,i).reduce((x,y)=>x+y,0);
      const slot=(start+(a===((i+7)&7)?-d:0)+n)%n;
      const old=literal(v), next=[...old];
      for(let z=0;z<4;z++)next[(slot+z)%n]=old[(slot+3-z)%n];
      v[a]-=d;v[b]+=d;
      if(!(next.join("")+next.join("")).includes(literal(v)))throw Error("bad literal reversal");
   }
   if(JSON.stringify(v)!==JSON.stringify(after)||!both(v)||extra(v))throw Error("bad witness");
 }
}
const N=100000;
let r=0;
for(const growth of ["fixed","uniform","homogeneous"])for(const schedule of ["attempt","legal","none"]){
 if(schedule==="none"&&growth!=="homogeneous")continue;
 for(const [name,seed] of Object.entries(seeds)){
   if(name==="unseeded"&&growth!=="homogeneous")continue;
   const x=trials(seed,growth,schedule,N,913675+7187*r++,name==="near"&&growth==="homogeneous"&&schedule==="attempt");
   if(x.witness)verify(x.witness,seed);
   console.log(JSON.stringify({growth,schedule,name,...x}));
 }
}
