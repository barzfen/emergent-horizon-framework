"use strict";
// Probe 32: uniform admissible chord-pair proposals on a host graph.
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
function metrics(){return {n:0,all:[0,0,0],host:[0,0,0],after:[0,0,0],move:0,hold:0,compact:0,movedAndCompact:0,lossGrow:0,lossFlip:0};}
function run(scheme,span,growing,clock,seed,v0){
 const R=rand(seed),m=metrics(),target=shape(v0);
 for(let j=0;j<TRIALS;j++){
   let v=v0,p=0,K=0,base=0,active=false,changed=false;
   const c=Array.from({length:36},(_,i)=>i),g=graph(36,span),colour=[...LIT(v0)];
   m.n++;
   function tick(){
     if(active)return;
     if(shape(v)!==target){changed=true;return;}
     if(changed&&Math.abs(K-base)>=2){active=true;m.move++;}
     changed=false;base=K;
   }
   for(let t=0;t<H;t++){
     if(growing){
       const [u,i]=G(v,R),ip=mod(p+i,c.length),left=c[mod(ip-1,c.length)],right=c[ip];
       if(colour[left]!==colour[right])throw Error("growth did not split a homogeneous edge");
       addVertex(g,left,right,scheme);colour.push(colour[left]);c.splice(ip,0,c.length);
       p+=Number(ip<=p);v=u;
       if(width(v)>cap){m.lossGrow++;break;}
       if(j<25&&bits(c,colour)!==bitvec(v,p))throw Error("literal insertion mismatch");
       tick();
     }
     const all=pool(v),allowed=[];
     for(const e of all){
       const i=Math.sign(width(e.u)-width(v))+1; m.all[i]++;
       const slot=mod(p+e.slot,c.length);
       if(eligible(g,c,slot,e.L)){m.host[i]++;allowed.push(e);}
     }
     // The attempt control picks uniformly among both lengths' n slots; each legal route
     // has probability 1/(2n). The jump clock conditions on some legal route being picked.
     let e=null;
     if(clock==="jump"){
       if(allowed.length)e=allowed[Math.floor(R()*allowed.length)];
     }else{
       const k=Math.floor(R()*2*c.length);
       const L=k<c.length?4:5;
       e=allowed.find(w=>w.L===L&&mod(p+w.slot,c.length)===k%c.length);
     }
     if(!e)m.hold++;
     else{
       const n=c.length,slot=mod(p+e.slot,n),delta=e.d+e.u[0]-v[0];
       m.after[Math.sign(width(e.u)-width(v))+1]++;
       take(c,slot,e.L);p=mod(p+e.d,n);v=e.u;K+=delta;
       if(j<25){
         checkCycle(c,g);
         if(bits(c,colour)!==bitvec(v,p)||!eligible(g,c,slot,e.L))throw Error("micro move inverse mismatch");
       }
       if(width(v)>cap){m.lossFlip++;break;}
       tick();
     }
     if(t===H-1){m.compact++;if(active)m.movedAndCompact++;}
   }
 }
 if(m.compact+m.lossGrow+m.lossFlip!==m.n)throw Error("outcome mass mismatch");
 return {scheme,span,growing,clock,seed:v0,m};
}
function main(){
 const rows=[],v=[11,2,3,3,11,6], alt=[11,2,2,3,12,6];
 const configs=[
   ["clique",18,false,"jump",v],["frozen",5,false,"jump",v],["frozen",6,false,"jump",v],
   ["clique",18,true,"jump",v],["common",5,true,"jump",v],["union",5,true,"jump",v],
   ["clique",18,true,"attempt",v],["common",5,true,"attempt",v],["union",5,true,"attempt",v],
   ["clique",18,true,"jump",alt],["common",5,true,"jump",alt],["union",5,true,"jump",alt]
 ];
 configs.forEach(([scheme,span,growing,clock,seed],i)=>rows.push(run(scheme,span,growing,clock,8820917+17581*i,seed)));
 return {frozen:[4,5,6,7,18].map(frozen),rows};
}
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
