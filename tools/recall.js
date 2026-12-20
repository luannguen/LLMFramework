// Code Mode: paste this script and adjust request/mode. No auto registration.
const mode="recall"; // planMid proposes a replacement; midView returns only selected work/address candidates.
const request={task:"VENA có QR/SKU chưa?",branch:"memory/vena",leaf:"PRODUCT.md",record:"P-QR",asOf:"2026-12-10",maxChars:1800};
const repo="luannguen/LLMFramework";
const io={read:async(ref,path,range)=>(await tools.mcp__GitHub__fetch_file({repository_full_name:repo,ref,path,...(range?{start_line:range.start,end_line:range.end}:{})})).result,head:async branch=>JSON.parse((await tools.mcp__GitHub__fetch({url:"https://api.github.com/repos/"+repo+"/git/ref/heads/"+branch})).result.content).object.sha,tree:async ref=>JSON.parse((await tools.mcp__GitHub__fetch({url:"https://api.github.com/repos/"+repo+"/git/trees/"+ref})).result.content)};
const utf8Bytes=s=>encodeURIComponent(s).replace(/%[0-9A-F]{2}/g,"x").length;
const isSha=s=>typeof s==="string"&&/^[a-f0-9]{40}$/.test(s);
function measuredIo(io){
 const stats={file_reads:0,head_reads:0,tree_reads:0,file_content_bytes:0,metadata_content_bytes:0,ranges:0};
 return {stats,read:async(ref,path,range)=>{stats.file_reads++;if(range)stats.ranges++;const r=await io.read(ref,path,range);stats.file_content_bytes+=utf8Bytes(r.content);return r;},head:async b=>{stats.head_reads++;return io.head(b);},tree:async r=>{stats.tree_reads++;const t=await io.tree(r);stats.metadata_content_bytes+=utf8Bytes(JSON.stringify(t));return t;}};
}
function budget(value,maxChars){if(!Number.isInteger(maxChars)||maxChars<1||maxChars>30000)throw Error("Invalid packet budget");const s=JSON.stringify(value);if(s.length>maxChars)throw Error("Packet exceeds budget; narrow the request");return value;}

