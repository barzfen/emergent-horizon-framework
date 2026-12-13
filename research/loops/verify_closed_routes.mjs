// Run with: node research/loops/verify_closed_routes.mjs

function study(signs,depth=8){
 const n=signs.length,colors=[0]; for(let i=0;i<n-1;i++)colors.push((colors[i]+(signs[i]==="+"?1:2))%3);
 if((colors[n-1]+(signs[n-1]==="+"?1:2))%3!==0)throw Error("invalid signs "+signs);
 const start=String.fromCharCode(...Array.from({length:n},(_,i)=>i));
 const seen=new Map([[start,[]]]),q=[start];
 let cmp=0, equiv=0,level=0;
 const q4=Array.from({length:n},(_,i)=>Array.from({length:5},(_,j)=>(i+j)%n));
 // Two words are equivalent by free swaps of disjoint sign supports iff
 // their projections onto each dependent label pair, and single counts, agree.
 const invariant=(a,b)=>{
  for(let i=0;i<n;i++){
   if(a.filter(x=>x===i).length!==b.filter(x=>x===i).length)return false;
   for(let ds=1;ds<=3;ds++){
    const j=(i+ds)%n;
    if(a.filter(x=>x===i||x===j).join(",")!==b.filter(x=>x===i||x===j).join(","))return false;
   }
  }
  return true
 };
 for(let k=0;k<q.length;k++){
  let s=q[k],p=seen.get(s);level=Math.max(level,p.length);
  if(p.length===depth)continue;
  for(let i=0;i<n;i++){
   const [l,a,b,c,r]=q4[i];
   const ca=colors[s.charCodeAt(a)],cc=colors[s.charCodeAt(c)];
   if(ca===cc||colors[s.charCodeAt(l)]===cc||ca===colors[s.charCodeAt(r)])continue;
   const x=s.split("");[x[a],x[c]]=[x[c],x[a]];let y=x.join("");
   if(seen.has(y)){
     const prev=seen.get(y);
     if(prev.length!==p.length+1)continue;
     const cand=[...p,i];cmp++;
     if(!invariant(prev,cand))return {n,signs,colors,level,prev,cand,end:[...y].map(c=>c.charCodeAt(0)),states:seen.size,cmp};
     equiv++;
   } else {q.push(y);seen.set(y,[...p,i]);}
  }
 }
 return {n,signs,states:seen.size,cmp,equiv,level}
}

function replay(signs,path) {
    const n=signs.length, colors=[0];
    for(let i=0;i<n-1;i++) colors.push((colors[i]+(signs[i]==="+"?1:2))%3);
    const state=Array.from({length:n},(_,i)=>i), moved=Array(n).fill(0);
    const bonds=new Set();
    function record() {
        for(let i=0;i<n;i++) bonds.add([state[i],state[(i+1)%n]].sort((a,b)=>a-b).join(","));
    }
    record();
    for(const i of path) {
        const [l,a,c,r]=[0,1,3,4].map(j=>(i+j)%n);
        const x=colors[state[a]], y=colors[state[c]];
        check(x!==y&&colors[state[l]]!==y&&colors[state[r]]!==x,"illegal reversal");
        moved[state[a]]++; moved[state[c]]++;
        [state[a],state[c]]=[state[c],state[a]];
        record();
    }
    return {state,moved,bonds:[...bonds].sort()};
}
function check(ok,msg){if(!ok)throw Error(msg);}
function equal(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function balanced(s){
    let c=0, count=[0,0,0];
    for(const x of s){count[c]++; c=(c+(x==="+"?1:2))%3;}
    return count[0]===count[1]&&count[1]===count[2];
}
function scan(){
    const rows=[];
    for(let n=5;n<=15;n++) {
        let seeds=0, balancedSeeds=0, examples=0, balancedExamples=0;
        for(let i=0;i<2**n;i++) {
            const s=Array.from({length:n},(_,j)=>(i>>j&1)?"+":"-").join("");
            if((n+i.toString(2).replace(/0/g,"").length)%3) continue;
            if(Array.from({length:n},(_,j)=>s.slice(j)+s.slice(0,j)).some(r=>r<s)) continue;
            seeds++;
            const bal=balanced(s);
            if(bal) balancedSeeds++;
            if(study(s,6).prev){examples++; if(bal) balancedExamples++;}
        }
        rows.push({n,seeds,balancedSeeds,examples,balancedExamples});
    }
    return rows;
}
function main(){
    const s="++-+--", pa=[3,1,5], pb=[5,1,3];
    const witness=study(s,6);
    check(equal(witness.prev,pa)&&equal(witness.cand,pb),"shortest-path witness");
    const a=replay(s,pa), b=replay(s,pb);
    check(equal(a.state,b.state)&&equal(a.state,[0,1,4,3,2,5]),"endpoint");
    check(equal(a.bonds,b.bonds),"undirected bond archives differ");
    check(a.moved[2]===1&&b.moved[2]===2,"vertex 2 event counts");
    const closed=replay(s,[...pa,...pb.toReversed()]);
    check(equal(closed.state,[0,1,2,3,4,5])&&closed.moved[2]===3,"closed witness");
    const rows=scan();
    check(rows.reduce((a,b)=>a+b.seeds,0)===1604,"seed census");
    check(rows.reduce((a,b)=>a+b.balancedSeeds,0)===157,"balanced census");
    check(rows.every(row=>row.balancedExamples===0),"balanced control");
    check(equal(rows.filter(x=>x.examples>0).map(x=>x.n),[6,8]),"witness sizes");
    console.log(JSON.stringify({witness:{a,b,closed},rows},null,2));
}
main();
