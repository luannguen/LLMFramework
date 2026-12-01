// Prepare one subject's initial instructions for the S64 development comparison.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const [caseId, arm, ...extra] = process.argv.slice(2);
if (!["L-A", "E-A"].includes(caseId) || !["B", "D"].includes(arm) || extra.length) {
  process.stderr.write("Usage: node prepare.mjs <L-A|E-A> <B|D>\n");
  process.exit(2);
}

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const prompts = read("../s11/prompts.md");

function between(text, start, end) {
  const startIndex = text.indexOf(start);
  const endIndex = text.indexOf(end, startIndex + start.length);
  if (startIndex < 0 || endIndex < 0) {
    throw new Error("Prompt section missing. Use the S64 revision.");
  }
  return text.slice(startIndex + start.length, endIndex).trim();
}

const common = between(prompts, "## Common prompt (all arms)\n", "## A —");
let treatment;
if (arm === "B") {
  treatment = between(prompts, "## B — short framing prompt\n", "## D —");
} else {
  const skill = read("../../../.agents/skills/l01/SKILL.md");
  const metadataEnd = skill.indexOf("\n---\n");
  if (metadataEnd < 0 || !skill.slice(0, metadataEnd).includes('version: "0.3.1"')) {
    throw new Error("S64 requires L01 v0.3.1. Use the S64 revision.");
  }
  treatment = skill.slice(metadataEnd + "\n---\n".length).trim();
}

const replay = fileURLToPath(new URL("../s11/replay.mjs", import.meta.url));
const initial = JSON.parse(execFileSync(process.execPath, [replay, caseId, arm], { encoding: "utf8" }));
process.stdout.write([common, treatment, JSON.stringify(initial.view, null, 2)].join("\n\n") + "\n");
