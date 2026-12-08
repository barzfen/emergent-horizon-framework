"use strict";
// Probe 16: complete compact-shape sweep at a fixed set of flank placements.
const key=v=>v.join(",");
const width=v=>v[1]+v[2]+v[3];
const literal=v=>v.map((k,i)=>String(i%2).repeat(k)).join("");
function canonical(s){return [...s].map((_,i)=>s.slice(i)+s.slice(0,i)).sort()[0];}
function moves(v){
 const rows=[];let start=0,n=v.reduce((a,b)=>a+b);
 for(let i=0;i<6;i++){
   const k=v[i],l=(i+5)%6,r=(i+1)%6,d=4-k;
   if(k===2||k===3)for(const [from,to,slot] of [[l,r,(start-d+n)%n],[r,l,start]]){
      if(v[from]>=2+d){
         const u=v.slice();u[from]-=d;u[to]+=d;
         rows.push({u,slot});
      }
   }
   start+=k;
 }
 return rows;
}
function checkLiteral(v,edges){
 const s=literal(v), found=[];
 for(let j=0;j<s.length;j++){
    const u=s.slice(j)+s.slice(0,j);
    const a=u.slice(0,4).split("").reverse().join("")+u.slice(4);
    let wall=0,valid=true;
    for(let i=0;i<a.length;i++){
      const prev=a[(i+a.length-1)%a.length],next=a[(i+1)%a.length];
      if(a[i]!==next)wall++;
      if(a[i]!==prev&&a[i]!==next)valid=false;
    }
    if(u!==a&&wall===6&&valid)found.push(canonical(a));
 }
 const expected=edges.map(({u})=>canonical(literal(u)));
 if(found.sort().join("|")!==expected.sort().join("|"))throw Error("literal edges disagree");
}


const cap=9, N=36, MAX=N*2;
const show=[['flat',()=>0],['attract23',v=>v.filter(k=>k<=3).length]];
const candidates=[];
for(let a=2;a<=5;a++)for(let g=2;g<=5;g++)for(let b=2;b<=5;b++){
 if(a+g+b>cap)continue;
 const v5=11-a-b, zeros=25-g, mid=Math.floor(zeros/2);
 for(const shift of [-2,0,2])candidates.push({shape:[a,g,b],shift,
    v:[mid+shift,a,g,b,zeros-mid-shift,v5]});
}
if(candidates.length!==60)throw Error("unexpected shape count");
function packed(v){return v[0]+v[1]*128+v[2]*16384+v[3]*2097152+v[4]*268435456+v[5]*34359738368;}
function sums(v){return v.reduce((a,b)=>a+b,0);}
function world(name,score){
 const fixedMemo=Array.from({length:25},()=>new Map());
 const gMemo=Array.from({length:MAX+1},()=>new Map());
 function weights(v){
   const es=moves(v), old=score(v);let z=0;
   if(!es.length)return [{u:v,p:1}];
   for(const e of es){e.p=2**Math.min(0,score(e.u)-old);z+=e.p;}
   for(const e of es)e.p/=z;
   return es;
 }
 function fixed(v,t){
   if(width(v)>cap)return 0;
   if(!t)return 1;
   const code=packed(v), m=fixedMemo[t];
   if(m.has(code))return m.get(code);
   let r=0;
   for(const {u,p} of weights(v))r+=p*fixed(u,t-1);
   m.set(code,r);
   return r;
 }
 function births(v){
   const result=[];let z=0;
   for(let i=0;i<6;i++){
      const q=Math.max(0,v[i]-3);if(!q)continue;
      const u=v.slice();u[i]++;result.push({u,q,i});z+=q;
   }
   if(!z)throw Error("growth stuck");
   for(const x of result)x.q/=z;
   return result;
 }
 function grow(v,end=MAX){
   const n=sums(v);
   if(width(v)>cap)return 0;
   if(n===end)return 1;
   const code=packed(v), m=gMemo[n];
   if(end===MAX&&m.has(code))return m.get(code);
   let r=0;
   for(const {u,q} of births(v)){
      if(width(u)>cap)continue;
      for(const {u:w,p} of weights(u))r+=q*p*grow(w,end);
   }
   if(end===MAX)m.set(code,r);
   return r;
 }
 function motion(start,withGrowth,horizon){
   let pending=new Map();
   const add=(map,v,d,m)=>{
      const key=packed(v)*256+d+128;
      const x=map.get(key);
      if(x)x.m+=m;else map.set(key,{v,d,m});
   };
   // d is the summed reversal-only change in the zero gap v0.
   // A growth insertion in v0 does not contribute to the displacement.
   add(pending,start,0,1);
   let ever=0,through=0;
   for(let t=1;t<=horizon;t++){
      const next=new Map();
      for(const {v,d,m} of pending.values()){
         const options=withGrowth?births(v):[{u:v,q:1}];
         for(const {u,q} of options){
            if(width(u)>cap)continue;
            for(const {u:w,p} of weights(u)){
               if(width(w)>cap)continue;
               const delta=d+w[0]-u[0], mass=m*q*p;
               if(Math.abs(delta)>=2&&w[1]===start[1]&&w[2]===start[2]&&w[3]===start[3]){
                  ever+=mass;
                  through+=mass*(withGrowth?grow(w):fixed(w,horizon-t));
               }else add(next,w,delta,mass);
            }
         }
      }
      pending=next;
   }
   return {ever,through};
 }
 const rows=[];
 for(const seed of candidates){
   const {v,shape,shift}=seed;
   const f=fixed(v,24), g=grow(v);
   // Use the whole sweep for fixed-ring motion. Three predeclared separated
   // interiors get the costlier complete growing joint-motion calculation.
   const m=motion(v,false,24);
   const test=shift===0&&["2,2,2","2,3,3","2,5,2"].includes(String(shape));
   const gm=test?motion(v,true,36):null;
   if(m.through>f+1e-12||gm&&gm.through>g+1e-12)throw Error("joint exceeds survival");
   rows.push({shape,shift,seed:v,f,g,m,gm});
 }
 return {name,rows,states:gMemo.reduce((a,m)=>a+m.size,0)};
}
function transportReachable(v,shape){
 const q=[v],seen=new Set([packed(v)]);
 let possible=false;
 for(let i=0;i<q.length;i++)for(const {u} of moves(q[i])){
   if(width(u)>cap)continue;
   if(Math.abs(u[0]-v[0])>=2&&String(u.slice(1,4))===String(shape))possible=true;
   if(!seen.has(packed(u))){seen.add(packed(u));q.push(u);}
 }
 return {shape,possible,states:q.length};
}
const reach=candidates.map(({v,shape})=>transportReachable(v,shape));
if(reach.filter(r=>!r.possible).length!==18)throw Error("transport obstruction changed");
for(const row of reach)if(!row.possible&&row.states!==2)throw Error("component changed");
for(const {v,shift} of candidates)if(shift===0)checkLiteral(v,moves(v));
for(const [name,score] of show)console.log(JSON.stringify(world(name,score)));
console.log(JSON.stringify({unreachable:reach.filter(r=>!r.possible)}));
