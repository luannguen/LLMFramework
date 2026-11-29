// Research-only finite fixture. No LLM, external dependencies, real data, or production IO.
// Run: node research/l01/s09-state-fixture.mjs
function run() {
  const lit = (predicate, entity, scope, snapshot, sign = "+") =>
    JSON.stringify([predicate, entity, scope, snapshot, sign]);
  const claim = (predicate, entity = "u1", scope = "project-A", snapshot = "t1") =>
    lit(predicate, entity, scope, snapshot);
  const negate = key => { const x = JSON.parse(key); x[4] = x[4] === "+" ? "-" : "+"; return JSON.stringify(x); };
  const p = claim("eligible-member"), q = claim("candidate"), r = claim("visible-candidate"), z = claim("account-exists");
  const pOther = claim("eligible-member","u1","project-B");
  const pLater = claim("eligible-member","u1","project-A","t2");
  const auth = claim("authorized-to-assign"), policy = claim("policy-satisfied"), enough = claim("material-evidence-sufficient"), oracle = claim("verification-plan-sufficient");
  // This toy's signed ground rules are expressly stipulated, not inferred from natural language.
  // No default negation, no unrestricted implication, no claims of production completeness.
  const rules = [
    {id:"r1",if:[p],then:q},
    {id:"r2",if:[q],then:r},
    {id:"r3",if:[r],then:q},
  ];
  const evidence = new Map();
  function add(id,key) {
    if(evidence.has(id)) throw Error("duplicate evidence id");
    evidence.set(id,{key,active:true});
  }
  function retract(id) {
    if(!evidence.has(id)) throw Error("unknown evidence id");
    evidence.get(id).active=false;
  }
  // Recompute grounded closure from active root evidence after each event.
  // Positive finite fragment: a cycle cannot supply its own seed.
  function closure() {
    const s=new Set([...evidence.values()].filter(e=>e.active).map(e=>e.key));
    let changed=true;
    while(changed) { changed=false;
      for(const rule of rules) if(rule.if.every(k=>s.has(k))&&!s.has(rule.then)) {s.add(rule.then);changed=true;}
    }
    return s;
  }
  function value(key,s=closure()) {
    return s.has(key) ? (s.has(negate(key))?"B":"T") : (s.has(negate(key))?"F":"N");
  }
  // Returns gate status, not permission to mutate.
  function gate(values) {
    if(values[0]==="F"||values[1]==="F") return "BLOCKED";
    if(values.includes("B")) return "RESOLVE_CONFLICT";
    if(values.every(v=>v==="T")) return "CANDIDATE_READY";
    return "NEED_EVIDENCE";
  }
  let assertions=0; const trace=[];
  function expect(got,want,label) {
    assertions++;
    if(JSON.stringify(got)!==JSON.stringify(want)) throw Error(label+": "+JSON.stringify(got)+" != "+JSON.stringify(want));
  }
  function step(event,expected) {
    const actual=[value(p),value(q),value(r),value(z),value(pOther),value(pLater)];
    expect(actual,expected,event);trace.push({event,actual});
  }
  add("account",z); step("initial: no seed",["N","N","N","T","N","N"]);
  add("e1",p); step("first support",["T","T","T","T","N","N"]);
  add("e2",p); step("second support",["T","T","T","T","N","N"]);
  add("other",negate(pOther)); add("later",negate(pLater));
  step("other scope and time",["T","T","T","T","F","F"]);
  add("contra",negate(p)); step("same-snapshot conflict",["B","T","T","T","F","F"]);
  // Positive stipulated rules still derive candidate; decision gates must not treat p=B as permission.
  retract("e1");step("one support withdrawn",["B","T","T","T","F","F"]);
  retract("e2");step("all positive roots withdrawn; cycle disappears",["F","N","N","T","F","F"]);
  retract("contra");step("no evidence remains",["N","N","N","T","F","F"]);
  add("e3",p);step("new support; recover",["T","T","T","T","F","F"]);
  expect(evidence.size,7,"retain evidence history");
  expect([...evidence.values()].filter(e=>!e.active).length,3,"inactive evidence history");
  const distribution={};
  for(const a of ["T","F","N","B"]) for(const b of ["T","F","N","B"])
    for(const c of ["T","F","N","B"]) for(const d of ["T","F","N","B"]) {
      const got=gate([a,b,c,d]);distribution[got]=(distribution[got]||0)+1;
      expect(got==="CANDIDATE_READY",a==="T"&&b==="T"&&c==="T"&&d==="T","no premature candidate ready");
    }
  for(const [input,want] of [
    [["F","B","T","T"],"BLOCKED"],[["T","B","T","T"],"RESOLVE_CONFLICT"],
    [["T","T","N","T"],"NEED_EVIDENCE"],[["T","T","F","T"],"NEED_EVIDENCE"],
    [["T","T","T","T"],"CANDIDATE_READY"]
  ]) expect(gate(input),want,"gate precedence");
  add("auth",auth);add("policy",policy);add("enough",enough);add("oracle",oracle);
  const gateNow=()=>gate([auth,policy,enough,oracle].map(k=>value(k)));
  expect(gateNow(),"CANDIDATE_READY","initial ready");
  add("policy-contradiction",negate(policy));expect(gateNow(),"RESOLVE_CONFLICT","reopen readiness");
  retract("policy-contradiction");expect(gateNow(),"CANDIDATE_READY","recover readiness");
  retract("auth");expect(gateNow(),"NEED_EVIDENCE","lost authorization evidence");
  return {assertions,trace,gateCases:256,distribution,limitations:"Hand-authored exact keys, trusted root records, fixed positive signed ground rules and toy policy; no NLP, source validation, full TMS, model benchmark, or production authorization."};
}

console.log(JSON.stringify(run(), null, 2));