async function baseState(io,withMid=true,bootstrap){
 // Optional caller-pinned snapshot: caller must already have read MEMORY then AGENTS
 // and verified the pinned MEMORY blob. It is not a claim about the current main head.
 let memory,ref;
 if(bootstrap){if(!isSha(bootstrap.ref)||!isSha(bootstrap.memoryBlob))throw Error("Invalid bootstrap snapshot");ref=bootstrap.ref;memory={sha:bootstrap.memoryBlob};}
 else{memory=await io.read("main","MEMORY.md");ref=await io.head("main");if((await io.read(ref,"MEMORY.md")).sha!==memory.sha)throw Error("Main changed; retry");}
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
function extractRecord(content,record){
 const lines=content.split("\n");
 const starts=lines.flatMap((line,i)=>line.trim()==="## "+record?[i]:[]);
 if(starts.length!==1)throw Error("Missing or ambiguous record");
 const end=lines.findIndex((line,i)=>i>starts[0]&&/^#{1,2} /.test(line));
 const evidence=lines.slice(starts[0],end<0?lines.length:end).join("\n").trim();
 if(!/(?:^|\n)[ \t]*(?:-[ \t]+)?Nguồn:[ \t]*\S[^\n]*/.test(evidence))throw Error("Record missing source");
 return evidence;
}
async function longRead(io,base,target,domainRef){
 const key=keyOf(target);
 const index=(await io.read(base.ref,"memory/INDEX.md")).content;
 if(!index.includes("`"+target.branch+"`"))throw Error("Branch not registered");
 const ref=domainRef||await io.head(target.branch);
 const map=(await io.read(ref,"MAP.md")).content;
 if(target.record?![...map.matchAll(/([A-Z][A-Z0-9_-]*\.md) · ([A-Z][A-Z0-9_-]*)/g)].some(m=>m[1]===target.leaf&&m[2]===target.record):!map.includes(target.leaf))throw Error("Target not registered in MAP");
 let leaf,rangeUsed=false,rangeFallback=null;
 // A range is optional and must be bound to the expected blob, heading and next heading.
 // Last record / missing or stale locator falls back to full fetch; never trust an unbounded slice.
 const loc=target.locator;
 if(target.record&&loc&&isSha(loc.blob)&&Number.isInteger(loc.start)&&Number.isInteger(loc.end)&&loc.start>0&&loc.end>loc.start){
  try{const part=await io.read(ref,target.leaf,{start:loc.start,end:loc.end});const ls=part.content.trimEnd().split("\n");
   if(part.sha===loc.blob&&ls[0].trim()==="## "+target.record&&/^#{1,2} /.test(ls[ls.length-1])&&!ls.slice(1,-1).some(x=>/^#{1,2} /.test(x))){leaf=part;rangeUsed=true;}
  else rangeFallback="blob_or_boundary_mismatch";
  }catch(e){rangeFallback="range_read_error";/* fallback reads canonical full record; no partial evidence is served */}
 }
 if(!leaf)leaf=await io.read(ref,target.leaf);
 let evidence=leaf.content;
 if(target.record)evidence=extractRecord(leaf.content,target.record);
 return {key,source:{repo:"luannguen/LLMFramework",branch:target.branch,commit:ref,path:target.leaf,record:target.record||null,blob:leaf.sha},evidence,readMode:rangeUsed?"range":"full",...(rangeFallback?{rangeFallback}:{})};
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
 const base=await baseState(io,!request.bypassMid&&!request.requireSource,request.bootstrap);
 const key=keyOf(request);checkDate(request.asOf);
 if(!Number.isInteger(request.maxChars)||request.maxChars<1||request.maxChars>30000)throw Error("Invalid packet budget");
 const ref=await io.head(request.branch);
 const e=base.mid?checkedEntry(base.mid,key):null;
 let data,route,reason;
 if(request.requireSource){reason="source_required";}
 else if(request.bypassMid){reason="explicit_bypass";}
 else if(!e){reason="miss";}
 else if(e.source.commit!==ref){reason="revision_changed";}
 else if(request.asOf<e.savedOn||request.asOf>=e.reviewAfter){reason="review_due";}
 else{data=e;route="mid";reason="exact_address_and_revision";}
 if(!data){data=await longRead(io,base,request,ref);route="long";}
 const packet={task:request.task,route,reason,memory_revision:base.memory.sha,source:data.source,evidence:data.evidence,read_mode:data.readMode||"mid",...(data.rangeFallback?{range_fallback:data.rangeFallback}:{}),source_verification_required:!!request.requireSource,rule:"Memory is not canonical evidence; preserve uncertainty and verify current source when required."};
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
 for(const t of unique.values()){const data=await longRead(cachedIo,base,t);entries.push({key:data.key,source:data.source,evidence:data.evidence,savedOn:request.asOf,reviewAfter:request.reviewAfter});}
 const mid={schema:1,updatedOn:request.asOf,active:request.active,entries};
 const content=JSON.stringify(mid,null,2)+"\n";
 if(content.length>6000)throw Error("MID file exceeds 6000 chars; consolidate explicitly");
 return {baseRef:base.ref,mid,content,metrics:{entries:entries.length,duplicate_selections_removed:request.select.length-unique.size,mid_chars:content.length}};
}
async function midView(io,request){
 const base=await baseState(io,true,request.bootstrap);
 if(!Number.isInteger(request.maxChars)||request.maxChars<1||request.maxChars>6000)throw Error("Invalid view budget");
 if(request.domain!=null&&!/^memory\/[a-z0-9-]+$/.test(request.domain))throw Error("Invalid domain");
 const active=base.mid.active.filter(a=>(!request.domain||a.domain===request.domain)&&(!request.id||a.id===request.id));
 const addresses=base.mid.entries.filter(e=>(!request.domain||e.source.branch===request.domain)&&(!request.key||e.key===request.key)).map(e=>({key:e.key,reviewAfter:e.reviewAfter}));
 const candidates=request.includeMemo===true?(base.mid.memo||[]).filter(m=>(!request.domain||m.domain===request.domain)&&(!request.memoId||m.id===request.memoId)).map(({id,fn,args,context,revision,semantics,reviewAfter,state,admission})=>({id,fn,args,context,revision,semantics,reviewAfter,state,admission})):undefined;
 const view={active:request.key||request.memoId?[]:active,addresses:request.id||request.memoId?[]:addresses,...(candidates?{memoCandidates:candidates}:{}),rule:"Work state is a remembered checkpoint; addresses are candidates, use recall to verify revision and freshness."};
 if(JSON.stringify(view).length>request.maxChars)throw Error("View too large; select domain or active id");
 return view;
}
// Section selection: full file stays inside the tool unless a verified locator is supplied.
// Select one or more exact H2 titles/prefixes (e.g. "## 5."); no default full-text output.
async function section(io,r){
 if(!isSha(r.ref)||!Array.isArray(r.headings)||!r.headings.length||r.headings.some(h=>!h.startsWith("## ")))throw Error("Explicit revision and headings required");
 const f=await io.read(r.ref,r.path);
 const lines=f.content.split("\n"),sections=[];
 for(const h of r.headings){const hits=lines.flatMap((x,i)=>x===h||x.startsWith(h+" ")?[i]:[]);
  if(hits.length!==1)throw Error("Missing/ambiguous heading: "+h);
  const i=hits[0],j=lines.findIndex((x,k)=>k>i&&/^#{1,2} /.test(x));
  sections.push(lines.slice(i,j<0?lines.length:j).join("\n").trimEnd());
 }
 return budget({source:{repo,commit:r.ref,path:r.path,blob:f.sha},sections},r.maxChars);
}
function canonical(v){if(v===null||typeof v!=="object")return JSON.stringify(v);if(Array.isArray(v))return "["+v.map(canonical).join(",")+"]";return "{"+Object.keys(v).sort().map(k=>JSON.stringify(k)+":"+canonical(v[k])).join(",")+"}";}
// MEMO/1 projection only. Unsupported proof/rule kinds fail closed; no inference/runtime approval.
async function memoRecall(io,r){
 checkDate(r.asOf);
 if(r.requireSource||r.bypassMemo||r.args?.target==="current_release")return {status:"BYPASS",reason:"current/source/explicit bypass"};
 const base=await baseState(io,true,r.bootstrap);
 const matches=(base.mid.memo||[]).filter(m=>m.id===r.id);
 const miss=reason=>({status:"MISS",reason});
 if(matches.length!==1)return miss("missing_or_ambiguous");
 const m=matches[0];
 if(!r.context||!r.args||r.semantics!=="ASM/1+ALG/1+MEMO/1"||m.domain!==r.domain||m.fn!==r.fn||m.semantics!==r.semantics||canonical(m.args)!==canonical(r.args)||canonical(m.context)!==canonical(r.context)||m.state!=="ready")return miss("signature_or_state");
 try{checkDate(m.savedOn);checkDate(m.reviewAfter);}catch(e){return miss("invalid_dates");}
 if(r.asOf<m.savedOn||r.asOf>=m.reviewAfter)return miss("review_due");
 if(!isSha(m.revision)||!/^memory\/[a-z0-9-]+$/.test(m.domain))return miss("invalid_revision_or_domain");
 const ref=await io.head(m.domain);if(ref!==m.revision)return miss("revision_changed");
 const d=m.definition,p=m.proof;
 if(!d||!d.path||!isSha(d.blob)||!d.view||!isSha(d.mapBlob)||d.rules||m.resultKind!=="projection"||p?.op!=="PROJECT"||!Array.isArray(p.inputs)||!p.inputs.length||!m.result||!m.limits)return miss("unsupported_or_missing_proof");
 const tree=await io.tree(ref);if(tree.truncated||!Array.isArray(tree.tree))return miss("incomplete_tree");
 const blob=path=>tree.tree.find(x=>x.path===path&&x.type==="blob")?.sha;
 if(blob(d.path)!==d.blob||blob("MAP.md")!==d.mapBlob)return miss("definition_changed");
 const seen=new Set();
 for(const x of p.inputs){if(!x.path||!x.record||!x.claim||!x.evidence||!isSha(x.blob)||x.repo||x.domain||x.revision||!x.claim.startsWith(x.record+".")||seen.has(x.claim)||blob(x.path)!==x.blob)return miss("dependency_mismatch");seen.add(x.claim);}
 return budget({status:"HIT",reason:"exact_signature_fresh_revision_and_blob_metadata",source:{repo,commit:ref,main:base.ref,id:m.id},fn:m.fn,context:m.context,result:m.result,proof:p,limits:m.limits,admission:m.admission},r.maxChars);
}

// Same-turn read reuse; never cache failure or mutable heads across turns.
function turnIo(io){
 const reads=new Map(),heads=new Map(),trees=new Map();
 const cached=async(m,k,fn)=>{if(!m.has(k))m.set(k,await fn());return m.get(k);};
 return {read:(ref,path,range)=>cached(reads,JSON.stringify([ref,path,range||null]),()=>io.read(ref,path,range)),head:b=>cached(heads,b,()=>io.head(b)),tree:r=>cached(trees,r,()=>io.tree(r))};
}
async function recallMany(io,r){
 if(!Array.isArray(r.targets)||!r.targets.length||r.targets.length>16||typeof r.task!=="string")throw Error("Invalid batch targets");
 budget({},r.maxChars);checkDate(r.asOf);
 const cached=turnIo(io),seen=new Set(),packets=[];
 for(const t of r.targets){
  if(!t.record)throw Error("Batch requires exact record IDs");
  const key=keyOf(t);if(seen.has(key))continue;seen.add(key);
  const result=await recall(cached,{task:r.task,asOf:r.asOf,maxChars:r.maxChars,bootstrap:r.bootstrap,bypassMid:r.bypassMid,requireSource:r.requireSource,branch:t.branch,leaf:t.leaf,record:t.record,locator:t.locator});
  packets.push(result.packet);
 }
 return budget({packets,duplicates:r.targets.length-seen.size,rule:"Exact records only. Split batch by intent if over budget; no silent truncation. Sources remain pinned per domain."},r.maxChars);
}
// Candidate overlay checked with actual longRead consumer. Read-only; no semantic approval.
async function preflight(io,r){
 if(!/^memory\/[a-z0-9-]+$/.test(r.branch)||!r.drafts||Array.isArray(r.drafts)||typeof r.drafts!=="object")throw Error("Invalid preflight request");
 const paths=Object.keys(r.drafts);
 if(!paths.length||paths.length>12||paths.some(p=>!(/^[A-Z][A-Z0-9_-]*\.md$/.test(p))||typeof r.drafts[p]!=="string"||!r.drafts[p].trim()))throw Error("Invalid draft file");
 if(r.targets!=null&&(!Array.isArray(r.targets)||r.targets.length>100))throw Error("Invalid preflight targets");
 budget({},r.maxChars);
 const cached=turnIo(io),base=await baseState(cached,false,r.bootstrap),ref=await cached.head(r.branch);
 if(r.expectedDomainRef!==ref)throw Error("Domain head changed or missing expectedDomainRef");
 const targets=new Map(),covered=[],uncovered=[];
 const add=(leaf,record)=>{if(!record)throw Error("Record ID required");const t={branch:r.branch,leaf,record};targets.set(keyOf(t),t);};
 const candidateMap=Object.hasOwn(r.drafts,"MAP.md")?r.drafts["MAP.md"]:(await cached.read(ref,"MAP.md")).content;
 const locators=x=>new Set([...x.matchAll(/([A-Z][A-Z0-9_-]*\.md) · ([A-Z][A-Z0-9_-]*)/g)].map(m=>m[1]+"|"+m[2]));
 for(const p of paths){
  if(p==="MAP.md")continue;
  const headings=r.drafts[p].split("\n").filter(x=>/^## /.test(x)).map(x=>x.slice(3).trim());
  const machine=p==="CASES.md"||p==="PROCEDURES.md";
  if(machine&&(!headings.length||headings.some(x=>!(/^[A-Z][A-Z0-9_-]*$/.test(x)))))throw Error("Invalid CASE/procedure heading: "+p);
  const ids=headings.filter(x=>/^[A-Z][A-Z0-9_-]*$/.test(x));
  if(new Set(ids).size!==ids.length)throw Error("Duplicate record heading: "+p);
  for(const id of ids)add(p,id);
  if(ids.length)covered.push(p);else uncovered.push(p);
  if(machine)for(const k of locators(candidateMap)){const [leaf,record]=k.split("|");if(leaf===p)add(leaf,record);}
 }
 for(const t of r.targets||[]){if(!Object.hasOwn(r.drafts,t.leaf)&&!Object.hasOwn(r.drafts,"MAP.md"))throw Error("Target not in draft scope");add(t.leaf,t.record);}
 if(Object.hasOwn(r.drafts,"MAP.md")){
  const previous=locators((await cached.read(ref,"MAP.md")).content);
  for(const k of locators(candidateMap))if(!previous.has(k)){const [leaf,record]=k.split("|");add(leaf,record);}
 }
 if(!targets.size)throw Error("No machine records selected; use appropriate consumer or review");
 const overlay={...cached,read:async(commit,path,range)=>{
  if(commit===ref&&Object.hasOwn(r.drafts,path))return {content:r.drafts[path],sha:null};
  return cached.read(commit,path,range);
 }};
 const checks=[];for(const t of targets.values()){
  try{await longRead(overlay,base,t,ref);checks.push({leaf:t.leaf,record:t.record,status:"PASS"});}
  catch(e){checks.push({leaf:t.leaf,record:t.record,status:"FAIL",error:String(e.message||e)});}
 }
 return budget({status:checks.some(x=>x.status==="FAIL")?"FAIL":uncovered.length?"PARTIAL":"PASS",mainRef:base.ref,domainRef:ref,checks,covered,uncovered,rule:"Contract-only, not semantic/authority validation. Check uncovered files with their own consumer. Recheck heads and candidate bytes before publishing; read back."},r.maxChars);
}
// Refresh exact raw MID projections after a domain commit. Never extend freshness or silently evict.
async function refreshMid(io,r){
 if(!/^memory\/[a-z0-9-]+$/.test(r.branch))throw Error("Invalid refresh domain");
 budget({},r.maxChars);checkDate(r.asOf);
 const cached=turnIo(io),base=await baseState(cached,true,r.bootstrap),ref=await cached.head(r.branch);
 if(ref!==r.expectedDomainRef)throw Error("Domain head changed or missing expectedDomainRef");
 const mid=JSON.parse(JSON.stringify(base.mid)),checks=[],blocked=[];
 for(const entry of mid.entries){
  if(entry.source?.branch!==r.branch)continue;
  const e=checkedEntry(mid,entry.key);
  if(r.asOf<e.savedOn||r.asOf>=e.reviewAfter){blocked.push({key:e.key,reason:"review_due"});continue;}
  if(e.source.commit===ref){checks.push({key:e.key,status:"UNCHANGED"});continue;}
  if(!e.source.record){blocked.push({key:e.key,reason:"not_exact_record_projection"});continue;}
  try{
   const d=await longRead(cached,base,{branch:r.branch,leaf:e.source.path,record:e.source.record},ref);
   if(d.evidence!==e.evidence){blocked.push({key:e.key,reason:"record_changed"});continue;}
   entry.source=d.source;checks.push({key:e.key,status:"REBIND_EXACT_PROJECTION"});
  }catch(err){blocked.push({key:e.key,reason:"source_or_route_unavailable",error:String(err.message||err)});}
 }
 for(const x of mid.routes||[])if(x.domain===r.branch&&x.revision!==ref)blocked.push({key:x.from+"→"+x.to,reason:"route_dependency_review"});
 for(const x of mid.memo||[])if(x.domain===r.branch&&x.revision!==ref)blocked.push({key:x.id,reason:"memo_dependency_review"});
 if(blocked.length)return budget({status:"REVIEW_REQUIRED",baseRef:base.ref,domainRef:ref,checks,blocked,rule:"No proposal issued. Review changed records/derived dependencies; do not extend freshness or silently drop entries."},r.maxChars);
 if(!checks.some(x=>x.status==="REBIND_EXACT_PROJECTION"))return budget({status:"NO_CHANGE",baseRef:base.ref,domainRef:ref,checks},r.maxChars);
 mid.updatedOn=r.asOf;
 const content=JSON.stringify(mid)+"\n";if(content.length>6000)throw Error("MID over budget");
 return budget({status:"PROPOSAL",baseRef:base.ref,domainRef:ref,checks,content,rule:"Only exact raw projections rebound; not current-world truth or semantic conflict check. Review dependencies and checkpoint refs separately. Compare heads, commit main with lease, read back."},r.maxChars);
}

async function run(io,mode,request){
 const m=measuredIo(io);let result;
 if(mode==="planMid")result=await planMid(m,request);
 else if(mode==="midView")result=await midView(m,request);
 else if(mode==="section")result=await section(m,request);
 else if(mode==="memo")result=await memoRecall(m,request);
 else if(mode==="recall")result=await recall(m,request);
 else if(mode==="recallMany")result=await recallMany(m,request);
 else if(mode==="preflight")result=await preflight(m,request);
 else if(mode==="refreshMid")result=await refreshMid(m,request);
 else throw Error("Unknown mode");
 return {result,metrics:{...m.stats,output_json_bytes:utf8Bytes(JSON.stringify(result))}};
}
// Portable adapter imports the same core; Code Mode retains its normal entry point.
if(typeof tools!=="undefined"&&typeof text==="function")text(await run(io,mode,request));
export {run};
