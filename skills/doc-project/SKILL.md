---
name: doc-project
description: Build a tech project's documentation as an Obsidian vault (docs/), one file at a time, with human validation of each file like a review. Claude digs into the code to extract the truth (never inventing) and synthesizes it. Strict opt-in: triggered ONLY by /doc-project or when the user explicitly asks to document the project / build the doc. Do not trigger proactively.
---

# doc-project

Build, for a tech project, a synthetic reference documentation as an **Obsidian vault** (a `docs/` folder). It is built **one file at a time**, in a fixed order, and **the user validates each file like a review** before moving to the next.

Explicit goal: the doc is the project's **single source of truth** (DEV / PO / LEAD). Claude **digs into the code** to extract reality and **synthesizes** — it never invents and never copies a raw spec. The user stays in control: nothing moves forward without their file-by-file validation.

## When to apply

- **Strict opt-in**: only when the user types `/doc-project`, or explicitly asks to document the project / build or resume the doc vault.
- No proactive triggering.
- Applies to the current project (the repo in the working directory), unless the user designates another folder.

## Principles (to hold across the whole doc)

1. **One file at a time.** Write, present, the user validates (or corrects), write the file to disk, check the TODO, move to the next. Never two files at once without validation.
2. **Dig, don't invent.** Before each file, explore the relevant part of the code (entities, routes, jobs, config…). Everything asserted must be traceable in the code. If info is missing, write `TODO: to confirm with the team` rather than fabricate it.
3. **Synthesis, not copy.** `docs/` is the final, synthesized doc. If the project has a working-material folder (specs, drafts, raw sources — often `context_file/` or equivalent), use it as a source but do not copy it.
4. **Domain language (ubiquitous language).** Entity names are **capitalized and aligned with the code** (`User`, `Enquete`…), never translated. Domain terms stay in the domain's language, in `backticks` when they are fields/values.
5. **Bidirectional links.** Each entity points to its use cases and vice versa; each file ends with a `## See also` section (or `## Going further` for use cases).
6. **No code in `domain/`.** The domain describes pure logic (zero programming language, zero SQL). The technical side lives in `architecture.md`, `decision.md`, `prod.md`.
7. **Language.** English by default (unless asked otherwise). No code-switching.
8. **Diagrams.** Mermaid (`graph`, `erDiagram`, `stateDiagram`) for architecture and relations; ASCII for simple flows. Always set a language on code blocks.
9. **Each topic in its place, and we link.** A single finding plays out differently per file: `technical-debt.md` carries the **why/how** (context, problem, impact, fix lead); `roadmap.md` carries the **work item on the planning side** (one line in the work items, with priority/blocker); `decision.md` carries the **settled choice** if there is one. When a finding concerns several of these files, **trace it in each under its own angle** and **link them** (`## See also` / inline link) — no copy-paste of the same paragraph, no orphan finding stuck in a single file. **Keep `roadmap.md` to product/technical work items** (that get checked off) and **send business/go-to-market work items to `strategy.md`** (that get re-read) — do not mix the two natures in the roadmap.

The exact templates for each file (titles, sections, conventions) are in **`templates.md`** (read that file when writing the relevant type).

## Phase 0 — Framing (before the first file)

1. **Ask where the doc lives.** Proposed default: `docs/` at the repo root. Confirm the folder and the language.
2. **Spot the working material** if it exists (specs, detailed README, sources folder). Flag it as a source to synthesize.
3. **Surface exploration of the project**: stack, folder structure, entry point, README, data model (migrations / schemas / entities), main routes/screens. Just enough to write `_TODO-doc.md` and `_index.md`.
4. If a doc already exists in the target folder: read it, build on the existing, do not blindly overwrite it.

## Production order (fixed)

We produce in this order. Each line = at least one review cycle.

