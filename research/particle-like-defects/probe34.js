"use strict";
// Probe 34: first natural stretches on already-growing host graphs.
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



const H=24, TRIALS=10000, N0=36;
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

function graph(n,span){
 const adj=Array.from({length:n},()=>new Set());
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  if(Math.min(j-i,n-j+i)<=span){adj[i].add(j);adj[j].add(i);}
 }
 return adj;
}
function addVertex(g,a,b,scheme){
 const n=g.length;
 let next=new Set([a,b]);
 if(scheme==="clique"){for(let j=0;j<n;j++)next.add(j);}
 if(scheme==="common"){for(const j of g[a])if(g[b].has(j))next.add(j);}
 if(scheme==="union"){for(const j of g[a])next.add(j);for(const j of g[b])next.add(j);}
 g.push(next);for(const j of next)g[j].add(n);
}
function take(c,s,L){
 const n=c.length;
 for(let j=0;j<Math.floor(L/2);j++){
  const a=mod(s+j,n),b=mod(s+L-1-j,n);
  [c[a],c[b]]=[c[b],c[a]];
 }
}
function eligible(g,c,s,L){
 const n=c.length, a=c[mod(s-1,n)],b=c[s],u=c[mod(s+L-1,n)],d=c[mod(s+L,n)];
 return g[a].has(u)&&g[b].has(d);
}
const options=new Map();
function pool(v){
 const key=packed(v);
 if(!options.has(key))options.set(key,[...get(v,4),...get(v,"both")].map(e=>({...e,d:offset(v,e)})));
 return options.get(key);
}
function bits(c,colour){return c.map(x=>colour[x]).join("");}
function bitvec(v,p){const w=LIT(v);return p?w.slice(-p)+w.slice(0,-p):w;}
function checkCycle(c,g){
 for(let j=0;j<c.length;j++)if(!g[c[j]].has(c[(j+1)%c.length]))throw Error("active cycle uses a missing edge");
}
function frozen(span){
 const v0=[11,2,3,3,11,6],g=graph(36,span),c=Array.from({length:36},(_,i)=>i);
 const colour=[...LIT(v0)];
 const picks=[[9,4],[8,5],[9,5]];
 let v=v0,p=0,full=true,trace=[];
 for(const [slot,L] of picks){
   const e=pool(v).find(e=>mod(p+e.slot,36)===slot&&e.L===L);
   if(!e)throw Error("missing visible loop move");
   const legal=eligible(g,c,slot,L);
   const oldPair=[c[mod(slot-1,36)],c[slot],c[mod(slot+L-1,36)],c[mod(slot+L,36)]];
   const count=pool(v).filter(e=>eligible(g,c,mod(p+e.slot,36),e.L)).length;
   trace.push({v,p,slot,L,legal,count,add:[[oldPair[0],oldPair[2]],[oldPair[1],oldPair[3]]]});
   if(!legal){full=false;break;}
   take(c,slot,L);p=mod(p+e.d,36);v=e.u;
   checkCycle(c,g);
   if(bits(c,colour)!==bitvec(v,p)||!eligible(g,c,slot,L))throw Error("literal flip or inverse failed");
 }
 const initial=Array.from({length:36},(_,i)=>i);
 const admissible=a=>pool(v0).filter(e=>eligible(g,a,e.slot,e.L)).map(e=>[e.L,e.slot]);
 return {span,trace,full,startMoves:admissible(initial),returnMoves:full?admissible(c):null,bitClosed:full&&bits(c,colour)===LIT(v0),vertexClosed:full&&c.every((x,i)=>x===i),changedSlots:c.map((x,i)=>x!==i?i:-1).filter(x=>x>=0)};
}

const order=x=>String(x.c)+"/"+x.p+"/"+String(x.v);
function legal(g,x){
 const es=[];
 for(const e of pool(x.v)){
  const i=mod(x.p+e.slot,x.c.length);
  if(eligible(g,x.c,i,e.L))es.push({...e,i});
 }
 return es;
}
function step(x,e){
 const c=x.c.slice();
 take(c,e.i,e.L);
 return {v:e.u,p:mod(x.p+e.d,c.length),c};
}

