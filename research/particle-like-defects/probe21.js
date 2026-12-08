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

const H=36, TRIALS=12000;
const seeds=makeSeeds(36).filter(x=>x.shift===0&&["2,2,4","2,2,5","2,3,3","3,2,3"].includes(String(x.shape)));
function random(seed){
 let x=seed|0;
 return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;};
}
function deriveMotion(v,e){
 const n=sums(v);let a=0,b=0;
 if(!e.L)return [0,0,0];
 for(let j=0;j<6;j++){
   if((a-e.slot+n)%n>e.L){
     const p=a-b;
     const r=p-(e.u[5]-v[5]), k=p+e.u[0]-v[0];
     if(Math.max(Math.abs(p),Math.abs(k),Math.abs(r))>e.L)throw Error("nonlocal boundary shift");
     return [k,r,p];
   }
   a+=v[j];b+=e.u[j];
 }
 throw Error("no fixed wall");
}
function newWorld(mode, grows){
 const memo=Array.from({length:H},()=>new Map());
 const conditional=Array.from({length:H},()=>new Map());
 const attraction=v=>v.filter(k=>k<=3).length;
 function reversals(v){
   if(mode==="none")return [{u:v,p:1,L:0}];
   const opts=mode==="four"?[[get(v,4),1]]:[[get(v,4),.75],[get(v,mode),.25]];
   const types=opts.filter(x=>x[0].length); if(!types.length)return [{u:v,p:1,L:0}];
   const norm=types.reduce((a,x)=>a+x[1],0), old=attraction(v), res=[];
   for(const [es,f] of types){
     const w=es.map(e=>2**Math.min(0,attraction(e.u)-old));
     const Z=w.reduce((a,b)=>a+b,0);
     for(let i=0;i<es.length;i++)res.push({...es[i],p:w[i]*f/(Z*norm)});
   }
   return res;
 }
 function births(v){
   if(!grows)return [{u:v,q:1}];
   const arr=v.map(k=>Math.max(0,k-3)), total=arr.reduce((a,b)=>a+b);
   if(!total)throw Error("no growth edge");
   return arr.flatMap((q,i)=>{
      if(!q)return [];
      const u=v.slice();u[i]++;
      return [{u,q:q/total}];
   });
 }
 function each(v,fn){
   for(const {u,q} of births(v)){
      if(width(u)>cap)continue;
      for(const e of reversals(u))if(width(e.u)<=cap)fn(u,e,q*e.p);
   }
 }
 function survive(v,t){
   if(t===H)return 1;
   const k=packed(v), m=memo[t];if(m.has(k))return m.get(k);
   let result=0;
   each(v,(_,e,p)=>{result+=p*survive(e.u,t+1);});
   m.set(k,result);
   return result;
 }
 function sampler(v,t){
   const k=packed(v), m=conditional[t];if(m.has(k))return m.get(k);
   let total=0;const options=[];
   each(v,(before,e,p)=>{
      const hit=survive(e.u,t+1);
      if(!hit)return;
      total+=p*hit;options.push({v:e.u,cum:total,d:deriveMotion(before,e)});
   });
   if(Math.abs(total-survive(v,t))>1e-12)throw Error("conditional mass mismatch");
   const item={total,options};m.set(k,item);return item;
 }
 function score(v,seed){
   const rnd=random(seed), result={sameShape:0,kink:0,gapOnly:0,staticRef:0,netRef:0,kinkEver:0,restoredWitness:null};
   for(let i=0;i<TRIALS;i++){
      let x=v,d=0,r=0,p=0,staticRef=true,hit=false;
      const trace=result.restoredWitness===null&&i<200?[]:null;
      for(let t=0;t<H;t++){
        const {total,options}=sampler(x,t);
        const q=total*rnd(), e=options.find(a=>a.cum>q);
        if(!e)throw Error("conditioned path without legal survivor");
        x=e.v;d+=e.d[0];r+=e.d[1];p+=e.d[2];
        staticRef=staticRef&&!e.d[1]&&!e.d[2];
        if(Math.abs(d)>=2&&String(v.slice(1,4))===String(x.slice(1,4)))hit=true;
        if(trace)trace.push({x,d,r,p});
      }
      if(hit)result.kinkEver++;
      if(String(v.slice(1,4))!==String(x.slice(1,4)))continue;
      result.sameShape++;
      if(d===0&&Math.abs(p)>=2)result.gapOnly++;
      if(Math.abs(d)<2)continue;
      result.kink++;
      if(staticRef)result.staticRef++;
      if(!r&&!p){
        result.netRef++;
        if(trace)result.restoredWitness=trace;
      }
   }
   return result;
 }
 const result=[];
 for(let i=0;i<seeds.length;i++){
    const {v,shape}=seeds[i];
    for(const L of [4,5])check(v,L);
    const survival=survive(v,0);
    result.push({shape,v,survival,counts:mode!=="none"&&survival?score(v,338273+731*i+(grows?5101:0)):null});
 }
 return result;
}
for(const grows of [true,false])for(const mode of (grows?["none","four","slide","both"]:["four","both"])){
 const rows=newWorld(mode,grows); cache.clear();
 console.log(JSON.stringify({grows,mode,trials:TRIALS,rows}));
}

