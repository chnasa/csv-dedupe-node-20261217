// Fastest CSV Dedupe Sprint in Node (make.fun program/v1).
// The judged artifact is entry.txt: the text of a short Node program,
// main.mjs, that deduplicates a CSV file. Correctness first (header once
// unchanged, exact duplicate data rows removed keeping first occurrence
// and original order, whole-line comparison, one trailing empty line
// ignored, newline after every output line), then speed (one O(n) pass,
// one Set lookup per row, one read and one write), then leanness/clarity.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `import{readFileSync,writeFileSync,readdirSync,mkdirSync}from'node:fs';
import{basename,join}from'node:path';

// One O(n) pass; rows compared as whole lines, so no CSV parsing.
function dedupe(text){
  const lines=text.split('\\n');
  if(lines.at(-1)==='')lines.pop(); // one trailing empty line ignored
  if(!lines.length)return'';
  const clean=l=>l.endsWith('\\r')?l.slice(0,-1):l;
  const seen=new Set(),out=[clean(lines[0])]; // header once, unchanged
  for(let i=1;i<lines.length;i++){
    const row=clean(lines[i]),before=seen.size;
    seen.add(row); // one Set lookup per row
    if(seen.size>before)out.push(row); // first occurrence, in order
  }
  return out.join('\\n')+'\\n';
}

const inputs=process.argv[2]?[process.argv[2]]
  :readdirSync('/input').filter(f=>f.endsWith('.in')).map(f=>join('/input',f));
mkdirSync('/output',{recursive:true});
for(const file of inputs)
  writeFileSync(join('/output',basename(file,'.in')+'.out'),dedupe(readFileSync(file,'utf8')));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
console.log(`entry.txt: ${program.length} chars`);
