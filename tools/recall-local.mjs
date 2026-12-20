// Local read-only adapter for the same recall.js core. No network, writes or token handling.
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {run} from "./recall.js";
const [checkout,mode,requestFile]=process.argv.slice(2);
const sha=/^[a-f0-9]{40}$/;
const branch=/^(main|memory\/[a-z0-9-]+)$/;
function fail(message){throw Error(message);}
if(!checkout||!mode||!requestFile)fail("Usage: node tools/recall-local.mjs <trusted clone> <mode> <request.json>");
function git(args){
 try{return execFileSync("git",["-C",checkout,...args],{encoding:"utf8",maxBuffer:8*1024*1024,stdio:["ignore","pipe","pipe"]});}
 catch{fail("Git read failed: "+args[0]+"; check trusted clone and fetched refs");}
}
const origin=git(["config","--get","remote.origin.url"]).trim();
if(!/^(https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)luannguen\/LLMFramework(?:\.git)?$/i.test(origin))fail("Unexpected origin; do not use a different repository or credentials in URL");
const head=async b=>{
 if(!branch.test(b))fail("Invalid branch");
 const r=git(["rev-parse","--verify","refs/remotes/origin/"+b+"^{commit}"]).trim();
 if(!sha.test(r))fail("Invalid ref");return r;
};
const pin=async ref=>{if(ref==="main")return head("main");if(!sha.test(ref))fail("Explicit commit required");return ref;};
const safePath=p=>typeof p==="string"&&/^[A-Za-z0-9_][A-Za-z0-9_.\/-]*$/.test(p)&&!p.split("/").some(x=>!x||x===".."||x===".");
const io={
 head,
 read:async(ref,path,range)=>{
  if(!safePath(path))fail("Invalid repository path");
  const r=await pin(ref);
  const blob=git(["rev-parse","--verify",r+":"+path]).trim();
  if(!sha.test(blob))fail("Invalid blob");
  let content=git(["cat-file","blob",blob]);
  if(range){
   if(!Number.isInteger(range.start)||!Number.isInteger(range.end)||range.start<1||range.end<range.start)fail("Invalid range");
   content=content.split("\n").slice(range.start-1,range.end).join("\n");
  }
  return {content,sha:blob};
 },
 tree:async ref=>{
  const r=await pin(ref);
  const rows=git(["ls-tree","-r","-z",r]).split("\0").filter(Boolean);
  return {truncated:false,tree:rows.map(row=>{const m=/^([0-7]+) (blob|tree|commit) ([a-f0-9]{40})\t([\s\S]+)$/.exec(row);if(!m)fail("Invalid tree row");return {mode:m[1],type:m[2],sha:m[3],path:m[4]};})};
 }
};
const main=await head("main");
const normalize=x=>x.replace(/\r\n/g,"\n");
for(const p of ["recall.js","recall-local.mjs","package.json"]){
 const expected=await io.read(main,"tools/"+p);
 if(normalize(readFileSync(new URL("./"+p,import.meta.url),"utf8"))!==normalize(expected.content))fail("Tool source differs from fetched main; run verified tools from that revision");
}
const request=JSON.parse(readFileSync(requestFile,"utf8"));
if(request.bootstrap&&request.bootstrap.ref!==main)fail("Bootstrap differs from fetched main");
const result=await run(io,mode,request);
process.stdout.write(JSON.stringify({adapter:{mainRef:main,refScope:"local origin-tracking snapshot; fetch explicitly before current-state tasks"},...result})+"\n");
