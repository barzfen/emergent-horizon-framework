"use strict";
// Probe 27: second compact pair, not creation of new walls.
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




const cap=9, T=12, N=120000;
const P=v=>v[1]+v[2]+v[3];
const D=v=>v[5]+v[6]+v[7];
const phaseKey=v=>v.slice(5,8).join(",");
const rw=v=>v.filter(x=>x<=3).length;
const rand=seed=>()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;};
const compact=v=>[1,3,5,7].filter(j=>v[j]+v[(j+1)%8]+v[(j+2)%8]<=cap);
const weights=v=>v.map(n=>Math.max(0,n-3));
function grows(v,fn){
  const w=weights(v), S=w.reduce((x,y)=>x+y);
  for(let i=0;i<8;i++)if(w[i]){
    const u=v.slice();u[i]++;
    fn(u,w[i]/S);
  }
}
const moves=new Map();
function legal(v){
  const key=String(v);
  if(!moves.has(key)){
    const a=get(v,4),b=get(v,"both"),q=rw(v);
    const out=[];
    for(const [es,mix] of [[a,b.length?.75:1],[b,a.length?.25:1]]){
      const w=es.map(e=>2**Math.min(0,rw(e.u)-q)),S=w.reduce((x,y)=>x+y,0);
      es.forEach((e,j)=>{
        // A direct transfer through run 4 is the short bridge (flips in its reverse direction count too).
        const bridge=e.u[3]!==v[3]&&e.u[5]!==v[5];
        out.push({u:e.u,p:mix*w[j]/S,bridge,L:e.L,slot:e.slot});
      });
    }
    if(!out.length)out.push({u:v,p:1,bridge:false,L:0,slot:0});
    if(Math.abs(out.reduce((a,b)=>a+b.p,0)-1)>1e-10)throw Error("bad transition mass");
    moves.set(key,out);
  }
  return moves.get(key);
}
function grow(v,R){
  let f=R()*weights(v).reduce((a,b)=>a+b,0);
  let i=0;
  for(;i<8;i++){f-=Math.max(0,v[i]-3);if(f<0)break;}
  const u=v.slice();u[i]++;return u;
}
function rev(v,R){
  let f=R();const e=legal(v);
  for(const row of e){f-=row.p;if(f<0)return row;}
  return e.at(-1);
}
function save(hist,key){hist[key]=(hist[key]??0)+1;}
function first(v){
  let fixed=0,fixedBridge=0,growth=0,growthBridge=0,immediateCoexist=0, growthCoexist=0;
  for(const e of legal(v))if(D(e.u)<=cap){
    fixed+=e.p;if(e.bridge)fixedBridge+=e.p;if(P(e.u)<=cap)immediateCoexist+=e.p;
  }
  grows(v,(u,g)=>{for(const e of legal(u))if(D(e.u)<=cap){
    growth+=g*e.p;if(e.bridge)growthBridge+=g*e.p;
    if(P(u)<=cap&&P(e.u)<=cap)growthCoexist+=g*e.p;
  }});
  const q=rw(v);
  const weightsFor=[get(v,4),get(v,"both")].map(es=>{
    const wt=e=>2**Math.min(0,rw(e.u)-q);
    return {birth:es.filter(e=>D(e.u)<=cap).reduce((a,e)=>a+wt(e),0),total:es.reduce((a,e)=>a+wt(e),0)};
  });
  return {fixed,fixedBridge,growth,growthBridge,immediateCoexist,growthCoexist,weightsFor};
}
function run(v,seed,label,near){
  const target=label==="A"?"3,2,3":"2,2,4", mirror=target.split(",").reverse().join(",");
  const seeded=P(v)<=cap, R=rand(seed);
  for(const L of [4,5]){check(v,L);grows(v,(u)=>check(u,L));}
  const n={any:0,neverParent:0,continuous:0,bridge:0,clean:0,stableD:0,stablePair:0,stableNeverParent:0,exactCopyAtBirth:0,copyAtBirthEitherOrientation:0,copyWhileRetained:0,birth:{},after3:{},retainedPairAfter3:{}};
  let witness=null;
  for(let q=0;q<N;q++){
    let u=v, parentEver=false,parentAll=true, born=0, keepD=false, keepPair=false, copy=false, bornClean=false, trail=q<400?[]:null;
    for(let t=1;t<=T+3;t++){
      const g=grow(u,R),e=rev(g,R);u=e.u;
      if(trail){trail.push({t,g,e});if(q<5){check(g,4);check(g,5);}}
      parentAll=parentAll&&P(g)<=cap&&P(u)<=cap;
      parentEver=parentEver||P(g)<=cap||P(u)<=cap;
      if(born){
        keepD=keepD&&D(g)<=cap&&D(u)<=cap;
        keepPair=keepPair&&keepD&&P(g)<=cap&&P(u)<=cap;
        if(keepPair&&(phaseKey(g)===target||phaseKey(g)===mirror||phaseKey(u)===target||phaseKey(u)===mirror))copy=true;
        if(t===born+3){
          if(keepD){n.stableD++;save(n.after3,phaseKey(u));if(!parentEver)n.stableNeverParent++;}
          if(keepPair){
            n.stablePair++;save(n.retainedPairAfter3,phaseKey(u));
            if(copy)n.copyWhileRetained++;
            if(!witness&&trail&&bornClean)witness={birth:born,trail,seed:v};
          }
          break;
        }
        if(!keepD)break;
      }else if(D(u)<=cap&&t<=T){
        born=t;n.any++;save(n.birth,phaseKey(u));
        if(!parentEver)n.neverParent++;
        if(seeded&&parentAll){
          n.continuous++;if(e.bridge)n.bridge++;
          bornClean=compact(u).join(",")==="1,5";
          if(bornClean)n.clean++;
          if(phaseKey(u)===target)n.exactCopyAtBirth++;
          if(phaseKey(u)===target||phaseKey(u)===mirror)n.copyAtBirthEitherOrientation++;
          keepPair=true;copy=phaseKey(u)===target||phaseKey(u)===mirror;
        }
        keepD=true;
      }else if(t===T)break;
    }
  }
  return {v,label,near,seeded,first:first(v),N,T,n,witness};
}
function main(){
 const rows=[];
 for(const [j,short] of [true,false].entries())for(const [k,lab] of ["A","B"].entries())for(const [i,seeded] of [true,false].entries()){
  const [a,c]=lab==="A"?[3,3]:[2,4];
  const gap=short?4:12, outer=24-gap-(seeded?0:2);
  const v=[outer,a,seeded?2:4,c,gap,3,4,3];
  if(sums(v)!==42||D(v)!==10||compact(v).join(",")!==(seeded?"1":""))throw Error("seed mismatch");
  rows.push(run(v,4507781+7919*j+50021*k+27941*i,lab,short));
 }
 return rows;
}

if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
