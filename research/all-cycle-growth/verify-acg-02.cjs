"use strict";

function check(ok, label) {
  if (!ok) throw new Error(label);
}
const edge = (a, b) => [Math.min(a,b), Math.max(a,b)].join("-");
function graph(n, es) {
  const adj = Array.from({length:n},()=>new Set());
  for (const e of es) {
    const [a,b] = e.split("-").map(Number);
    adj[a].add(b); adj[b].add(a);
  }
  return {n, es:new Set(es), adj};
}

function cycles(g) {
  const out = [], path = [0], used = new Set(path);
  function visit(last) {
    if (path.length === g.n) {
      if (g.adj[last].has(0) && path[1] < last) out.push([...path]);
      return;
    }
    for (const v of g.adj[last]) if (!used.has(v)) {
      path.push(v); used.add(v);
      visit(v);
      used.delete(v); path.pop();
    }
  }
  visit(0);
  return out;
}
const pathEdges = p => p.map((x,i)=>edge(x,p[(i+1)%p.length]));
function grow(g, selected) {
  // Synchronous update, all common neighbours taken from the pre-growth graph.
  // Retain old edges and add no edges between the newborn vertices.
  const es = new Set(g.es);
  let n = g.n;
  for (const e of [...new Set(selected)].sort()) {
    check(g.es.has(e), "must select existing edge");
    const [a,b] = e.split("-").map(Number);
    const ns = [a,b,...[...g.adj[a]].filter(w=>g.adj[b].has(w))];
    for (const w of ns) es.add(edge(w,n));
    n++;
  }
  return graph(n,es);
}

// A permutation is certified on every unordered pair, including non-edges.
function isIso(a,b,p) {
  if (a.n!==b.n || p.length!==a.n || new Set(p).size!==a.n ||
      p.some(x=>!Number.isInteger(x)||x<0||x>=b.n)) return false;
  for(let i=0;i<a.n;i++) for(let j=i+1;j<a.n;j++)
    if(a.adj[i].has(j)!==b.adj[p[i]].has(p[j])) return false;
  return true;
}
function cycleMap(g,a,b) {
  // Every map carrying a cycle to another follows a cyclic shift or reversal.
  for(const dir of [1,-1]) for(let off=0;off<g.n;off++) {
    const p=Array(g.n);
    a.forEach((v,i)=>p[v]=b[(off+dir*i+g.n)%g.n]);
    if(isIso(g,g,p)) return p;
  }
  return null;
}
function splitData(g,cyc) {
  const sorted=pathEdges(cyc).sort(), child=grow(g,sorted);
  const ids=new Map(sorted.map((e,i)=>[e,g.n+i]));
  const expanded=cyc.flatMap((v,i)=>[v,ids.get(edge(v,cyc[(i+1)%g.n]))]);
  check(new Set(expanded).size===child.n && pathEdges(expanded).every(e=>child.es.has(e)),
        "explicit spanning cycle survived");
  return {child,ids,expanded};
}
function sweep(g) {
  const choices=cycles(g);
  check(choices.length>0,"input must have a spanning cycle");
  const representative=splitData(g,choices[0]), certs=[];
  for(const cyc of choices) {
    const candidate=splitData(g,cyc);
    const p=cycleMap(g,choices[0],cyc);
    check(p!==null,"new parent cycle orbit");
    const q=[...p];
    for(const [e,id] of representative.ids) {
      const [x,y]=e.split("-").map(Number);
      q[id]=candidate.ids.get(edge(p[x],p[y]));
    }
    check(isIso(representative.child,candidate.child,q),"unlabelled child isomorphism");
    certs.push({chosen:cyc,parentPermutation:p,childPermutation:q});
  }
  return {choices,certs,representative};
}
const triangle=graph(3,["0-1","0-2","1-2"]);
const first=grow(triangle,pathEdges(cycles(triangle)[0]));
const round1=sweep(first);
check(round1.choices.length===6,"six-node count");
const second=round1.representative.child;
const round2=sweep(second);
check(round2.choices.length===48,"twelve-node count");
const third=round2.representative.child;
const branchChecks=round1.choices.map(cyc=>{
  const g=splitData(first,cyc).child;
  const local=sweep(g);
  check(local.choices.length===48,"each first branch has 48 choices");
  // Lift the already certified first-round isomorphism onto a corresponding
  // specific cycle, then verify that result against the common 24-vertex graph.
  const p=round1.certs.find(c=>c.chosen===cyc).childPermutation;
  const chosen=round2.choices[0].map(x=>p[x]);
  const mapped=splitData(g,chosen);
  const q=[...p];
  for(const [e,id] of round2.representative.ids) {
    const [x,y]=e.split("-").map(Number);
    q[id]=mapped.ids.get(edge(p[x],p[y]));
  }
  check(isIso(third,mapped.child,q),"same global child class across branches");
  return local.choices.length;
});
const info=(g)=>({vertices:g.n,edges:g.es.size});
check(third.n===24&&third.es.size===96,"second grown graph size");
console.log(JSON.stringify({round1:{parent:info(first),child:info(second),choices:6,childClasses:1,certificates:round1.certs},
 round2:{parent:info(second),child:info(third),choices:48,childClasses:1,allLabelledHistories:branchChecks.reduce((a,b)=>a+b,0),
 certificates:round2.certs,spanningCycle:round2.representative.expanded}},null,2));