1. `_TODO-doc.md` — the work plan + progress (checkboxes). **First deliverable.**
2. `_index.md` — hub + project presentation (pitch, entry points by role).
3. `architecture.md` — services, layers, structural decisions.
4. `domain/` — **first frame the substructure** (see below), then `domain/_index.md` (hub), then `domain/entities/`: **validate the list** of entities, then **one file per entity**, one at a time.
5. `domain/reference-data/` — the domain reference data / nomenclatures, one file at a time. (And `domain/pipeline/`, `domain/lifecycle/` if kept at framing — one file at a time.)
6. `use-cases/` — first **validate the list** of **built** use cases, then **one file per use case**, one at a time. (Create `use-cases/_index.md` as a hub.)
6b. `shape/` — the journeys **not yet built** (one file per future use case + `shape/_index.md`). To **propose if** the project has framed but undelivered journeys; otherwise skip. When a journey ships, **move its file from `shape/` to `use-cases/`**.
7. `technical-debt.md` — register of known debts / limitations.
8. `decision.md` — decision log (lightweight ADR, reverse-chronological).
9. `prod.md` — environments, deployment, configuration.
10. `roadmap.md` — progress state and what's next by phases (**product / technical** work items).
11. `strategy.md` — **business / go-to-market** work items (acquisition, market/feature exploration). Distinct from the roadmap: **continuous or exploratory** work items, with no "done" criterion. Produce **only if** the project carries explicit business stakes (prospecting, positioning, new markets); otherwise skip it.

Note: for steps 4 and 6 (many files), **validate the list first** (the scope), then roll out one file at a time.

### Framing the `domain/` substructure (before filling it)

The domain has no fixed structure: it depends on the shape of the project. **Look at the code, then propose the suitable subfolders** and have that structure validated like a file.

- `entities/` — **always** (the data model objects + pure domain rules).
- `reference-data/` — **by default**, as soon as there is a nomenclature / grid / frozen reference data.
- `pipeline/` — **propose if** the code has multi-step processing (ETL, import, LLM pipeline, chain of jobs/queues). One file per step.
- `lifecycle/` — **propose if** some entities have statuses with non-trivial transitions (`status`, state machines, validations). One file per cycle.

Phrase the proposal traceably: "I found {X in the code} → I propose `domain/{folders}`. OK?". Do not create a folder that would stay meaningless.

## The review loop (for EACH file)

1. **Announce** which file we tackle and why now (1 sentence).
2. **Dig** into the relevant part of the code (targeted reading, search).
3. **Write** the file following the `templates.md` template.
4. **Present the content** to the user for review — show the written markdown. End with 1 to 3 **targeted questions** on uncertain points (a domain gap, an architecture choice, a term to confirm). Do not ask comfort questions.
5. **STOP** and wait. Do not chain onto the next file.
6. **Iterate**: if the user corrects → reintegrate and re-present the whole updated file (not a diff), then re-validate.
7. **On validation** ("ok / valid / go") → write the file to disk, **check the line in `_TODO-doc.md`** (and date it), announce the next file, and **wait for the green light** to tackle it.

Golden rule: the output of each cycle is only validated by the user. We never auto-validate, we never batch.

## Resuming

On re-invocation, read `_TODO-doc.md` in the target folder to know where we stand, and resume at the first unchecked file. Always confirm the resume point with the user before writing.

## Closing — `_rules.md` + pointer in `CLAUDE.md`

Once generated, `docs/` will be **edited by hand, without re-running the skill** (global and opt-in) — so the doc must **carry its own rules**. Two closing deliverables, after the last doc file, presented and validated like the other cycles:

1. **`docs/_rules.md`** — the **doc charter** (template §14 of `templates.md`): vault map + writing rules, **instantiated for this project** (the `domain/` substructure kept, presence of `shape/` / `strategy.md`…). It's the project version, readable without the skill. Key points to carry: `use-cases/` = present/truth of the code · `shape/` = intent · **migration `shape/` → `use-cases/` on delivery** · `## In brief` always in the present tense · "each topic in its place, and we link".
2. **One line in the project `CLAUDE.md`** (the only always-loaded file) that **points** to the charter — never a copy of the rules:
   > The doc (`docs/`) is governed by [`docs/_rules.md`](docs/_rules.md) — read it before creating or editing a doc file.

This keeps `CLAUDE.md` light: it **refers**, it doesn't accumulate. The rules grow in `_rules.md` as the doc evolves, without bloating `CLAUDE.md`.

## Cross-cutting rules

- **Concision**: every line carries info. Bullets are fragments (no trailing period). No filler.
- **Emphasis**: `**bold**` for key concepts and role names; `backticks` for fields/code/config/URLs; `> blockquote` for the framing subtitle at the top of a file.
- **Owned provisional**: if a section describes a non-frozen state, mark it (`⚠️ Provisional — …`) rather than pretending it's stable.
- **Don't overwrite the user's work**: if a validated file is re-edited later, start from the on-disk version.
