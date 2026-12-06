// Run with Node.js 18+. Explicit graph coupling, with ablations.
"use strict";
const N = Number(process.argv[2] || 80000), CAP = 9;
const seeds = {seed:[5,2,3,3,5,6], control:[5,4,3,4,5,3]};
const modes = [{name:"off", beta:0, couple:false},
  {name:"position only", beta:4, couple:false},
  {name:"shared field", beta:4, couple:true},
  {name:"shared strong", beta:12, couple:true}];
const mod=(x,n)=>(x+n)%n, sum=a=>a.reduce((x,y)=>x+y,0);
const assert=(ok,m)=>{if(!ok)throw Error(m)};
function rng(seed){
  let s=seed|0;
  return ()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296};
}
const field = new Map();
function potential(n,y){
  y=Math.abs(y); const key=100*n+y;
  if(!field.has(key))field.set(key,Array.from({length:n},(_,x)=>-1/(1+y+Math.min(x,n-x))));
  return field.get(key);
}
function bitword(v,o,n){
  let w=Array(n), k=o;
  v.forEach((len,i)=>{for(let j=0;j<len;j++){w[k]=i%2;k=(k+1)%n}});
  return w;
}
function grow(v,o,n,u){
  let a=Math.floor(u*(n+6)), start=o;
  for(let i=0;i<6;i++){
    let len=v[i];
    if(a<=len){
      // Insert before q; q=n appends to keep the old slot-0 vertex fixed.
      const q=1+mod(start+a-1,n);
      const next=(i===0 && a===0)?q:o+Number(q<=o);
      v[i]++;
      return [next,q,i%2];
    }
    a-=len+1;start+=len;
  }
  throw Error("growth slot");
}
function proposal(v,o,n,slot){
  let start=o;
  for(let i=0;i<6;i++){
    let k=v[i],left=(i+5)%6,right=(i+1)%6;
    if(k===2 || k===3){
      const d=4-k;
      // A central short run moves by d into its donor. Its following
      // boundary moves by d too; all other run starts stay in place.
      let shift=0, donor=-1, recv=-1;
      if(slot===mod(start-d,n) && v[left]>=d+2){shift=-d; donor=left;recv=right}
      else if(slot===mod(start,n) && v[right]>=d+2){shift=d;donor=right;recv=left}
      if(shift)return {shift,donor,recv,d,k,i,origin:mod(o+((i===0||i===5)?shift:0),n)};
    }
    start+=k;
  }
  return null;
}
function delta(v,n,slot,p,pot){
  // Known old four-site block: central colour occupies first k slots
  // for a right donor, and the last k slots for a left donor.
  let de=0;
  for(let j=0;j<4;j++){
    const center=p.i%2;
    const contains=i=>p.shift>0?i<p.k:i>=p.d;
    const old=contains(j)?center:1-center;
    const next=contains(3-j)?center:1-center;
    de+=(next-old)*pot[(slot+j)%n];
  }
  return de;
}
function vertical(v,o,n,y,yn){
  const cur=potential(n,y),next=potential(n,yn);
  let de=0,p=o;
  for(let i=0;i<6;i++)for(let k=0;k<v[i];k++){
    if(i%2)de+=next[p]-cur[p];
    if(++p===n)p=0;
  }
  return de;
}
function check(){
  const random=rng(78152);
  let cases=0;
  for(let t=0;t<220;t++){
    let v=Array.from({length:6},()=>2+Math.floor(6*random()));
    let n=sum(v),o=Math.floor(n*random()),w=bitword(v,o,n);
    for(let slot=0;slot<n;slot++){
      let tmp=w.slice(), middle=Array.from({length:4},(_,j)=>w[(slot+j)%n]).reverse();
      middle.forEach((x,j)=>{tmp[(slot+j)%n]=x});
      let walls=tmp.filter((b,j)=>b!==tmp[(j+1)%n]).length;
      let isolated=tmp.some((b,j)=>tmp[mod(j-1,n)]!==b&&tmp[(j+1)%n]!==b);
      let bitChanged=tmp.some((x,i)=>w[i]!==x),p=proposal(v,o,n,slot);
      assert(Boolean(p)===Boolean(bitChanged&&walls===6&&!isolated),"slot legality");
      if(p){
        let z=v.slice();z[p.donor]-=p.d;z[p.recv]+=p.d;
        assert(bitword(z,p.origin,n).every((x,i)=>x===tmp[i]),"position update");
        let pot=potential(n,3);
        let full=tmp.reduce((a,b,i)=>a+(b-w[i])*pot[i],0);
        assert(Math.abs(full-delta(v,n,slot,p,pot))<1e-12,"energy delta");
      }
      cases++;
    }
    for(let s=0;s<n+6;s++){
      let z=v.slice(),[no,q,bit]=grow(z,o,n,(s+.5)/(n+6));
      let tmp=w.slice();tmp.splice(q,0,bit);
      assert(bitword(z,no,n+1).every((x,i)=>x===tmp[i]),"growth geometry");
    }
  }
  console.log("literal reversal slots checked:",cases);
}
function run(init,y,mode,draws){
  let k=0;const a=()=>draws[k++], v=init.slice();
  let n=sum(v),o=mod(-v[0]-Math.floor((v[1]+v[2]+v[3]-1)/2),n),cont=(v[1]+v[2]+v[3]<=CAP);
  const out={};
  for(let t=1;t<=24;t++){
    const [no]=grow(v,o,n,a());o=no;n++;
    cont=cont&&(v[1]+v[2]+v[3]<=CAP);
    let slot=Math.floor(n*a()),accept=a(),ystep=a()<.5?-1:1,yaccept=a();
    let p=proposal(v,o,n,slot);
    if(p&&(!mode.couple||accept<Math.exp(-mode.beta*delta(v,n,slot,p,potential(n,y))))){
      v[p.donor]-=p.d;v[p.recv]+=p.d;o=p.origin;
    }
    if(!mode.beta||yaccept<Math.exp(-mode.beta*vertical(v,o,n,y,y+ystep)))y+=ystep;
    let width=v[1]+v[2]+v[3];
    cont=cont&&(width<=CAP);
    if(t===8||t===24){
      const widths=[width,v[3]+v[4]+v[5],v[5]+v[0]+v[1]];
      const ss=[o+v[0],o+v[0]+v[1]+v[2],o+n-v[5]];
      const near=(w,s)=>{let x=mod(s+Math.floor((w-1)/2),n);return Math.abs(y)+Math.min(x,n-x)<=4};
      let here=near(width,ss[0]);
      out[t]=[cont,cont&&here,here,widths.some(w=>w<=CAP),
        widths.some((w,i)=>w<=CAP&&near(w,ss[i])),Math.abs(y)<=2];
    }
  }
  return out;
}
check();
const exemplar=seeds.seed, n0=sum(exemplar), o0=mod(-exemplar[0]-3,n0);
const local=[];
for(let slot=0;slot<n0;slot++){
  const p=proposal(exemplar,o0,n0,slot);
  if(p){
    const w=exemplar.slice();w[p.donor]-=p.d;w[p.recv]+=p.d;
    local.push([slot,w[1]+w[2]+w[3]-8,delta(exemplar,n0,slot,p,potential(n0,0))]);
  }
}
console.log("seed slot, width change, energy change:",JSON.stringify(local));
for(const beta of [0,4,12]){
  const drift=local.reduce((acc,[,dw,de])=>acc+dw*Math.min(1,Math.exp(-beta*de)),0)/n0;
  console.log("initial expected width change per reversal attempt",beta,drift);
}
const headers=["continuous","continuous near","original midpoint near","any short","any short near","ring height <=2"];
for(const [kind,init] of Object.entries(seeds))for(const initial of (kind==="seed"?[0,4]:[0])){
  const counters=modes.map(()=>({8:Array(6).fill(0),24:Array(6).fill(0)}));
  const paired=modes.map(()=>[0,0]);
  const gen=rng(645314);
  for(let j=0;j<N;j++){
    const draws=Array.from({length:120},gen);
    let baseline;
    modes.forEach((m,i)=>{
      const r=run(init,initial,m,draws);
      if(i===0)baseline=r;
      if(i===1){
        assert(r[24][0]===baseline[24][0]&&r[24][3]===baseline[24][3],"shape ablation");
      }
      for(const t of [8,24])r[t].forEach((hit,k)=>counters[i][t][k]+=Number(hit));
      if(r[24][0]&&!baseline[24][0])paired[i][0]++;
      if(!r[24][0]&&baseline[24][0])paired[i][1]++;
    });
  }
  console.log(kind,"initial y",initial,"samples",N,headers);
  modes.forEach((m,i)=>console.log(m.name,JSON.stringify(counters[i]),"discordant",paired[i]));
}
