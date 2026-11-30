// Research-only reuse candidate, S46. GitHub connector adapter, not a product runtime.
// Caller must first read project rules, authorize scope, review text changes and pin their parent.
// No automatic retries, force, deletion, deployment, or claims of semantic correctness.
export async function publishTextCheckpoint(tools, { repository, branch, expectedHead, message, checkpointPath, files }) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository) || !/^[\w.-]+$/.test(branch) ||
      !/^[0-9a-f]{40}$/.test(expectedHead) || typeof message !== "string" || !message.trim())
    throw Error("Invalid repository, branch, expected head or message");
  const entries = Object.entries(files);
  if (!/^docs\/checkpoints\/L01-S\d+\.md$/.test(checkpointPath) ||
      !Object.hasOwn(files, checkpointPath) || !Object.hasOwn(files, "docs/RESEARCH-STATE.md") ||
      !entries.some(([path]) => /^docs\/discussions\/\d{4}-\d{2}-\d{2}\.md$/.test(path)))
    throw Error("Missing checkpoint, research state or journal");
  for (const [path, content] of entries) {
    // Exactly one new checkpoint per publication; never include another checkpoint in the batch.
    if (path.startsWith("docs/checkpoints/") && path !== checkpointPath)
      throw Error("Additional checkpoint path is forbidden: " + path);
    if (typeof content !== "string" || path.includes("\\") ||
        path.split("/").some(part => !part || part === "." || part === ".."))
      throw Error("Only reviewed regular UTF-8 text updates are supported");
  }
  const read = async path => JSON.parse((await tools.mcp__GitHub__fetch({
    url: "https://api.github.com/repos/" + repository + "/" + path
  })).result.content);
  const readHead = async () => (await read("git/ref/heads/" + branch)).object.sha;
  if (await readHead() !== expectedHead) throw Error("Parent changed; inspect and reconcile before writing");
  const parent = await read("git/commits/" + expectedHead);
  const existing = await read("git/trees/" + parent.tree.sha + "?recursive=1");
  if (existing.truncated || existing.tree.some(item => item.path === checkpointPath))
    throw Error("Cannot establish that checkpoint path is new");
  // Refuse silently replacing existing non-regular files (including executables and symlinks).
  const modes = new Map(existing.tree.map(item => [item.path, item.mode]));
  for (const [path] of entries) {
    if (modes.has(path) && modes.get(path) !== "100644") throw Error("Unsupported existing file mode: " + path);
  }
  const tree = (await tools.mcp__GitHub__create_tree({
    repository_full_name: repository, base_tree_sha: parent.tree.sha,
    tree_elements: entries.map(([path, content]) => ({path, mode:"100644", type:"blob", content}))
  })).result.sha;
  const commit = (await tools.mcp__GitHub__create_commit({
    repository_full_name: repository, tree_sha: tree, parent_sha: expectedHead, message
  })).result.sha;
  const candidate = await read("git/commits/" + commit);
  if (candidate.tree.sha !== tree || candidate.parents.length !== 1 || candidate.parents[0].sha !== expectedHead)
    throw Error("Unexpected commit parent/tree: " + commit);
  // Verify exact supplied text at the candidate commit before moving the branch.
  for (const [path, content] of entries) {
    const result = await tools.mcp__GitHub__fetch_file({repository_full_name:repository,path,ref:commit});
    if (result.result.content !== content) throw Error("Candidate content mismatch: " + commit + " " + path);
  }
  const updated = await tools.mcp__GitHub__update_ref({
    repository_full_name: repository, branch_name: branch, sha: commit,
    expected_sha: expectedHead, force: false
  });
  if (!updated.result.success) throw Error("Ref update failed; inspect head before retry: " + commit);
  const observedHead = await readHead();
  if (observedHead !== commit) throw Error("Published ref no longer matches candidate; inspect: " + commit + " / " + observedHead);
  return {commit, parent:expectedHead, verifiedHead:observedHead, verifiedFiles:entries.map(([path])=>path)};
}
