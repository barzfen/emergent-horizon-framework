"use strict";
// Probe 26: ordinary unconditioned growth/reversals; score ancestry after blind tracking.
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



const H=48, TRIALS=250000, N0=36;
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
// Display slot 0/direction shared between frames. No update location, persistent site IDs,
// colour-run roles or simulator phase passed to this observer. The initial focus is supplied.
function candidates(s){
  const n=s.length, out=[];
  for(let j=0;j<n;j++){
    if(s[j]!==1||s[mod(j-1,n)]!==0)continue;
    let k=0;const v=[];
    for(let i=0;i<3;i++){let len=0;while(k<n&&s[(j+k)%n]===1-i%2){k++;len++;}v.push(len);}
    if(v.every(x=>x>=2)&&k<=cap)out.push({j,k,shape:v.join(",")});
  }
  return out;
}
const rootCache=new Map();
function frame(v,p){
  const key=packed(v)*128+p;
  if(!rootCache.has(key)){
    // Cache candidates in unrooted run order; translate the output to visible slot coordinates.
    const key2=packed(v);
    let q=geom.get(key2);
    if(!q){q=candidates([...LIT(v)].map(Number));geom.set(key2,q);}
    const n=sums(v);
    rootCache.set(key,{length:n,patterns:q.map(z=>({...z,j:(z.j+p)%n}))});
  }
  return rootCache.get(key);
}
const geom=new Map();
// A tracker could compute patterns directly from each visible binary frame.
// Passing a cached frame's visible candidates rather than the bit string is exactly equivalent.
function observe(old,s,grown,gate){
  const n=s.length;
  return s.patterns.filter(b=>{
    const lead=near(b.j-old.j,n), tail=near(b.j+b.k-old.j-old.k,n);
    return grown?(lead===0||lead===1)&&(tail===0||tail===1):
      Math.abs(lead)<=gate&&Math.abs(tail)<=gate&&lead<old.k&&lead+b.k>0;
  });
}
function trial(seed,R,growing,gate,diagnostic){
  let v=seed,p=0, boundary=v[0],view={j:boundary,k:width(v),shape:shape(v)};
  const target=shape(seed), sites=Array.from({length:N0},(_,i)=>i);
  let trueShift=0, seenShift=0, beginShift=0, beginSeen=0, beginId=boundary;
  let excursion=false, cycles=0, confirmed=0, sameRef=true, firstDir=0, aligned=Infinity;
  let tracking=true, fail="none", second=Infinity, secondTracked=Infinity, secondPinned=Infinity;
  let last=0, clock=0;
  const checkRef=()=>v[5]===seed[5]&&Array.from({length:v[5]},(_,i)=>sites[mod(p-v[5]+i,sites.length)])
      .every((a,i)=>a===N0-v[5]+i);
  function update(grown,delta,t){
    if(width(v)>cap){if(tracking)fail="spread";return false;}
    trueShift+=delta;
    const n=sites.length,j=mod(p+v[0],n), id=sites[j];
    if(sameRef)sameRef=checkRef();
    if(tracking){
      const prev=view,next=observe(prev,frame(v,p),grown,gate);
      if(next.length!==1){fail=next.length?"ambiguous":"no match";tracking=false;}
      else {
        view=next[0];if(!grown)seenShift+=near(view.j-prev.j,n);
        if(view.j!==j||view.shape!==shape(v)){tracking=false;fail="wrong kink";}
        else if(seenShift!==trueShift)throw Error("tracker movement differs on correct track");
      }
    }
    if(shape(v)!==target)excursion=true;
    else{
      if(excursion&&Math.abs(trueShift-beginShift)>=2&&id!==beginId){
        cycles++;
        const dir=Math.sign(trueShift-beginShift);
        if(cycles===1)firstDir=dir;
        if(cycles===2){second=t;if(sameRef)secondPinned=t;if(dir===firstDir)aligned=t;}
        if(tracking&&Math.abs(seenShift-beginSeen)>=2){
          confirmed++;
          if(confirmed===2)secondTracked=t;
        }
      }
      excursion=false;beginShift=trueShift;beginSeen=seenShift;beginId=id;
    }
    return true;
  }
  let at24=null;
  const out=()=>({last,cycles,second,secondTracked,secondPinned,aligned,tracking,fail});
  for(let t=1;t<=H;t++){
    if(growing){
      const [u,off]=G(v,R),ip=mod(p+off,sites.length);
      sites.splice(ip,0,sites.length);p+=Number(ip<=p);v=u;
      if(!update(true,0,t))break;
    }
    const e=F(v,R);
    const n=sites.length,shift=e.delta+e.u[0]-v[0],old=v;
    if(diagnostic&&e.L){
      const s=LIT(v),rot=s.slice(e.slot)+s.slice(0,e.slot);
      const w=rot.slice(0,e.L).split("").reverse().join("")+rot.slice(e.L);
      const a=w.slice(n-e.slot)+w.slice(0,n-e.slot), b=LIT(e.u),j=mod(-e.delta,n);
      if(a!==b.slice(j)+b.slice(0,j))throw Error(JSON.stringify({v,e,a,b,j,n}));
    }
    p=mod(p+e.delta,n);v=e.u;
    if(!update(false,shift,t))break;
    last=t;if(t===24)at24=out();
  }
  return [at24??out(),out()];
}
const diffs=["spread","ambiguous","no match","wrong kink","none"];
function count(counter,r,h){
  if(r.cycles>=1)counter.one++;
  if(r.second<=h)counter.two++;
  if(r.secondTracked<=h)counter.track++;
  if(r.secondPinned<=h)counter.pin++;
  if(r.aligned<=h)counter.sameDirection++;
  if(r.last>=h){counter.compact++;if(r.secondTracked<=h&&r.tracking)counter.twoAndAlive++;}
  counter[r.fail]++;
}
function run(){
 const rows=[];
 const testWord=[2,2,2,2,2,2];
 const raw=LIT(testWord);
 for(let ph=0;ph<raw.length;ph++){
   const literal=candidates([...(raw.slice(-ph)+raw.slice(0,-ph))].map(Number));
   const key=p=>p.map(x=>x.j+':'+x.shape).sort().join(';');
   if(ph&&key(literal)!==key(frame(testWord,ph).patterns))throw Error('Reader differs from literal frame');
 }
 if(observe({j:2,k:6},frame(testWord,0),false,4).length<2)throw Error("Tracker ambiguity control failed");
 const specimens=[[11,2,3,3,11,6],[11,3,2,3,12,5],[11,2,2,3,12,6]];
 for(const growing of [true,false])for(const [i,v] of specimens.entries()){
  check(v,4);check(v,5);
  // Independent streams for growth modes and shapes. Replicate with a different seed if desired.
  const R=rand(9267047+i*4973+Number(growing)*70199);
  const stats=[24,48].map(h=>({h,one:0,two:0,track:0,pin:0,sameDirection:0,compact:0,twoAndAlive:0,...Object.fromEntries(diffs.map(x=>[x,0]))}));
  for(let j=0;j<TRIALS;j++)trial(v,R,growing,4,j<100).forEach((r,k)=>count(stats[k],r,stats[k].h));
  rows.push({growing,v,trials:TRIALS,stats});
 }
 return rows;
}

if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