const N=18000,ROLL=2400,PREP=12,M=28,CAP_ROOTS=6;
const copy=g=>g.map(a=>new Set(a));
function grow(x,g,R,scheme){
 const [v,off]=G(x.v,R),n=x.c.length,ip=mod(x.p+off,n);
 const c=x.c.slice(),a=c[mod(ip-1,n)],b=c[ip];
 addVertex(g,a,b,scheme);c.splice(ip,0,n);
 return {v,c,p:mod(x.p+Number(ip<=x.p),n+1)};
}
function repair(root,R,scheme,target,ceil){
 let hits=0;
 for(let k=0;k<ROLL;k++){
  let x=step(root.x,root.first[Math.floor(R()*root.first.length)]),g=null;
  for(let t=1;t<=6;t++){
   if(shape(x.v)===target){hits++;break;}
   if(t===6||width(x.v)>ceil)break;
   if(!g)g=copy(root.g);
   x=grow(x,g,R,scheme);
   if(shape(x.v)===target){hits++;break;}
   if(width(x.v)>ceil)break;
   const opts=legal(g,x);
   if(opts.length)x=step(x,opts[Math.floor(R()*opts.length)]);
  }
 }
 return hits/ROLL;
}
function hash(s){
 let h=2166136261;
 for(let j=0;j<s.length;j++)h=Math.imul(h^s.charCodeAt(j),16777619);
 return h>>>0;
}
// A fingerprint of the entire labelled state, not just its visible word.
const fingerprint=(x,g)=>x.c.join(",")+"/"+g.map(es=>[...es].sort((a,b)=>a-b).join(",")).join(";");
function measure(seed,scheme,tag){
 const v0=seed,goal=shape(v0),W=width(v0),ceil=W+2,g0=graph(36,6);
 const seedWord=LIT(v0),start={v:v0,p:0,c:Array.from({length:36},(_,i)=>i)};
 const R=rand(3387121+68251*tag), T=rand(1596623+7817*tag);
 const groups=new Map(), counts={n:N,firstExits:0,qualified:0,eligible:0},stats=[];
 for(let j=0;j<N;j++){
  let x=start,g=copy(g0);
  for(let t=1;t<=PREP;t++){
   x=grow(x,g,R,scheme);
   if(width(x.v)>W+1){counts.firstExits++;break;}
   const opts=legal(g,x);
   if(!opts.length)continue;
   const e=opts[Math.floor(R()*opts.length)], y=step(x,e);
   if(width(y.v)>W+1){
    counts.firstExits++;
    if(shape(x.v)===goal&&e.L===4&&e.u[2]===x.v[2]+2&&width(y.v)===ceil){
     counts.qualified++;
     const first=legal(g,y).filter(z=>!(z.i===e.i&&z.L===e.L));
     if(first.length){
      counts.eligible++;
      // Also match the coordinates of the excluded immediate undo. Length in the word fixes the growth age.
      const word=bitvec(y.v,y.p), key=word+"|"+e.i;
      let group=groups.get(key);
      if(!group){group={seen:new Set(),roots:[]};groups.set(key,group);}
      if(group.roots.length<CAP_ROOTS){
       const f=fingerprint(y,g);
       if(!group.seen.has(f)){
        group.seen.add(f);
        checkCycle(y.c,g);
        const shrink=first.filter(z=>width(z.u)<ceil).length/first.length;
        const delta=first.reduce((a,z)=>a+ceil-width(z.u),0)/first.length;
        group.roots.push({x:y,g,first,shrink,delta,degree:first.length+1});
       }
      }
     }
    }
    break;
   }
   x=y;
  }
 }
 // Selection uses only visible bits, clock-compatible undo coordinate, and enough distinct roots.
 const eligible=[...groups].filter(([k,g])=>g.roots.length>=3);
 eligible.sort((a,b)=>hash(a[0])-hash(b[0])||a[0].localeCompare(b[0]));
 for(const [k,g] of eligible.slice(0,M)){
  const results=g.roots.map(r=>({shrink:r.shrink,delta:r.delta,degree:r.degree,
    p:repair(r,T,scheme,goal,ceil),v:r.x.v,c:r.x.c,p0:r.x.p}));
  stats.push({key:k,n:results[0].c.length,results});
 }
 const rank={shrink:[0,0,0],delta:[0,0,0],degree:[0,0,0]},maxGap={diff:0},badShrink={diff:0};
 let pairs=0,close=0,roots=0;const ages=[];
 for(const g of stats){
   roots+=g.results.length;ages.push(g.n);
   for(let j=0;j<g.results.length;j++)for(let k=j+1;k<g.results.length;k++){
     const [a,b]=[g.results[j],g.results[k]],d=a.p-b.p;
     if(Math.abs(d)<.05){close++;continue;}
     pairs++;
     for(const f of Object.keys(rank)){
       const p=a[f]-b[f];
       rank[f][Math.abs(p)<1e-10?2:p*d>0?0:1]++;
     }
     if(Math.abs(d)>maxGap.diff)Object.assign(maxGap,{diff:Math.abs(d),n:g.n,a,b});
     if((a.shrink-b.shrink)*d<0&&Math.abs(d)>badShrink.diff)
        Object.assign(badShrink,{diff:Math.abs(d),n:g.n,a,b});
   }
 }
 return {seed,scheme,counts,totalGroups:groups.size,eligibleGroups:eligible.length,scored:stats.length,roots,ages:[Math.min(...ages),Math.max(...ages)],pairs,close,rank,maxGap,badShrink};
}
function main(){
 const result=[];
 for(const [i,v] of [[11,2,3,3,11,6],[11,2,2,3,12,6]].entries())
 for(const [j,k] of ["common","union"].entries())result.push(measure(v,k,2*i+j));
 return result;
}
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
