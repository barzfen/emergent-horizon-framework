"use strict";
// Probe 33: matched exact-visible histories and hidden chord repair predictions.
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
function prep(g,v0,depth,slot){
 const start={v:v0,p:0,c:Array.from({length:36},(_,j)=>j)};
 let map=new Map([[order(start),{...start,path:[]}]]);
 for(let t=1;t<=depth;t++){
   const nxt=new Map();
   for(const x of map.values()){
     for(const e of legal(g,x)){
       if(width(e.u)>12)continue;
       const y=step(x,e);
       const key=order(y);
       if(!nxt.has(key))nxt.set(key,{...y,path:[...x.path,[e.i,e.L]]});
     }
   }
   map=nxt;
 }
 const matches=[];
 const colour=[...LIT(v0)];
 for(const x of map.values()){
   if(!same(x.v,v0)||x.p!==0)continue;
   const hit=legal(g,x).find(e=>e.L===4&&e.i===slot&&width(e.u)===width(x.v)+2&&e.u[2]>x.v[2]);
   if(!hit)continue;
   const y=step(x,hit);
   checkCycle(y.c,g);
   if(bits(y.c,colour)!==bitvec(y.v,y.p)||!eligible(g,y.c,slot,4))throw Error("invalid forced stretch");
   matches.push({...y,path:x.path});
 }
 return {roots:matches,frontier:map.size};
}
function analyser(g,target,ceil,slot){
 const states=new Map(),moveMemo=new Map();
 function moves(x){
  const k=order(x);
  if(!moveMemo.has(k))moveMemo.set(k,legal(g,x));
  return moveMemo.get(k);
 }
 function hit(x,h,goal){
  if(goal==="shape"?shape(x.v)===target:width(x.v)<=8)return 1;
  if(!h||width(x.v)>ceil)return 0;
  const k=order(x)+"|"+goal+"|"+h;
  if(states.has(k))return states.get(k);
  const opts=moves(x);let p=0;
  for(const e of opts)p+=hit(step(x,e),h-1,goal)/opts.length;
  states.set(k,p);return p;
 }
 function root(x){
  const all=moves(x),opts=all.filter(e=>!(e.i===slot&&e.L===4));
  if(all.length!==opts.length+1)throw Error("inverse was absent");
  const strict=(h,goal)=>opts.reduce((s,e)=>s+hit(step(x,e),h-1,goal),0)/(opts.length||1);
  return {
    all:all.length,opts:opts.length,shrink:opts.filter(e=>width(e.u)<width(x.v)).length/(opts.length||1),
    undo:1/all.length,two:strict(2,"shape"),four:strict(4,"shape"),six:strict(6,"shape"),
    widthSix:strict(6,"width"),ordinary:hit(x,6,"shape")
  };
 }
 return root;
}
function cmp(xs,key){
 let right=0,wrong=0,tie=0,truthTie=0;
 for(let j=0;j<xs.length;j++)for(let k=j+1;k<xs.length;k++){
   const dx=xs[j].six-xs[k].six,dy=xs[j][key]-xs[k][key];
   if(Math.abs(dx)<1e-10)truthTie++;
   else if(Math.abs(dy)<1e-10)tie++;
   else if(dx*dy>0)right++;
   else wrong++;
 }
 return {right,wrong,tie,truthTie};
}
function main(){
 const out=[];
 const v0=[11,2,3,3,11,6];
 for(const span of [5,6,7,18]){
   const g=graph(36,span),slot=9;
   const {roots,frontier}=prep(g,v0,6,slot);
   const evaluate=analyser(g,shape(v0),10,slot);
   const n=roots.length,M=64;
   // Evenly spaced in deterministic enumeration order, with no use of outcomes in sampling.
   const selected=n<=M?roots:Array.from({length:M},(_,j)=>roots[Math.floor(j*n/M)]);
   const rows=selected.map(x=>({...evaluate(x),c:x.c,path:x.path,v:x.v,p:x.p}));
   out.push({span,n,frontier,rows,rank:Object.fromEntries(["all","shrink","two","four"].map(k=>[k,cmp(rows,k)]))});
 }
 return out;
}
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
