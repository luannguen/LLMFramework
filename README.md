# LLMFramework Memory Portable — M17.1 export
Package profile 1.0.0; source M17 a89de747139cb464e3dbca1887114d900e2c5997 (2026-12-10).
Purpose: add selective, persistent, correctable memory to an existing LLM/agent, not replace its model or rebuild the host application.
Start with [INSTALL](INSTALL.md), then [PORTABILITY](PORTABILITY.md), [MIGRATION](MIGRATION.md), [acceptance](tests/ACCEPTANCE.md). GeneX/Base44 handoff: [prompt](adapters/base44/GENEX-PROMPT.md).
Normative semantics: reference/memory/MODEL.md (ASM/1), ALGEBRA.md (ALG/1), REUSE.md (MEMO/1). These are verbatim upstream; file paths, historical VENA examples and upstream execution environment are NOT host configuration or seed data. PORTABILITY maps storage/authority without changing meaning. D-0008 and reference/tools are historical evidence and Code Mode examples, not executable Base44 deployment code. Links to original main/other branches are research references, not import dependencies.
Templates start empty. No MID, domain records, checkpoint, tenant data, legacy archive or secrets from the upstream project are seeded. Git ancestry still contains original history; export only this branch tree, never transfer repository history into GeneX. Do not make private sources public.
This package is a portable contract, reference source, empty templates, migration and verification plan, not a production Base44 runtime. Host implements adapter and tests; no claim of token improvement, automated bootstrapping or production acceptance. No new inference engine/vector DB required.

## ChatGPT account add-on — M19
See [chatgpt/INSTALL.md](chatgpt/INSTALL.md), [owner instructions](chatgpt/CUSTOM-INSTRUCTIONS.txt), [portable template](chatgpt/CUSTOM-INSTRUCTIONS-TEMPLATE.txt). Manual starter is a derived M19 profile; pinned M17 Base44 reference unchanged. Share only selected clean files, never original Git history or the owner's repository pointer.
