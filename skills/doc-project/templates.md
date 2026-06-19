# Templates — doc-project

Exact templates for each file type. `{placeholders}` to replace. Always: H1 = page title, H2 = major sections, H3 rare. Relative internal links (`entities/user.md`, `../architecture.md`). A one-line subtitle (no heading) or a framing `> blockquote` right under the H1 when indicated.

---

## 1. `_TODO-doc.md`

Meta-doc: work plan + progress. First file produced.

```markdown
# TODO — Doc {Project}

> Work plan of the doc. We handle **one file at a time**, in order, with validation at each step.

## Settled decisions (framing)

- `docs/` = final synthesized doc (source of truth DEV/PO/LEAD). The raw material lives in `{context_file/ or equivalent}`.
- `_index.md` merges index + presentation (hub by role + objective).
- `domain/` = domain language, **zero code**. The technical side lives in `architecture.md` / `decision.md` / `prod.md`.
- {other project-specific framing decisions}

## List of files to do

- [x] **0. `_TODO-doc.md`** — this file.
- [ ] **1. `_index.md`** — hub + presentation.
- [ ] **2. `architecture.md`** — services, layers, structural decisions.
- [ ] **3. `domain/entities/`** — one entity per file.
- [ ] **4. `domain/reference-data/`** — domain reference data.
- [ ] **5. `use-cases/`** — one use case per file.
- [ ] **6. `technical-debt.md`**
- [ ] **7. `decision.md`**
- [ ] **8. `prod.md`**
- [ ] **9. `roadmap.md`** — product/technical work items.
- [ ] **10. `strategy.md`** — business/go-to-market work items (if the project carries any).

## Done

- {YYYY-MM-DD} — `_TODO-doc.md` laid down.

## Remaining (doc lifecycle)

- {maintenance tasks / files to enrich over time}
```

Conventions: `[x]`/`[ ]`; check + date in "Done" at each validation.

---

## 2. `_index.md` (root hub)

```markdown
# {Project}

> {One or two lines: what the product does, for whom, the central concept in **bold**.}

## Presentation

{2–3 paragraphs: what the user does with the tool, the typical journey (a few steps), the product's cardinal rule, the current scale / status.}

## Where to start

- [Use cases](use-cases/) — the end-to-end user journeys, product language (no code).
- [Domain](domain/) — entities, reference data, lifecycles (zero code).
- [Architecture](architecture.md) — services and layers.
- [Decisions](decision.md) · [Technical debt](technical-debt.md) · [Prod](prod.md) · [Roadmap](roadmap.md){ · [Strategy](strategy.md) if applicable}

## Working material

- `{context_file/ or equivalent}` — specs, drafts, raw sources. We **synthesize** from there, we don't copy.
```

---

## 3. `architecture.md`

```markdown
# Architecture — {Project}

> The services and the layers.{ ⚠️ **Provisional** — overview of the system as it is today, if applicable.}

## The services

```mermaid
graph LR
    U[Browser/Client] --> APP[{Application service}]
    APP --> DB[({Database})]
    APP --> EXT[{External service}]
```

- **{Service}** carries {responsibility}.
- {…}

## The layers (code)

| Layer | Role |
|---|---|
| `{folder/}` | {domain objects and pure rules} |
| `{folder/}` | {orchestration / use cases} |
| `{folder/}` | {I/O access: DB, HTTP, …} |

## {The pipeline / the main flow} (overview)

{ASCII or mermaid of the main flow: jobs, queues, steps.}

## Structural decisions

- **{Decision}** — {why, in one sentence}.
- {…}

## See also

- [Decisions](decision.md) · [Prod](prod.md) · [Domain](domain/)
```

---

## 4. `domain/_index.md` (domain hub)

```markdown
# Domain — {Project}

> The product's domain language, **without technical detail**. Entities, reference data{, pipeline, lifecycles}.

## Entities

- [{Entity}](entities/{entity}.md) — {one line}.

## Reference data

- [{Reference}](reference-data/{ref}.md) — {one line}.

{## Pipeline / ## Lifecycle — only if the project has step-based processing.}
```

---

## 5. `domain/entities/{entity}.md`

H1 = entity name **capitalized, code-aligned**. One-line subtitle above the H1. **Zero code.**

