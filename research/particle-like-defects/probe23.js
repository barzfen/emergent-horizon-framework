"use strict";
// Probe 23: pre-specified predictors, mirrored-shape groups held out.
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

function survival(horizon){
 const memo=Array.from({length:horizon},()=>new Map());
 function go(v,t){
   if(width(v)>cap)return 0;
   if(t===horizon)return 1;
   const k=packed(v), m=memo[t];if(m.has(k))return m.get(k);
   let q=0;each(v,true,(u,p)=>{q+=p*go(u,t+1);});m.set(k,q);return q;
 }
 return v=>go(v,0);
}
const f=[1,4,24].map(survival);
const rows=[];
for(const n of [36,48]){
 for(const {v,shape,shift} of makeSeeds(n)){
   const [a,g,b]=shape, key=String([Math.min(a,b),g,Math.max(a,b)]);
   const [s1,s4,s24]=f.map(g=>g(v));
   const t5=f[1]([5,a,g,b,5,6]);
   const t12=f[1]([12,a,g,b,12,6]);
   if(!(s1>=s4&&s4>=s24&&s24>0))throw Error("invalid survival order");
   rows.push({n,v,shape,shift,key,w:width(v),s1,s4,s24,t5,t12,y:Math.log10(s24)});
 }
 cache.clear();
}
const specs={
 width:r=>[r.w],
 geometry:r=>{
   const [a,g,b]=r.shape;
   return [r.w,g,Math.abs(a-b),r.shape.filter(k=>k>=4).length,Number(g===2&&Math.max(a,b)>=4)];
 },
 next:r=>[r.w,Math.log10(r.s1)],
 short:r=>[r.w,Math.log10(r.s4)],
 template5:r=>[r.w,Math.log10(r.t5)],
 template12:r=>[r.w,Math.log10(r.t12)],
};
function train(rows,feat){
 const X=rows.map(feat), d=X[0].length, y=rows.map(r=>r.y);
 const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;
 const mu=Array.from({length:d},(_,i)=>mean(X.map(x=>x[i])));
 const sig=mu.map((m,i)=>Math.sqrt(mean(X.map(x=>(x[i]-m)**2)))||1);
 const center=x=>mu.map((m,i)=>(x[i]-m)/sig[i]);
 const centered=X.map(center), avg=mean(y);
 const A=Array.from({length:d},(_,i)=>Array.from({length:d+1},(_,j)=>(
   j===d ? centered.reduce((a,x,k)=>a+x[i]*(y[k]-avg),0)
       : centered.reduce((a,x)=>a+x[i]*x[j],i===j?1:0))));
 for(let i=0;i<d;i++){
    const q=A[i][i];if(q<=1e-10)throw Error("bad predictor fit");
    for(let j=i;j<=d;j++)A[i][j]/=q;
    for(let k=0;k<d;k++)if(k!==i){const q=A[k][i];for(let j=i;j<=d;j++)A[k][j]-=q*A[i][j];}
 }
 return row=>avg+center(feat(row)).reduce((a,x,i)=>a+x*A[i][d],0);
}
const fits=rows.filter(x=>x.n===36), groups=[...new Set(fits.map(x=>x.key))];
for(const [name,feat] of Object.entries(specs))for(const n of [36,48]){
 const test=rows.filter(r=>r.n===n);
 const folds=Object.fromEntries(groups.map(k=>[k,train(fits.filter(x=>x.key!==k),feat)]));
 const err=test.map(r=>Math.abs(r.y-folds[r.key](r)));
 const holds={};let sum=0,num=0;
 for(let i=0;i<test.length;i++)for(let j=0;j<i;j++){
    const a=test[i],b=test[j];
    if(a.w!==b.w||a.key===b.key||Math.abs(a.y-b.y)<1e-8)continue;
    const code=[a.key,b.key].sort().join("|");
    if(!holds[code])holds[code]=train(fits.filter(x=>x.key!==a.key&&x.key!==b.key),feat);
    const pred=holds[code](a)-holds[code](b);
    sum+=Math.abs(pred)<1e-10?.5:Number(pred*(a.y-b.y)>0);num++;
 }
 console.log(JSON.stringify({name,n,groups:groups.length,num,mae:err.reduce((a,b)=>a+b,0)/test.length,
   concordance:sum/num}));
}
console.log(JSON.stringify({rows}));
