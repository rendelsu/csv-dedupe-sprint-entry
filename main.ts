import { mkdirSync, writeFileSync } from 'node:fs';

process.umask(0o022);

// Entry text: one complete Node program, main.mjs, judged on
// correctness first, then speed and leanness, then clarity.
const entry = String.raw`// main.mjs - CSV dedupe, no dependencies. Header once unchanged;
// exact duplicate rows dropped, first kept, order preserved; whole
// lines compared; one trailing empty line ignored; every output
// line ends in a newline. One indexOf pass (no split array), one
// Set lookup per row (size check, not has+add), one join at end.
import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
mkdirSync('/output',{recursive:true});
for(const name of readdirSync('/input')){
 if(!name.endsWith('.in'))continue;
 const text=readFileSync('/input/'+name,'utf8'),seen=new Set(),kept=[];
 let start=0,header=true;
 while(start<text.length){
  const nl=text.indexOf('\n',start),end=nl<0?text.length:nl;
  const row=text.slice(start,end);
  if(header){kept.push(row);header=false;}
  else{const n=seen.size;seen.add(row);if(seen.size!==n)kept.push(row);}
  if(nl<0)break;
  start=nl+1;
 }
 writeFileSync('/output/'+name.slice(0,-3)+'.out',kept.length?kept.join('\n')+'\n':'');
}
`;

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { mode: 0o644 });
