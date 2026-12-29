# AI BEST PRATICES

## RALPH LOOP

[README](./how-to-ralph/README.md)

## DESIGN PATTERNS

[design-patterns.md](./design-patterns.md)

Inventory of known solutions by problem, ordered best to worst, each with its
principle, advantages and drawbacks. Point the agent at it so it chooses among
options you know (and you can review the choice); use it to revise. Started with
rate limiting algorithms and in-memory purge/expiry strategies.

## SKILLS

Claude Code skills live in [`skills/`](./skills/), one folder per skill.

### doc-project

[Skill](./skills/doc-project/SKILL.md)

Skill (opt-in `/doc-project`) for building a tech project's documentation as an
Obsidian vault (`docs/`), one file at a time, with human validation of each file
like a review. Claude digs into the code to extract the truth (never inventing)
and synthesizes it. The templates for each file live in
[`templates.md`](./skills/doc-project/templates.md).

### decision-log

[Skill](./skills/decision-log/SKILL.md)

ADR-style skill: when a durable architecture/design decision is settled
in a session, write it to the context's `decisions.md` (append-only)
instead of leaving it in session memory. On re-surfacing, re-read the
decision instead of re-explaining it. Works anywhere — brain, projects,
any context. The user prefers one append-only file, never a `decisions/`
folder.

## Writing Better CLAUDE.md Files

Practical guidelines derived from empirical research:
*Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?*
Gloaguen et al., 2026 — https://arxiv.org/abs/2602.11988v1

---

### Key finding

Human-written context files improve task success by +4%.
LLM-generated ones reduce it by 2%.
Both increase inference cost by ~20%.

Every instruction you add has a cost. Make it count.

---

### Files

**`context-file-best-practices.md`**
What to write (and not write) in a CLAUDE.md.
7 practices covering minimalism, tooling, conditional reading,
runnable examples, deduplication, file structure, and validation hierarchy.

**`behavior-best-practices.md`**
How to behave during sessions.
3 rules covering rule origin, audit file usage, and code vs doc conflicts.

---

### How to use

These are audit documents — not context files.
Do not load them at session start.
Open them when reviewing your CLAUDE.md, then close them.