const explicit=[[4,4,13],[4,5,34],[4,5,35],[4,5,36],[4,5,37],[4,5,38],[4,5,39],[4,5,40],[4,5,0],[0,4,4],[0,4,10],[4,4,4],[4,4,9],[4,5,49],[0,4,7],[0,5,47],[0,5,48],[0,5,49],[0,5,50],[0,5,51],[0,5,52],[0,5,53],[0,4,22],[0,4,23],[0,4,24],[0,4,25],[0,4,26],[0,4,27],[0,4,28],[0,4,29],[0,4,30],[0,4,31],[0,4,32],[0,4,33],[0,4,34],[0,4,35]];
function verifyWitness(){
 const seed=[11,2,2,5,12,4], mod=(x,n)=>(x%n+n)%n;
 let v=seed,phase=0,sites=Array.from({length:36},(_,i)=>i),K=0,R=0,P=0;
 const word=(v,p)=>{const w=LIT(v),i=mod(-p,w.length);return w.slice(i)+w.slice(0,i);};
 const ids=()=>[sites[mod(phase+v[0],sites.length)],...Array.from({length:v[5]},(_,i)=>sites[mod(phase-v[5]+i,sites.length)])];
 const trace=[{v,phase,sites:sites.slice(),ids:ids()}];
 for(let t=0;t<explicit.length;t++){
   const [i,L,slot]=explicit[t],n=sites.length;
   if(v[i]<4)throw Error("growth neighbourhood ineligible");
   // Insert between the second and third sites in the selected homogeneous run.
   const pos=mod(phase+v.slice(0,i).reduce((a,b)=>a+b,0)+2,n);
   const old=word(v,phase);
   sites.splice(pos,0,36+t);if(pos<=phase)phase++;
   const u=v.slice();u[i]++;
   const w=word(u,phase);
   if(w!==old.slice(0,pos)+String(i%2)+old.slice(pos))throw Error("bad insertion");
   const e=get(u,L===4?4:"both").find(x=>x.slot===slot);
   if(!e)throw Error("no allowed reversal");
   const d=deriveMotion(u,e), next=mod(phase+d[2],n+1);
   const a=[...w], j=mod(phase+slot,n+1);
   for(let k=0;k<L;k++)a[mod(j+k,n+1)]=w[mod(j+L-1-k,n+1)];
   if(a.join("")!==word(e.u,next)||width(u)>9||width(e.u)>9)throw Error("literal replay mismatch");
   phase=next;v=e.u;K+=d[0];R+=d[1];P+=d[2];
   trace.push({v,phase,sites:sites.slice(),ids:ids(),K,R,P,j,L,pos});
 }
 if(K!==-2||R||P||String(ids())!=="45,32,33,34,35"||String(v.slice(1,4))!=="2,2,5")
     throw Error("witness endpoint mismatch");
 return trace;
}
console.log(JSON.stringify({explicit,witness:verifyWitness()}));
