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

function addLayer(parent,cycle){
  const selected=pathEdges(cycle).sort(), out=grow(parent,selected);
  const byEdge=new Map(selected.map((e,i)=>[e,parent.n+i]));
  const witness=cycle.flatMap((v,i)=>[v,byEdge.get(edge(v,cycle[(i+1)%cycle.length]))]);
  check(new Set(witness).size===out.n && pathEdges(witness).every(e=>out.es.has(e)), "preserved spanning cycle");
  return {out,witness,byEdge};
}
function parentsAndTwins(g,layer){
  const twins=new Map();
  for(let j=g.n/2;j<g.n;j++){
    const ns=[...g.adj[j]];
    check(ns.every(a=>a<g.n/2 && ns.every(b=>a===b||g.adj[a].has(b))),"independent simplicial newest generation");
    const family=[...layer.byEdge].filter(([e,id])=>e.split("-").map(Number).includes(j)).map(([,id])=>id).sort((a,b)=>a-b);
    check(family.length===2,"two children per prior newest");
    for(const k of family) check(layer.out.adj[k].size===ns.length+1 &&
      [j,...ns].every(a=>layer.out.adj[k].has(a)),"child neighbourhood equals closed parent neighbourhood");
    twins.set(j,family);
  }
  return twins;
}
function compareChoices(g,choices){
  const root=addLayer(g,choices[0]), model=parentsAndTwins(g,root);
  for(const c of choices){
    const layer=addLayer(g,c), twins=parentsAndTwins(g,layer);
    const p=Array.from({length:2*g.n},(_,i)=>i);
    for(const [v,ids] of model) ids.forEach((id,i)=>{p[id]=twins.get(v)[i];});
    check(isIso(root.out,layer.out,p),"newborn-only relabelling certificate");
  }
  return root;
}
function liftChoices(g,choices,layer){
  const twins=parentsAndTwins(g,layer), res=[];
  for(const cyc of choices){
    const add=[];
    for(let j=0;j<cyc.length;j++) if(twins.has(cyc[j])) add.push(j);
    for(let mask=0;mask<2**add.length;mask++){
      const order=cyc.flatMap((v,i)=>{
        if(!twins.has(v))return [v];
        const p=twins.get(v), b=(mask>>add.indexOf(i))&1;
        return [p[b],v,p[1-b]];
      });
      check(pathEdges(order).every(e=>layer.out.es.has(e)),"lift is a real cycle");
      if(order[1]>order.at(-1))order.splice(1,order.length-1,...order.slice(1).reverse());
      res.push(order);
    }
  }
  check(new Set(res.map(x=>x.join(","))).size===res.length,"distinct lifted undirected tours");
  return res;
}
const seed=graph(3,["0-1","0-2","1-2"]), six=grow(seed,pathEdges(cycles(seed)[0]));
const c6=cycles(six), layer12=compareChoices(six,c6), c12=cycles(layer12.out);
const lift12=liftChoices(six,c6,layer12);
check(c12.length===48 && c12.length===lift12.length &&
 new Set([...c12,...lift12].map(x=>x.join(","))).size===48,"independent DFS matches the lift at n=12");
const layer24=compareChoices(layer12.out,c12), c24=liftChoices(layer12.out,c12,layer24);
check(c24.length===3072,"cycle count at n=24");
const layer48=compareChoices(layer24.out,c24);
check(layer48.out.n===48 && layer48.out.es.size===240,"48-vertex result");
console.log(JSON.stringify({nodes24:24,choices:3072,nodes48:48,edges48:240,classes:1,
 cycles48FromRecurrence:BigInt(c24.length)*(1n<<12n)+"",sampleCycle:layer48.witness},null,2));
