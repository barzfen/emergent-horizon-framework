"use strict";
// Probe 30: local downweighting of two-site transfers, no rule sees kink identity.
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



const H=48, TRIALS=85000, N0=36;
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

const law=[new Map(),new Map(),new Map()];
const clipped=v=>v.reduce((a,b)=>a+Math.min(b,6),0);
function isFlip(v,e){
 if(e.L!==4)return false;
 const w=LIT(v).repeat(2).slice(e.slot,e.slot+4);
 return w==="0011"||w==="1100";
}
function discount(v,e,mode){
 if(!mode||!isFlip(v,e))return 1;
 return mode===2||clipped(e.u)>clipped(v)?.25:1;
}
function weights(v,mode){
 const key=packed(v),m=law[mode];
 if(!m.has(key)){
   const a=get(v,4),b=get(v,"both"),q=score(v);
   const build=arr=>{
     let acc=0;
     const es=arr.map(e=>({...e,c:acc+=2**Math.min(0,score(e.u)-q)*discount(v,e,mode),delta:offset(v,e),hit:isFlip(v,e)}));
     return [es,acc];
   };
   m.set(key,[build(a),build(b)]);
 }
 return m.get(key);
}
function F(v,R,mode){
 const [a,b]=weights(v,mode),use=b[1]&&(!a[1]||R()<.25)?b:a;
 if(!use[1])return {u:v,L:0,delta:0,hit:false};
 const f=R()*use[1];
 return use[0].find(e=>e.c>f);
}
function checkBias(){
 // Width 8 -> 10 stretch and the exact inverse in the opposite direction.
 const v=[11,2,3,3,11,6],e=get(v,4).find(e=>e.slot===9);
 const rev=get(e.u,4).find(f=>f.slot===9&&same(f.u,v));
 if(!rev||discount(v,e,1)!==.25||discount(e.u,rev,1)!==1)throw Error("local bias does not distinguish stretch from inverse");
 for(const mode of [0,1,2]){
   const V=v.map(x=>x);V.push(V.shift());
   const target=get(V,4).find(f=>same(f.u,[...e.u.slice(1),e.u[0]]));
   if(!target||discount(V,target,mode)!==discount(v,e,mode))throw Error("colour/rotation symmetry failed");
 }
}
function run(seed,growing,mode,rng){
 const R=rand(rng), target=shape(seed);
 const stats=h=>({h,compact:0,one:0,two:0,oneCompact:0,twoCompact:0,pinTwo:0,afterLoss:0,afterFlipGap:0,otherReversalExit:0,growthExit:0,noMove:0});
 const a=stats(24),b=stats(48);
 let baselineStep=null;
 const [x,y]=weights(seed,mode);
 const sum=(es,z)=>es[0].reduce((t,e,i)=>t+(width(e.u)>cap?(e.c-(i?es[0][i-1].c:0))/es[1]*z:0),0);
 baselineStep=sum(x,y[1]&&x[1]?.75:1)+sum(y,y[1]&&x[1]?.25:1);
 for(let q=0;q<TRIALS;q++){
  const sites=Array.from({length:N0},(_,i)=>i);
  let v=seed,p=0,K=0,baseK=0,baseId=v[0],deformed=false,cycles=0,stillRef=true;
  const checkRef=()=>{
    if(v[5]!==seed[5])return false;
    for(let j=0;j<v[5];j++)if(sites[mod(p-v[5]+j,sites.length)]!==N0-v[5]+j)return false;
    return true;
  };
  function update(){
   if(stillRef)stillRef=checkRef();
   if(shape(v)!==target){deformed=true;return;}
   const id=sites[mod(p+v[0],sites.length)];
   if(deformed&&Math.abs(K-baseK)>=2&&id!==baseId){
     cycles++;
     if(cycles===1){b.one++;if(t<=24)a.one++;}
     if(cycles===2){b.two++;if(t<=24)a.two++;if(stillRef){b.pinTwo++;if(t<=24)a.pinTwo++;}}
   }
   deformed=false;baseK=K;baseId=id;
  }
  function exit(kind){
   for(const m of (t<=24?[a,b]:[b])){
     if(cycles>=1){
       m.afterLoss++;
       if(kind==="target")m.afterFlipGap++;
     }
     m[kind==="growth"?"growthExit":"otherReversalExit"]++;
   }
  }
  let t=1;
  for(;t<=H;t++){
   if(growing){
    const [u,i]=G(v,R);
    if(width(u)>cap){exit("growth");break;}
    const ip=mod(p+i,sites.length);sites.splice(ip,0,sites.length);p+=Number(ip<=p);v=u;update();
   }
   const e=F(v,R,mode);
   if(!e.L){b.noMove++;if(t<=24)a.noMove++;}
   if(width(e.u)>cap){exit(e.hit&&e.u[2]>v[2]?"target":"other");break;}
   K+=e.delta+e.u[0]-v[0];p=mod(p+e.delta,sites.length);v=e.u;update();
   if(t===24||t===48){const z=t===24?a:b;z.compact++;if(cycles>=1)z.oneCompact++;if(cycles>=2)z.twoCompact++;}
  }
 }
 for(const m of [a,b])if(m.compact+m.otherReversalExit+m.growthExit!==TRIALS)throw Error("counts do not balance");
 return {seed,mode,growing,N:TRIALS,baselineStep,stats:[a,b]};
}
function main(){
 checkBias();const rows=[];
 for(const [i,v] of [[11,2,3,3,11,6],[11,2,2,3,12,6],[11,3,2,3,12,5]].entries()){
  check(v,4);check(v,5);
  for(const g of (i===0?[true,false]:[true]))for(let m=0;m<3;m++){
   rows.push(run(v,g,m,8174703+18749*i+17239*m+623671*Number(g)));
  }
 }
 return rows;
}
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
