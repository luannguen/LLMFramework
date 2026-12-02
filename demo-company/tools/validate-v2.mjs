import {readFileSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join,relative} from 'node:path';
const base=fileURLToPath(new URL('../',import.meta.url));const read=p=>readFileSync(join(base,p),'utf8');const j=p=>JSON.parse(read(p));
const paths=[];function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())walk(p);else paths.push(relative(base,p).replaceAll('\\','/'));}}walk(base);
function checkFixture(docs,policies,principals,cases,qa,approvals,events,paths,entities){
const errors=[];let checks=0;const ok=(c,m)=>{checks++;if(!c)errors.push(m)};const ix=new Map(docs.map(d=>[d.path,d]));const pr=new Map([...principals.employees,...principals.customers].map(x=>[x.actor_id,x]));const pathset=new Set(paths);const em=new Set(principals.employees.map(e=>e.actor_id)),cu=new Set(principals.customers.map(c=>c.customer_id));ok(ix.size===docs.length,"duplicate path");ok(new Set(docs.map(d=>d.doc_id)).size===docs.length,"duplicate doc_id");
for(const d of docs){ok(pathset.has(d.path)&&!!policies.rules[d.policy]&&em.has(d.owner)&&em.has(d.reviewer),"metadata "+d.path);ok(!d.customer_id||cu.has(d.customer_id),"customer "+d.path);ok(!d.assigned_employee||em.has(d.assigned_employee),"assignee "+d.path);}
for(const p of paths.filter(p=>/^(kb|projections)\//.test(p)&&p.endsWith(".md")))ok(ix.has(p),"missing index "+p);
function authorize(c){const a=c.actor_id===null?principals.public:pr.get(c.actor_id),d=ix.get(c.path);if(!a||!d)return false;const r=policies.rules[d.policy],actor=a.actor_id;function match(g){const [role,scope]=g.split(":");if(g==="owner"||g==="requester")return actor===d.owner;if(g==="reviewer")return actor===d.reviewer;if(g==="current_approver")return actor===d.current_approver;if(role!==a.role)return false;if(scope==="own")return a.customer_id===d.customer_id;if(scope==="assigned")return actor===d.assigned_employee;if(scope==="participant")return d.participants?.includes(actor);return true;}
if(c.action==="view"){if(d.policy==="history"&&!c.historical)return false;if(d.policy==="public"&&d.status!=="published")return false;return r.view.some(match);}
if(c.action==="edit")return d.status==="draft"&&r.edit.some(match);
if(c.action==="approve")return ["pending","pending_review"].includes(d.status)&&actor!==d.owner&&(d.policy==="approval"?actor===d.current_approver:actor===d.reviewer)&&r.approve.some(match);
return false;}
for(const c of cases)ok(authorize(c)===c.expected,"ACL "+c.id);
for(const a of approvals){ok(em.has(a.requester)&&a.participants.every(x=>em.has(x))&&a.participants.includes(a.requester)&&!a.executed,"approval "+a.approval_id);ok(a.status==="pending"?a.current_approver!==a.requester&&a.participants.includes(a.current_approver):a.current_approver===null,"approver "+a.approval_id);let state=null;for(const e of events.filter(e=>e.approval_id===a.approval_id)){ok(e.from===state&&a.participants.includes(e.actor),"event "+a.approval_id);if(["approved","rejected"].includes(e.to))ok(e.actor!==a.requester,"self approval "+a.approval_id);state=e.to;}ok(state===a.status,"status "+a.approval_id);}
for(const q of qa)for(const p of q.sources)ok(pathset.has(p),"QA source "+q.case_id+" "+p);
ok(approvals.find(a=>a.approval_id==="APR-001").amount_vnd===entities.quotes.find(q=>q.quote_id==="QT-034").subtotal_vnd,"APR-001 amount");
ok(approvals.find(a=>a.approval_id==="APR-004").amount_vnd===entities.quotes.find(q=>q.quote_id==="QT-032").subtotal_vnd,"APR-004 amount");
ok(approvals.find(a=>a.approval_id==="APR-006").amount_vnd===entities.orders.find(o=>o.order_id==="ORD-030").total_vnd,"APR-006 amount");
return {checks,errors};}
const docs=j('access/document-index.json');const result=checkFixture(docs,j('access/policies.json'),j('access/principals.json'),j('access/validation-cases.json'),j('evaluation/questions.json'),j('data/approvals.json'),j('data/approval_events.json'),paths,{quotes:j('data/quotes.json'),orders:j('data/orders.json')});
for(const d of docs){const s=read(d.path);const fm=s.split('---')[1]??'';const fields={doc_id:d.doc_id,owner:d.owner,reviewer:d.reviewer,status:d.status,access_policy:d.policy,...(d.customer_id?{customer_id:d.customer_id}:{}),...(d.assigned_employee?{assigned_employee:d.assigned_employee}:{}),...(d.participants?{participants:d.participants.join(','),current_approver:d.current_approver??'none'}:{})};for(const [k,v] of Object.entries(fields)){result.checks++;if(!fm.split('\\n').includes(k+': '+v)&&!fm.split('\n').includes(k+': '+v))result.errors.push('frontmatter '+d.path+' '+k);}result.checks++;if(/\bDEMO\b|giả lập|mô phỏng/i.test(s))result.errors.push('business label '+d.path);}
console.log(JSON.stringify(result,null,2));if(result.errors.length)process.exitCode=1;
