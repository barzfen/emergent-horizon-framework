"use strict";
// +/-1, +/-i, +/-j, +/-k encoded as +/-1, +/-2, +/-3, +/-4.
const M=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]];
const mul=(a,b)=>Math.sign(a)*Math.sign(b)*M[Math.abs(a)-1][Math.abs(b)-1];
const check=(ok,s)=>{if(!ok)throw Error(s);};
const G=[2,3,4];
function enumerate(states,step){
 const runs=[],p=[1],gs=[],used=new Set(p);
 function walk(){
  for(const g of G){const v=step(p.at(-1),g);
   if(p.length===states){if(v===1)runs.push({path:[...p,1],generators:[...gs,g]});continue;}
   if(used.has(v))continue;
   used.add(v);p.push(v);gs.push(g);walk();used.delete(v);p.pop();gs.pop();
  }
 }
 walk();return runs;
}
const quotient=enumerate(4,(v,g)=>Math.abs(mul(v,g)));
const full=enumerate(8,mul);
const product=xs=>xs.reduce(mul,1);
const lift=xs=>xs.reduce((a,g)=>[...a,mul(a.at(-1),g)],[1]);
for(const t of quotient){
 check(product(t.generators)===-1,"positive four-tour");
 const twice=lift([...t.generators,...t.generators]);
 check(twice.at(-1)===1&&new Set(twice.slice(0,-1)).size===8,"two-lap Hamiltonian lift");
 for(let mask=0;mask<8;mask++){
  const gs=t.generators.map(g=>(mask&(1<<(g-2)))?-g:g);
  check(product(gs)===-1,"uniform sign change");
 }
}
const pairs=[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];
const undirected=quotient.filter(t=>t.path[1]<t.path[3]);
const inverseHist={};let trivialExample,allNegExample;
// Choose one sign per unoriented edge in the low-to-high direction;
// a reverse traversal uses its exact inverse, hence opposite sign.
for(let mask=0;mask<64;mask++){
 const results=undirected.map(t=>{
  const gs=t.generators.map((g,i)=>{
   const v=t.path[i],w=t.path[i+1];
   const k=pairs.findIndex(([a,b])=>a===Math.min(v,w)&&b===Math.max(v,w));
   const sign=(mask&(1<<k))?-1:1;
   return sign*(v<w?g:-g);
  });
  return {path:t.path,gs,sign:product(gs)};
 });
 const n=results.filter(x=>x.sign===-1).length;
 inverseHist[n]=(inverseHist[n]??0)+1;
 if(n===0&&!trivialExample)trivialExample={mask,results};
 if(n===3&&!allNegExample)allNegExample={mask,results};
}
check(quotient.length===6&&full.every(t=>product(t.generators)===1),"tour checks");
console.log(JSON.stringify({quotient,fullCount:full.length,liftExample:lift([...quotient[0].generators,...quotient[0].generators]),inverseHist,trivialExample,allNegExample},null,2));