```markdown
{One line summarizing the entity.}

# {Entity}

{1–3 introductory sentences: what the entity is and its role.}

## Characteristics

- **{Rule/property}**: {explanation}.
- {…}

## Modeling

| Field | Type | Notes |
|---|---|---|
| `{field}` | {type} | {constraint / meaning} |

## Relations

```mermaid
erDiagram
    {Entity} ||--o{ {OtherEntity} : "{relation}"
```

## See also

- [{OtherEntity}]({other}.md) · [{OtherEntity}]({other}.md)
- Use case: [{Use case}](../../use-cases/{uc}.md)
```

---

## 6. `domain/reference-data/{ref}.md`

```markdown
{One line: what this reference frames.}

# {Reference}

> Source of truth: `{source path}`{ — version `@x.y.z` if applicable}.

## Structure

{Description; table if taxonomy:}

| {Family} | {Code} | {…} |
|---|---|---|
| {…} | {…} | {…} |

## Usage in the product

- {where and how this reference data is used}.

## See also

- [{Entity}](../entities/{entity}.md)
```

---

## 6b. `domain/pipeline/{step}.md` (if kept)

A processing step. One-line subtitle above the H1. **Zero code**: describe the transformation, not the implementation.

```markdown
{One line: what this step does, from what to what.}

# {Step name}

## Principle

{What the step transforms, its role in the chain. State whether deterministic (code) or LLM.}

## Format

{Input / output format. Typed code block if relevant.}

## Rules

- **{Rule}**: {constraint / invariant}.

## Known limitations

- {edge cases, what is not handled}.

## See also

- Previous step: [{Step}]({prev-step}.md) · next: [{Step}]({next-step}.md)
- Entity: [{Entity}](../entities/{entity}.md)
```

---

## 6c. `domain/lifecycle/{cycle}.md` (if kept)

A state machine. One-line subtitle above the H1.

```markdown
{One line summarizing the cycle: pending → running → done/failed, e.g.}

# {Cycle name}

{1–2 sentences: which entity's cycle this is and why it matters.}

```
{state} ──► {state} ──► {state}
                └───► {alternative state}
```

| Status | Meaning |
|---|---|
| `{status}` | {what it means} |

## Transitions

- **{transition}**: {trigger, guard, effect}.

## See also

- Entity: [{Entity}](../entities/{entity}.md)
```

---

## 7. `use-cases/_index.md` (use cases hub)

```markdown
# Use cases — {Project}

> **Built** use cases, told from the user's side (product language, no code).
> Journeys not yet built live in [`../shape/`](../shape/).

- [{Use case}]({uc}.md) — {one line describing the journey}.
```

---

## 8. `use-cases/{uc}.md`

One-line subtitle above the H1. User side, no implementation. **A use case = a built journey**: it describes the real thing, always in the present tense. The not-yet-built goes in `shape/` (§8b), not here.

```markdown
{One line summarizing the journey.}

# {Use case name}

## In brief

{3–5 sentences: the happy path and the context, user side. **Always present tense** — describes what exists. An upcoming evolution goes in `## Planned evolution`, not in `In brief`.}

## Who does what

1. The **{actor}** ({role detail}) {action}.
2. {next step}.

## Rules

- **{Rule}**: {explanation / server constraint}.

## Known limitations

- **{Limitation}**: {what is not (yet) handled} ({**not coded**} if relevant).

## Planned evolution

{Optional — only if an evolution of the **same** journey is framed. One line + link, not the detail; the detail lives in `shape/`. If nothing planned, remove the section.}
- **{Evolution}** → [shape/{uc-evolution}](../shape/{uc-evolution}.md) · [roadmap](../roadmap.md#...)

## Going further

- [{Next use case}]({next-uc}.md) — the continuation of the journey.
- Domain: [{Entity}](../domain/entities/{entity}.md) · [{Entity}](../domain/entities/{entity}.md)
```

---

## 8b. `shape/` — use cases not yet built

`shape/` = the **definition** work (Shape Up) of a journey before building it. Same product language as a use case, but it's an **intent**, not the real thing. Lifecycle: a file is born in `shape/`, and **on delivery we move it to `use-cases/`** (remove the banner, it becomes truth of the code). Forgetting this move = `shape/` rots; the reflex: check "Done" in the roadmap → move the file.

`shape/_index.md` hub:

```markdown
# Shape — {Project}

> Journeys **not yet built**, defined on the product side. Migrate to [`../use-cases/`](../use-cases/) on delivery.
> `draft` = in framing · `ready` = shaped, ready to build.

- [{Target use case}]({uc}.md) `draft` — {one line}. → [roadmap](../roadmap.md#...)
```

`shape/{uc}.md` file — an ordinary use case (§8), plus a status header and a banner:

```markdown
---
shape: draft
---

{One line summarizing the targeted journey.}

# {Use case name}

> [!warning] Not yet built — product intent, not current behavior.
> Work item: [roadmap](../roadmap.md#...).

## In brief

{… same sections as a use case (§8). Written as a target: this is what the journey will do.}
```

---

## 9. `technical-debt.md`

```markdown
# Technical debt — {Project}

> Register of known debts / limitations to address. One section per debt.

## How to add an entry

```markdown
## <Short title>

- **Context**: where it lives (module, screen, table).
- **Problem**: what's wrong or diverges from the spec.
- **Impact**: business or UX consequence, who suffers it.
- **Fix**: the planned lead + the trigger ("when we tackle X").
```

## {Debt title}

- **Context**: {…}
- **Problem**: {…}
- **Impact**: {…}
- **Fix**: {…}
```

---

## 10. `decision.md`

Lightweight ADR log, **reverse-chronological** (most recent on top). One section per decision, separated by `---`.

```markdown
# Technical decisions — {Project}

> Log of architecture decisions (lightweight ADR). One section per decision, most recent on top.

---

## {YYYY-MM-DD} — {Brief decision title}

### Decision

{What was decided.}

### Why

1. **{Reason}**: {detail}.
2. {…}

### Status

{✅ Implemented | 📋 Settled | ⏳ Deferred} — {short detail}.

---
```

---

## 11. `prod.md`

```markdown
# Prod — {Project}

> Environments, deployment and configuration.{ ⚠️ **Provisional** — if applicable.}

## The environments

- **Local**: {how it runs locally}.
- **{Staging / target}**: {…}.
- **Production**: {…}.

## Configuration

- **{Topic}**: {env variables `BACKTICKS`, secrets, configurable adapters}.

## Reference data

- {seed, test fixtures, pre-loaded data}.

## To settle

- {prod decisions still pending}.
```

---

## 12. `roadmap.md`

```markdown
# Roadmap — {Project}

> {⚠️ Provisional — structure to redefine, if applicable.}

## Done ({current phase})

- {shipped feature}.

## Remaining {phase} work items

- **{Work item}** — {status, **blocking** if it is}.

## {Next phase}

- {upcoming feature}.

## {Medium-term phase}

- {…}.
```

---

## 13. `strategy.md` (if the project carries business stakes)

**Business / go-to-market** work items, decoupled from product/technical. **Continuous or exploratory** nature: no "done" criterion, we re-read, we don't check off. Separate **actions** (known target) from **open questions** (discovery).

```markdown
# Strategy — {Project}

> **Business / go-to-market** work items, decoupled from product and technical (which live in [roadmap.md](roadmap.md)).
> Unlike the roadmap, these work items are **continuous** or **exploratory**: no "done" criterion. We re-read them regularly, we don't check them off.

## Acquisition (action in progress)

- **{Acquisition work item}** — {known target, context: where we stand today}.

## Open questions (discovery)

> To investigate, not to execute. Clarify the question before turning it into a product work item.

- **{Open question}?** {what we're looking for, a few leads to get started}.
```

Rule: what has a **clear target/action** goes under "Acquisition"; what is an **intent to investigate** (unidentified features, markets) is phrased as a **question**, not a task.

---

## 14. `_rules.md` (doc charter)

The **doc charter**: how this vault is organized and written, **instantiated for THIS project** (the `domain/` substructure actually kept, the presence or not of `shape/`, `strategy.md`…). Serves to understand and edit the doc **without re-running the skill**. The `CLAUDE.md` keeps only a pointer to it (one line). Produced at closing, after the last doc file.

```markdown
# Doc rules — {Project}

> How this doc (`docs/`) is organized and written. Read before creating or editing a doc file.

## Vault map

| Folder / file | Contains |
|---|---|
| `_index.md` | hub + project presentation |
| `use-cases/` | **built** journeys (truth of the code, present tense) |
| `shape/` | journeys **not yet built** (intent) — migrate to `use-cases/` on delivery |
| `domain/` | pure domain logic, zero code ({kept subfolders: entities/, …}) |
| `architecture.md` · `decision.md` · `prod.md` | the technical side |
| `roadmap.md` | product/technical horizon (work items that get checked off) |
| {`strategy.md` | business work items, if present} |
| `technical-debt.md` | known limitations |

## Writing rules

- **Dig, don't invent**: everything asserted is traceable in the code; otherwise `TODO: to confirm`.
- **`use-cases/` = the present**: `## In brief` describes what exists, never the future.
- **Not built → `shape/`**; **shipped → move the `shape/` file → `use-cases/`** (reflex: at the "Done" check in roadmap).
- **Evolving a built journey**: `## Planned evolution` section (one line + link), detail in `shape/`.
- **Each topic in its place, and we link**: debt (why/impact) ↔ roadmap (work item) ↔ decision (settled choice), without copy-paste.
- **Domain language** aligned with the code, capitalized; fields in `backticks`.
```

---

## Cross-cutting conventions

- **Entity capitalization** aligned with the code (`Enquete`, not `Enquête` nor `enquete`).
- **Roles** in `backticks` (`admin`, `psy`).
- **Fields/columns** in `snake_case` between backticks (`content_raw`).
- **Em dash `—`** for asides, not parentheses.
- **Bullets = fragments** with no trailing period; full sentences end with a period.
- **Code blocks always typed**: ` ```mermaid `, ` ```bash `, ` ```markdown `.
- **`## See also`** (or `## Going further` for use cases) at the end of each file, relative and bidirectional links.
