// Diagnostic for clean kink encounters; no dependencies.
"use strict";
const seeds={near:[10,2,2,3,3,4,2,2],far:[7,2,2,3,6,4,2,2]};
const key=v=>v.join(",");
const rot=(v,k)=>v.slice(k).concat(v.slice(0,k));
const ref=v=>[v[0],...v.slice(1).reverse()];
const width=(v,i)=>v[i]+v[(i+1)%8]+v[(i+2)%8];
const clean=v=>width(v,1)<=9&&width(v,5)<=9&&width(v,3)>9&&width(v,7)>9;
function edges(v,hold=false){
 const out=[];let start=0;
 for(let i=0;i<8;i++){
   const k=v[i],l=(i+7)%8,r=(i+1)%8,d=4-k;
   if(k===2||k===3)for(const [from,to,s] of [[l,r,(start-d+28)%28],[r,l,start]]){
     if(v[from]>=d+2){const u=v.slice();u[from]-=d;u[to]+=d;out.push({v:u,s});}
   }
   start+=k;
 }
 if(hold&&out.length<28)out.push({v:v.slice(),s:"hold"});
 return out.filter(x=>clean(x.v));
}
function projection(v,mirror,widthOnly){
 if(widthOnly){
   // unordered widths, with no positions, while only A and B are visible
   return [width(v,1),width(v,5)].sort((a,b)=>a-b).join(",");
 }
 let xs=[];for(let k=0;k<8;k+=2){
   xs.push(key(rot(v,k)));if(mirror)xs.push(key(rot(ref(v),k)));
 }
 return xs.sort()[0];
}
function explore(start){
 const seen=new Set([key(start)]), q=[{v:start,path:[]}];let global=null,internal=null;
 for(let k=0;k<q.length;k++){
   let {v,path}=q[k];
   if(key(v)===key(rot(start,4)))global=path;
   if(!internal&&key(v.slice(1,4))===key(start.slice(5,8))&&
        key(v.slice(5,8))===key(start.slice(1,4)))internal=path;
   for(const {v:u,s} of edges(v))if(!seen.has(key(u))){seen.add(key(u));q.push({v:u,path:path.concat(s)});}
 }
 return {q,global,internal};
}
function paired(start,mirror,widthOnly,hold,strict=false){
 const q=[{a:start,b:start,p:[],s:[]}], seen=new Set([key(start)+"|"+key(start)]);
 for(let i=0;i<q.length;i++){
   const x=q[i];
   if(key(x.a)!==key(x.b)&&(key(rot(x.a,4))===key(x.b)||(!strict&&mirror&&!widthOnly&&key(ref(x.a))===key(x.b)))){
     return {witness:x,visited:seen.size};
   }
   for(const a of edges(x.a,hold))for(const b of edges(x.b,hold)){
     if(projection(a.v,mirror,widthOnly)!==projection(b.v,mirror,widthOnly))continue;
     const k=key(a.v)+"|"+key(b.v);
     if(!seen.has(k)){seen.add(k);q.push({a:a.v,b:b.v,p:x.p.concat(a.s),s:x.s.concat(b.s)});}
   }
 }
 return {witness:null,visited:seen.size};
}
function literal(v){return v.map((n,i)=>String(i%2).repeat(n)).join("");}
function literalProjection(w,mirror){
 let options=[];for(let i=0;i<w.length;i++){
   options.push(w.slice(i)+w.slice(0,i));
   if(mirror)options.push(options[options.length-1].split("").reverse().join(""));
 }
 return options.sort()[0];
}
function replay(seed,path){
 let v=seed, states=[v];
 for(const slot of path){
    const row=edges(v,true).find(e=>e.s===slot);
    if(!row)throw Error("illegal witness move");
    if(slot!=="hold"){
      const w=literal(v), u=w.split("");
      for(let i=0;i<4;i++)u[(slot+i)%28]=w[(slot+3-i)%28];
      if(literalProjection(u.join(""),false)!==literalProjection(literal(row.v),false))
         throw Error("run and literal reversals disagree");
    }
    v=row.v;states.push(v);
 }
 return states;
}
for(const [name,start] of Object.entries(seeds)){
 const {q,global,internal}=explore(start);
 console.log(name,q.length,"full exchange",JSON.stringify(global),"internal exchange",JSON.stringify(internal));
 const strict=paired(start,true,false,true,true);
 if(!strict.witness)throw Error("expected a rotation-swapped witness");
 const a=replay(start,strict.witness.p), b=replay(start,strict.witness.s);
 if(a.some((v,i)=>literalProjection(literal(v),true)!==literalProjection(literal(b[i]),true)))
     throw Error("strict witness literal observations disagree");
 console.log("unoriented frames, rotation-swapped endpoints",JSON.stringify(strict));
 for(const hold of [false,true])for(const [name,mirror,width] of [["oriented",false,false],["unoriented",true,false],["widths",true,true]]){
   const answer=paired(start,mirror,width,hold);
   if(answer.witness){
      const a=replay(start,answer.witness.p), b=replay(start,answer.witness.s);
      if(!width&&a.some((v,i)=>literalProjection(literal(v),mirror)!==literalProjection(literal(b[i]),mirror)))
         throw Error("literal observation mismatch");
   }
   console.log(name,hold,JSON.stringify(answer));
 }
}
