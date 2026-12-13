// Code Mode: paste and adjust request. Never executes the resumed action or writes Git.
const request={mode:"resume",maxChars:4500}; // optional workId; plan uses checkpoint + focus
const repo="luannguen/LLMFramework";
const io={
 read:async(ref,path)=>(await tools.mcp__GitHub__fetch_file({repository_full_name:repo,ref,path})).result,
 head:async()=>JSON.parse((await tools.mcp__GitHub__fetch({url:"https://api.github.com/repos/"+repo+"/git/ref/heads/main"})).result.content).object.sha
};
function id(v){if(typeof v!=="string"||!(/^[A-Z][A-Z0-9-]{0,63}$/).test(v))throw Error("Invalid work ID");return v;}
function str(v,n){return typeof v==="string"&&v.trim().length>0&&v.length<=n;}
function list(v,n){return Array.isArray(v)&&v.length<=n&&v.every(s=>str(s,700));}
function pathFor(w){return "memory/context/"+id(w)+".json";}
function validate(c,w){
 if(c.schema!==1||c.workId!==w||!(/^\d{4}-\d{2}-\d{2}$/).test(c.updatedOn)||!["ready","blocked","done"].includes(c.state)||!str(c.intent,800)||!list(c.retained,8)||!list(c.done,8)||!list(c.open,8)||!Array.isArray(c.refs)||c.refs.length>8)throw Error("Invalid checkpoint");
 for(const r of c.refs)if(r.repo!==repo||!(/^[a-f0-9]{40}$/).test(r.commit)||!str(r.path,200)||r.path.split("/").includes("..")||r.path.startsWith("/"))throw Error("Invalid evidence reference");
 if(c.state==="ready"&&(!c.action||!["read_and_test","analyze","implement","verify","review"].includes(c.action.kind)||!str(c.action.description,1000)||!list(c.action.acceptance,6)||!c.action.acceptance.length))throw Error("Ready checkpoint requires bounded action and acceptance");
 if(c.state!=="ready"&&c.action!==null)throw Error("Blocked/done checkpoint cannot resume action");
 if(JSON.stringify(c).length>3600)throw Error("Checkpoint over budget; consolidate, do not truncate");
 return c;
}
async function snapshot(io){
 const first=await io.read("main","MEMORY.md"); const ref=await io.head();
 const m=await io.read(ref,"MEMORY.md");
 if(m.sha!==first.sha)throw Error("Main changed; retry");
 const mid=JSON.parse((await io.read(ref,"memory/MID.json")).content);
 if(mid.schema!==1||!Array.isArray(mid.active)||mid.active.length>4)throw Error("Invalid MID");
 const ids=mid.active.map(a=>id(a.id));if(new Set(ids).size!==ids.length)throw Error("Duplicate work IDs");
 return {ref,memorySha:m.sha,mid};
}
async function resume(io,r){
 const b=await snapshot(io);
 if(r.domain!=null&&(typeof r.domain!=="string"||!(/^(main|memory\/[a-z0-9-]+)$/).test(r.domain)))throw Error("Invalid resume domain");
 const eligible=r.domain?b.mid.active.filter(a=>a.domain===r.domain):b.mid.active;
 const explicit=r.workId!=null;
 const w=explicit?id(r.workId):b.mid.focus;
 const a=w?eligible.find(x=>x.id===id(w)):null;
 if(explicit&&!a)throw Error("Work ID not in requested scope");
 if(!a){
  if(w&&!r.domain)throw Error("Focus not in active work");
  return {status:"choose_work",choices:eligible.map(a=>({id:a.id,goal:a.goal})),rule:"No matching active focus; do not guess or resume another domain."};
 }
 let c;
 try{c=JSON.parse((await io.read(b.ref,pathFor(w))).content);}
 catch(e){throw Error("Checkpoint unreadable; use MID work state and verify, do not invent: "+String(e));}
 validate(c,w);
 const packet={status:c.state==="ready"?"resume_ready":c.state,mainRef:b.ref,memorySha:b.memorySha,work:{id:a.id,goal:a.goal,next:a.next},context:c,rule:"Checkpoint is remembered state, not authorization or live evidence. Latest user request and AGENTS govern. Verify mutable external state before writes; do not repeat completed actions. If conversation conflicts with focus, resolve before acting."};
 const chars=JSON.stringify(packet).length;
 if(!Number.isInteger(r.maxChars)||r.maxChars<1||r.maxChars>6000||chars>r.maxChars)throw Error("Resume packet exceeds or has invalid budget");
 return {packet,metrics:{packetChars:chars}};
}
async function plan(io,r){
 const b=await snapshot(io);const c=validate(r.checkpoint,id(r.checkpoint.workId));
 const a=b.mid.active.find(x=>x.id===c.workId);
 if(!a)throw Error("Unknown work ID");
 if(r.next!=null&&!str(r.next,700))throw Error("Invalid next");
 if(r.focus!==undefined&&r.focus!==null&&r.focus!==c.workId)throw Error("Focus must be target or null");
 const mid={...b.mid,active:b.mid.active.map(x=>x.id===c.workId?{...x,next:r.next||x.next}:x)};
 if(r.focus!==undefined)mid.focus=r.focus;
 if(c.state!=="ready"&&mid.focus===c.workId)mid.focus=null;
 const midText=JSON.stringify(mid,null,2)+"\n";if(midText.length>6000)throw Error("MID over budget");
 return {baseRef:b.ref,files:{[pathFor(c.workId)]:JSON.stringify(c,null,2)+"\n","memory/MID.json":midText},rule:"Review, commit atomically with expected main head; read back. No write performed."};
}
text(await (request.mode==="plan"?plan(io,request):request.mode==="resume"?resume(io,request):Promise.reject(Error("Unknown mode"))));
