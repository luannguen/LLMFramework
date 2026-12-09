// Code Mode: chạy toàn bộ đoạn này trong functions.exec, chỉnh request theo nhiệm vụ.
// Công cụ không tự được đăng ký chỉ vì file tồn tại trên GitHub.
const request = {
  task: "VENA đã có gì liên quan QR và SKU, còn điều gì chưa xác nhận?",
  branch: "memory/vena", leaf: "PRODUCT.md", maxChars: 2500
};
const repo = "luannguen/LLMFramework";
const read = async (ref, path) =>
  (await tools.mcp__GitHub__fetch_file({repository_full_name:repo,ref,path})).result;
const head = async branch => JSON.parse((await tools.mcp__GitHub__fetch({
  url:"https://api.github.com/repos/"+repo+"/git/ref/heads/"+branch
})).result.content).object.sha;
const memory = await read("main","MEMORY.md");
const mainRef = await head("main");
if ((await read(mainRef,"MEMORY.md")).sha !== memory.sha)
  throw Error("Main changed; restart recall");
const index = await read(mainRef,"memory/INDEX.md");
if (!/^memory\/[a-z0-9-]+$/.test(request.branch) ||
    !index.content.includes("`"+request.branch+"`"))
  throw Error("Branch not registered");
if (!/^[A-Z][A-Z0-9_-]*\.md$/.test(request.leaf) || request.leaf==="MAP.md")
  throw Error("Select a leaf, not map");
const ref = await head(request.branch);
const map = await read(ref,"MAP.md");
if (!map.content.includes(request.leaf)) throw Error("Leaf not in map");
const leaf = await read(ref,request.leaf);
const packet = {
  task:request.task,
  memory_revision:memory.sha,
  source:{repo,branch:request.branch,commit:ref,path:request.leaf,blob:leaf.sha},
  evidence:leaf.content,
  rule:"Giữ mức xác nhận và nguồn; không suy diễn trạng thái triển khai."
};
const chars=JSON.stringify(packet).length;
if (chars>request.maxChars) throw Error("Packet over budget; select smaller leaf/range");
text({packet,metrics:{packet_chars:chars,leaf_chars:leaf.content.length,
  intermediate_chars_not_emitted:memory.content.length+index.content.length+map.content.length}});
