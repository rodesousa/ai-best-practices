---
name: decision-log
description: Record and maintain architecture/design decisions made in a session (ADR pattern). Works anywhere — brain, projects, any context. When a durable decision is settled, write it to decisions.md instead of leaving it in session memory; when the topic resurfaces, re-read the decision instead of re-explaining it.
version: 1.0.0
metadata:
  hermes:
    tags: [decision, adr, architecture, memory]
---

# decision-log

## When to use
- The user says **"record this decision"** — or an architecture/design decision is settled in
  conversation (in a brain, a project, a prototype — whatever the context).
- A topic resurfaces in a session and touches a past decision → re-read the decision, don't
  re-explain it or re-decide it.
- Discussion of the ADR pattern / "decisions as a skill" / the geoff (@GeoffreyHuntley) thread.

## Principle (the geoff pattern)
Document decisions as soon as they are made (day 0), then **consult and maintain** those decisions
at every following session — instead of re-prompting / re-explaining everything. It's hands-off:
it works even across unrelated sessions and context windows. A decision not written down is a
decision that will be re-discussed.

## The file: decisions.md
A single append-only file. Default location: `~/git/brain/decisions.md` (the user's brain). But the
skill is **independent of the brain**: if the session works on a specific project or context, the
decision goes in THAT context's `decisions.md` (project root), or wherever the user asks. Reflex:
"where does this work live? there lives its decision."

Entry format (one per durable decision):
```
## YYYY-MM-DD — <short title>

**Context** — why we had to decide.

**Decision** — what we chose, unambiguously.

**Why · alternatives** — the reasoning and what was ruled out (and why).

**Consequences** — what it means for the future.
```

- Append-only: we add, we never rewrite history.
- A stale decision is marked `superseded` (at the top of its entry), never deleted.
- If a decision changes, add a dated entry that replaces it (or mark the old one superseded + new
  entry) — that's the recursive maintenance.

## Loop
1. **Capture** — decision settled → append an entry to the decisions.md of the current context.
2. **Consult** — when the topic resurfaces, re-read the relevant entries (lazy, on demand, like a
   lookup table: only load what's relevant).
3. **Maintain** — if the decision changed, update it at the moment of change.

## Pitfalls
- Leaving a settled decision to live only in session memory — it will get re-decided.
- Re-explaining the "why" in chat when it's in decisions.md — re-read it.
- Creating a `decisions/ADR-0xx/` folder — the user prefers ONE append-only file.
- Confusing it with an operations journal — decisions.md holds the durable "why" (what was
  DECIDED), not the list of actions taken.
- Writing to the brain's decisions.md when the work is elsewhere — the decision follows the
  work context.
