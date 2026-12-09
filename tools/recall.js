// Code Mode: paste this script and adjust request/mode. No auto registration.
const mode="recall"; // planMid proposes a replacement; midView returns only selected work/address candidates.
const request={task:"VENA có QR/SKU chưa?",branch:"memory/vena",leaf:"PRODUCT.md",record:"P-QR",asOf:"2026-12-10",maxChars:1800};
const repo="luannguen/LLMFramework";
const io={read:async(ref,path)=>(await tools.mcp__GitHub__fetch_file({repository_full_name:repo,ref,path})).result,head:async branch=>JSON.parse((await tools.mcp__GitHub__fetch({url:"https://api.github.com/repos/"+repo+"/git/ref/heads/"+branch})).result.content).object.sha};

async function baseState(io,withMid=true){
 const memory=await io.read("main","MEMORY.md");
 const ref=await io.head("main");
 if((await io.read(ref,"MEMORY.md")).sha!==memory.sha)throw Error("Main changed; retry");
 const mid=withMid?JSON.parse((await io.read(ref,"memory/MID.json")).content):null;
 if(mid&&(mid.schema!==1||!Array.isArray(mid.entries)||mid.entries.length>8||!Array.isArray(mid.active)||mid.active.length>4))throw Error("Invalid MID schema");
 return {memory,ref,mid};
}
function keyOf(t){
 if(!/^memory\/[a-z0-9-]+$/.test(t.branch)||!(/^[A-Z][A-Z0-9_-]*\.md$/.test(t.leaf))||t.leaf==="MAP.md"||(t.record!=null&&!/^[A-Z][A-Z0-9_-]*$/.test(t.record)))throw Error("Invalid address");
 return [t.branch,t.leaf,t.record||""].join("|");
}
function checkDate(d){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!Number.isFinite(Date.parse(d))||new Date(d).toISOString().slice(0,10)!==d)throw Error("Use valid ISO date");
}
async function longRead(io,base,target,domainRef){
 const key=keyOf(target);
 const index=(await io.read(base.ref,"memory/INDEX.md")).content;
 if(!index.includes("`"+target.branch+"`"))throw Error("Branch not registered");
 const ref=domainRef||await io.head(target.branch);
 const map=(await io.read(ref,"MAP.md")).content;
 if(!map.includes(target.record?target.leaf+" · "+target.record:target.leaf))throw Error("Target not registered in MAP");
 const leaf=await io.read(ref,target.leaf);
 let evidence=leaf.content;
 if(target.record){
  const lines=leaf.content.split("\n");
  const starts=lines.flatMap((line,i)=>line.trim()==="## "+target.record?[i]:[]);
  if(starts.length!==1)throw Error("Missing or ambiguous record");
  const end=lines.findIndex((line,i)=>i>starts[0]&&/^#{1,2} /.test(line));
  evidence=lines.slice(starts[0],end<0?lines.length:end).join("\n").trim();
  if(!evidence.includes("Nguồn:"))throw Error("Record missing source");
 }
 return {key,source:{repo:"luannguen/LLMFramework",branch:target.branch,commit:ref,path:target.leaf,record:target.record||null,blob:leaf.sha},evidence};
}
function checkedEntry(mid,key){
 const matches=mid.entries.filter(e=>e.key===key);
 if(matches.length>1)throw Error("Duplicate MID key; consolidate");
 const e=matches[0];if(!e)return null;
 const s=e.source;
 if(!s||s.repo!=="luannguen/LLMFramework"||keyOf({branch:s.branch,leaf:s.path,record:s.record})!==key||!(/^[a-f0-9]{40}$/.test(s.commit))||!(/^[a-f0-9]{40}$/.test(s.blob))||typeof e.evidence!=="string"||!e.evidence.trim())throw Error("Invalid MID entry");
 checkDate(e.savedOn);checkDate(e.reviewAfter);
 return e;
}
async function recall(io,request){
 const base=await baseState(io);
 const key=keyOf(request);checkDate(request.asOf);
 if(!Number.isInteger(request.maxChars)||request.maxChars<1||request.maxChars>30000)throw Error("Invalid packet budget");
 const ref=await io.head(request.branch);
 const e=checkedEntry(base.mid,key);
 let data,route,reason;
 if(request.requireSource){reason="source_required";}
 else if(request.bypassMid){reason="explicit_bypass";}
 else if(!e){reason="miss";}
 else if(e.source.commit!==ref){reason="revision_changed";}
 else if(request.asOf<e.savedOn||request.asOf>=e.reviewAfter){reason="review_due";}
 else{data=e;route="mid";reason="exact_address_and_revision";}
 if(!data){data=await longRead(io,base,request,ref);route="long";}
 const packet={task:request.task,route,reason,memory_revision:base.memory.sha,source:data.source,evidence:data.evidence,source_verification_required:!!request.requireSource,rule:"Memory is not canonical evidence; preserve uncertainty and verify current source when required."};
 const chars=JSON.stringify(packet).length;
 if(chars>request.maxChars)throw Error("Packet exceeds budget; choose smaller record");
 return {packet,metrics:{packet_chars:chars,evidence_chars:data.evidence.length}};
}
async function planMid(io,request){
 checkDate(request.asOf);checkDate(request.reviewAfter);
 if(request.reviewAfter<=request.asOf)throw Error("reviewAfter must be later");
 if(!Array.isArray(request.active)||request.active.length>4||!Array.isArray(request.select))throw Error("Invalid active/select");
 const base=await baseState(io,false);
 const unique=new Map();
 for(const t of request.select){const key=keyOf(t);if(!unique.has(key))unique.set(key,t);}
 if(unique.size>8)throw Error("MID entry budget; select fewer, no silent eviction");
 const memo=new Map(),heads=new Map();
 const cachedIo={read:async(ref,path)=>{const k=ref+"|"+path;if(!memo.has(k))memo.set(k,await io.read(ref,path));return memo.get(k);},head:async branch=>{if(!heads.has(branch))heads.set(branch,await io.head(branch));return heads.get(branch);}};
 const entries=[];
 for(const t of unique.values()){const data=await longRead(cachedIo,base,t);entries.push({...data,savedOn:request.asOf,reviewAfter:request.reviewAfter});}
 const mid={schema:1,updatedOn:request.asOf,active:request.active,entries};
 const content=JSON.stringify(mid,null,2)+"\n";
 if(content.length>6000)throw Error("MID file exceeds 6000 chars; consolidate explicitly");
 return {baseRef:base.ref,mid,content,metrics:{entries:entries.length,duplicate_selections_removed:request.select.length-unique.size,mid_chars:content.length}};
}
async function midView(io,request){
 const base=await baseState(io);
 if(!Number.isInteger(request.maxChars)||request.maxChars<1||request.maxChars>6000)throw Error("Invalid view budget");
 if(request.domain!=null&&!/^memory\/[a-z0-9-]+$/.test(request.domain))throw Error("Invalid domain");
 const active=base.mid.active.filter(a=>(!request.domain||a.domain===request.domain)&&(!request.id||a.id===request.id));
 const addresses=base.mid.entries.filter(e=>!request.domain||e.source.branch===request.domain).map(e=>({key:e.key,reviewAfter:e.reviewAfter}));
 const view={active,addresses:request.id?[]:addresses,rule:"Work state is a remembered checkpoint; addresses are candidates, use recall to verify revision and freshness."};
 if(JSON.stringify(view).length>request.maxChars)throw Error("View too large; select domain or active id");
 return view;
}
text(await (mode==="planMid"?planMid(io,request):mode==="midView"?midView(io,request):recall(io,request)));
