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
const tri = graph(3,["0-1","0-2","1-2"]);
const first = grow(tri,pathEdges(cycles(tri)[0]));
const enumeration = cycles(first);
const eligible = [...new Set(enumeration.flatMap(pathEdges))].sort();
const all = grow(first,eligible);
const control = grow(first,pathEdges(enumeration[0]));
const allWitness = cycles(all), controlWitness = cycles(control);
const core = [0,1,2], intermediate=[3,4,5];
check(core.every(a=>intermediate.every(b=>first.adj[a].has(b))), "Step 1 K3,3 witness");
check(enumeration.length===6 && eligible.length===9 && eligible.every(e=>Number(e.split("-")[1])>=3), "Step 1 cycle coverage");
const rim = Array.from({length:all.n-first.n},(_,i)=>i+first.n);
check(rim.every(v=>[...all.adj[v]].every(w=>w<first.n)), "all newborn vertices independent");
check(rim.length > first.n && allWitness.length===0, "Path A violates invariant");
check(controlWitness.length>0,"single-cycle control");
const deg = g=>g.adj.map(s=>s.size).sort((a,b)=>a-b);
check(first.n===6 && first.es.size===12,"Step 1 metrics");
check(all.n===15 && all.es.size===48 && deg(all).join()=== "4,4,4,4,4,4,4,4,4,6,6,6,14,14,14","Path A metrics");
check(control.n===12 && control.es.size===36 && deg(control).join()=== "4,4,4,4,4,4,5,5,5,11,11,11","single-cycle metrics");
const report = {
  first:{nodes:first.n,edges:first.es.size,degrees:deg(first),cycles:enumeration,eligible,k33:[core,intermediate]},
  all:{nodes:all.n,edges:all.es.size,degrees:deg(all),cycles:allWitness.length,independent:rim},
  single:{nodes:control.n,edges:control.es.size,degrees:deg(control),cycles:controlWitness.length,chosen:enumeration[0],witness:controlWitness[0]},
  edgeLists:{first:[...first.es].sort(),all:[...all.es].sort(),single:[...control.es].sort()}
};
console.log(JSON.stringify(report,null,2));
