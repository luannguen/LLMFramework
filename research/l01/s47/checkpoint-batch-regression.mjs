// Research-only regression: no real GitHub calls, stop at first attempted write.
import { publishTextCheckpoint } from "../s46/checkpoint-transaction.mjs";

async function probe(publish, extraPath) {
  const parent = "a".repeat(40), checkpointPath = "docs/checkpoints/L01-S47.md";
  const files = { [checkpointPath]: "# New checkpoint", "docs/RESEARCH-STATE.md": "state",
    "docs/discussions/2026-11-30.md": "journal" };
  if (extraPath) files[extraPath] = "unwanted replacement";
  const writes = [];
  const adapter = {
    async mcp__GitHub__fetch({url}) {
      let content;
      if (url.includes("/git/ref/heads/")) content={object:{sha:parent}};
      else if (url.includes("/git/commits/")) content={tree:{sha:"b".repeat(40)}};
      else if (url.includes("/git/trees/")) content={truncated:false,tree:[
        {path:"docs/checkpoints/L01-S46.md",mode:"100644"},
        {path:"docs/RESEARCH-STATE.md",mode:"100644"},
        {path:"docs/discussions/2026-11-30.md",mode:"100644"}]};
      else throw Error("Unexpected mock read");
      return {result:{content:JSON.stringify(content)}};
    },
    async mcp__GitHub__create_tree() { writes.push("create_tree"); throw Error("MOCK_STOP_BEFORE_WRITE"); }
  };
  try {
    await publish(adapter,{repository:"test/example",branch:"main",expectedHead:parent,
      message:"L01-S47 probe",checkpointPath,files});
    throw Error("Unexpected successful mock");
  } catch (error) {
    return {extraPath,attemptedWrites:writes,error:error.message};
  }
}
async function regression(publish) {
  const rows=[];
  for (const path of ["docs/checkpoints/L01-S46.md","docs/checkpoints/L01-S48.md",null])
    rows.push(await probe(publish,path));
  for(const row of rows.slice(0,2))
    if(row.attemptedWrites.length!==0||!row.error.startsWith("Additional checkpoint path is forbidden:"))
      throw Error("Checkpoint batch guard failed: "+JSON.stringify(row));
  if(rows[2].attemptedWrites.join(",")!=="create_tree"||rows[2].error!=="MOCK_STOP_BEFORE_WRITE")
    throw Error("Valid input did not reach first write");
  return rows;
}
console.log(JSON.stringify(await regression(publishTextCheckpoint),null,2));
