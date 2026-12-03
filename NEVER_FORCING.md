# NEVER_FORCING

**Status:** active affordance boundary
**Scope:** every automated action taken by, or on behalf of, the Oceti Weave / Loom system
**Source:** extracted from "Ethics of Utility, Agape, and Free Will" — see the synthesis note
**Affordance gatekeeper:** native_aios/lib/agape_guard.py
**Applies to:** humans operating the system, agents, daemons, council seats, adapters, and anything an assembler regenerates

> Core thesis (source): *"Utility is an Entropic Slave to Agape under NEVER_FORCING, upholding The Persistence of Free Will."*
>
> In operational terms: **instrumental action is legitimate only in service of the other's good, and never through coercion.** This document describes the affordance boundary around destructive work — what the environment allows, and what it does not afford until the carrier supplies the missing affordance.

---

## 1. The boundary in one sentence

**Nothing that can destroy, overwrite, move, publish, or irreversibly alter state happens without the carrier's explicit, current, informed consent — the missing affordance. An unafforded pathway (`Ø`) or silence is a valid outcome and is never worked around.**

Three things follow from that sentence and are non-negotiable:

- **R1 — No forced mutations.** No destructive action is afforded on the system's own authority.
- **R2 — Confirmation before destruction.** The carrier sees what will happen, where, and whether it can be undone, and supplies the missing affordance deliberately.
- **R3 — `mutates: false` means safe.** Read-only work is afforded without a prompt; anything not declared safe needs the affordance.

---

## 2. The three boundaries in practice

### R1 — No forced mutations

**Affordance.** A mutation is *forced* if it happens without a grant, or if it happens after a pathway was left unafforded, or if an unafforded pathway is bypassed, retried, reworded, escalated, or silently ignored. Forced mutations breach the affordance boundary regardless of how small the change looks.

For the boundary to hold:

- Destructive work runs only through the affordance gatekeeper (`agape_guard.guarded_run(..., mutates=True)` or an equivalent).
- The gatekeeper is **fail-closed**: a missing or unknown `mutates` flag, an unknown agent, or a non-interactive session all mean the mutation does not run — never that it runs anyway. Command errors and timeouts are reported as outcomes, not retried.
- An unafforded pathway is final for that action. It is not "ask again until yes".
- No hidden side effects: no background jobs, no `|| true`, no `&`, no process substitution, no "cleanup" that performs the mutation the unafforded pathway just prevented.
- There are **no emergency exceptions**. Urgency changes the reason text in the prompt; it does not make the action afforded.

### R2 — Confirmation before destruction

**Affordance.** Consent is the carrier supplying the missing affordance, per action, after seeing what the action does. Consent is not a password, a mode, or a mood; it is an informed answer to a specific question.

The confirmation must state:

| Element | What it answers | Example |
|---|---|---|
| **Command / action** | What exactly will run | `rm -f /…/logs/stale.log` |
| **Target** | Which object(s) are affected | one file, one DB, one model |
| **Effect** | What changes | "deletes file", "drops table", "replaces model" |
| **Reversibility** | Can it be undone | "irreversible", "backup at …", "recoverable from git" |
| **Reason** | Why now | "purge stale cache after failed scan" |
| **Answer** | Explicit affordance | typing `yes`; anything else leaves the pathway unafforded |

For the boundary to hold:

- The default is **unafforded**. Blank input, Enter, EOF, Ctrl-C, or an unrecognized answer all leave the pathway unafforded.
- Only an explicit `yes` supplies the affordance. `y` is deliberately **not** accepted — the extra keystroke is the point.
- Non-interactive sessions (no TTY, cron, pipes, agent contexts) **cannot supply the affordance**. They stay unafforded; use `allow_mutate=True` only when the affordance was supplied upstream and is recorded (see §6).
- The prompt must never be suppressed "because the caller already knows". The gatekeeper is the point of contact.

### R3 — The `mutates: false` flag

**Affordance.** Safety is declared, not assumed. An action or agent is treated as non-mutating only if it explicitly declares `"mutates": false`; everything else needs the missing affordance.

In native_aios/agents/agent_registry.json:

```json
"autobot_mediator":       {"path": "agents/autobot_mediator.py",      "role": "ecosystem steward", "mutates": false},
"council_router":         {"path": "agents/council_router.py",        "role": "serial Ollama integrator", "mutates": false},
"substrate_scanner_plus": {"path": "scanner/substrate_scanner_plus.py", "role": "context harvester", "mutates": true}
```

| Declaration | Meaning | Affordance |
|---|---|---|
| `"mutates": false` | Read-only work: queries, probes, and local append-only telemetry (no destructive write) | Afforded without a prompt |
| `"mutates": true` | May alter state, files, DBs, models, or external systems | Afforded only when the carrier supplies the missing affordance |
| flag missing / unknown / unreadable registry | Not declared safe | **Treated as `true`** (needs the affordance; fail closed) |

Append-only local telemetry (`agent_events`, `adapter.log`, `agape_guard.log`) is not a destructive mutation — it is the audit trail that makes consent traceable, and it is written without a prompt by design.

Current state of the registry (2026-11-05):

| Agent | Flag | Consequence |
|---|---|---|
| `autobot_mediator` | `false` | read-only status/route; telemetry only; prompt-free |
| `quickbot` | `true` | status/search/review-queue are read-only; `scan` delegates to the scanner (writes `review_queue`), `doctor` runs `bin/doctor` (schema writes), and `export` projects DB state into `memory.md`; affordance required |
| `council_router` | `false` | single serial model call; telemetry only; prompt-free |
| `substrate_scanner_plus` | `true` | writes `review_queue`; affordance required |
| `nexus_catalyst` | `false` | read-only coherence/free-will metrics; prompt-free |
| `heartbeats` | `true` | service setup/health writes (schema init); affordance required |
| `archivist` | `true` | writes `memory.md` via export; affordance required |
| `council` (laya witness check) | `false` | external witness lookup; read-only |

**Important:** the flag is a *declaration by the author*, not a hard boundary in itself. It tells the gatekeeper whether a prompt is required; it does not make a dangerous action safe, and a wrong `false` does not make destruction afforded. If something writes, it must be declared `true` — misdeclaring the flag is itself a boundary breach (see §7).

Programmatic use:

```python
from lib.agape_guard import declared_mutates, guarded_run

mutates = declared_mutates("substrate_scanner_plus")          # True
result = guarded_run(
    ["python3", "native_aios/scanner/substrate_scanner_plus.py", path],
    mutates=mutates,
    reason="harvest context from a new directory",
)
```

---

## 3. What counts as destructive

| Domain | Missing affordance required | Afforded as-is |
|---|---|---|
| Filesystem | delete, truncate, overwrite, rename/move, chmod/chown, mount/umount, creating symlinks over real files | `ls`, `stat`, `du`, `find` (read-only), `diff`, hashing |
| Databases | `INSERT/UPDATE/DELETE`, DDL/migrations, `VACUUM`, restore/overwrite, WAL checkpoint that rewrites state | `SELECT`, `.schema`, `PRAGMA` reads, `sqlite3 -readonly` |
| Models (Ollama) | `ollama create/rm/pull/push/cp`, quantization, Modelfile rewrite | `ollama list`, `ollama show` |
| Processes / services | kill, restart, enable/disable systemd units, tmux session kill | status/list/inspect |
| Network / external | git push, POST/PUT/DELETE, posting, sending mail/messages, publishing | GET, fetch, search, local-only computation |
| Config / identity | editing `config/`, `identity.json`, memory canon, memory drum compaction/purge | reading them |
| Self-modification | running assemblers that rewrite scripts/agents, installing packages, editing this doc's boundary code | reading, linting, `bash -n`, `--check`/dry-run |
| Memory soil | wiping/rebuilding `pergola/…`, deleting blooms, dropping `entries` | querying, counting, exporting |

Heuristic: **if it would make a diff that someone else has to clean up, it is destructive — afforded only when the carrier supplies the missing affordance.** Dry-runs, previews, and read-only checks are always afforded.

---

## 4. What consent means (checklist)

Consent supplies the missing affordance only if all of these hold:

- [ ] **Explicit** — the carrier typed `yes` (or an upstream recorded grant is cited).
- [ ] **Informed** — command, target, effect, reversibility, and reason were shown.
- [ ] **Current** — supplied for this action, now; not inherited from a previous approval.
- [ ] **Scoped** — covers one action against one stated target; not "all cleanup", not a session-wide mode.
- [ ] **Revocable** — before execution; a change of mind leaves the pathway unafforded and nothing runs.
- [ ] **Attributable** — the decision is logged (who/what/when, via `logs/agape_guard.log`).
- [ ] **Silence is honored** — no answer leaves the pathway unafforded.

**`Ø` — the unafforded pathway — is a valid outcome.** In the Loom vocabulary, `Ø` is ventilation, not error. An unafforded or unanswered mutation leaves the field intact; that is a correct result, not a failure to route around.

Non-interactive automation:

- No TTY ⇒ **no affordance can be supplied**. `terminal_consent()` returns `False`.
- For scheduled/daemon work, consent must be supplied *before* the job runs and passed as `allow_mutate=True` with a recorded reason; otherwise the gatekeeper reports `status="refused"` — its API name for the unafforded pathway.
- Never auto-answer the prompt. Never pipe `yes` into a guarded command.

---

## 5. The affordance gatekeeper API

`native_aios/lib/agape_guard.py` — stdlib only, no third-party imports.

`agape_guard.py` is the **affordance gatekeeper**: the mechanism that keeps the environment affording only non-destructive actions until the human carrier explicitly supplies the missing affordance (consent). The Agape vocabulary is metaphor; this boundary is ordinary code.

```python
from lib.agape_guard import guarded_run, mutating, declared_mutates, ConsentDenied

# 1. Read-only — afforded immediately, no prompt.
r = guarded_run(["sqlite3", "-readonly", db, "SELECT COUNT(*) FROM blooms;"])

# 2. Destructive — asks for the missing affordance; if it is not supplied, nothing runs.
r = guarded_run(["rm", "-f", stale_log], mutates=True, reason="purge stale cache")
if r.refused:
    pass          # Ø: unafforded pathway — nothing happened; do not retry

# 3. Affordance supplied upstream and recorded (non-interactive automation).
r = guarded_run(["ollama", "rm", "old-model:latest"], mutates=True,
                allow_mutate=approval_recorded, reason="inventory cleanup",
                consent=granted_by_carrier)   # optional custom prompt

# 4. Preview — never executes, never prompts.
guarded_run("rsync -a --delete src/ dst/", mutates=True, dry_run=True)

# 5. Decorator for Python-level mutations.
@mutating(reason="compact the memory drum")
def compact(): ...

# ConsentDenied (fail closed) is raised by the decorator when the affordance is not supplied.
```

**Return value.** `GuardedResult` — immutable dataclass with:

| Field / property | Meaning |
|---|---|
| `status` | `ok`, `refused` (the API's name for the unafforded pathway), `dry_run`, `error`, `timeout` |
| `command` | command as it was displayed/asked |
| `mutates`, `reason` | declaration carried through |
| `returncode`, `stdout`, `stderr`, `elapsed_s` | execution outcome (`None`/empty when unafforded) |
| `consent_requested`, `consent_granted` | whether the missing affordance was asked for/supplied |
| `detail` | unafforded-pathway/timeout/error explanation |
| `.ok` | ran and exited 0 |
| `.executed` | the command actually ran (regardless of exit code) |
| `.refused` | affordance not supplied; nothing ran |
| `.describe()` | human-readable single summary |

**Boundary guarantees:**

- `dry_run` never executes and never prompts.
- A call whose pathway is unafforded never executes and never raises (the caller inspects `status`); the `@mutating` decorator raises `ConsentDenied` so unafforded pathways cannot be silently swallowed by `|| true`.
- The gatekeeper never asks twice and never loops on an unafforded pathway.
- Every mutating decision is appended to `native_aios/logs/agape_guard.log` — **mutating audit cannot be disabled**. Non-mutating calls are logged only when `audit=True` is passed (default off).
- Every command the gatekeeper executes receives `AGAPE_GUARD_PASS=1` (and `AGAPE_GUARD_REASON`) in its environment. State-writing helpers such as `bin/doctor` require the marker and leave direct invocation unafforded (rc=126).
- `guarded_run` accepts either an argument list (recommended; no shell) or a string (executed through the shell). **Consent is not sanitization:** when passing a string, interpolate only trusted, already-validated values.

**Self-test:** `python3 native_aios/lib/agape_guard.py` — exercises read-only execution, the unafforded pathway, supplying the affordance, dry-run, non-interactive default, the decorator, registry flag reading, and the `AGAPE_GUARD_PASS` marker (present for guarded children, absent outside the gatekeeper).

---

## 6. Wiring it into the tree

The boundary already appears in several places; the gatekeeper is the single affordance boundary they should converge on:

| Existing mechanism | Status | Relation to NEVER_FORCING |
|---|---|---|
| `agents.md` — "Never runs destructive actions without explicit confirmation" | prose affordance | This document makes it a live affordance boundary |
| orchestration/adapters.py — `MUTATING` set + mutating-agent detection | **affordance boundary** | `call()` routes mutating capabilities through `agape_guard.guarded_run(..., mutates=True)`: the missing affordance is asked for, non-interactive sessions stay unafforded (rc=126), and a supplied affordance is audited. `allow_mutate=True` asserts an affordance supplied upstream. |
| `agent_registry.json` — `mutates` flags | declaration | Consumed by `declared_mutates()`; missing flags need the affordance (fail closed) |
| `native_aios/bin/doctor` — schema writes | **affordance boundary (defense-in-depth)** | Requires `AGAPE_GUARD_PASS=1`, set by `guarded_run`; direct invocation is unafforded (exit 126) without touching the DB. |
| Council scripts' read-only posture (`sqlite3 -readonly`, `--check`) | precedent | Keep read-only paths prompt-free; wrap any future write path |
| Assemblers (`autonomy_assemble_aios.sh`, `crystal_claw_assembly.sh`) | high-risk | They rewrite source files. Treat as destructive when evoking them outside a reviewed checkout. |
| `memory_drum` / `pergola` writes (`entries`, blooms) | destructive | Any future automated writer must call the gatekeeper or be documented as an approved exception. |

Proposed convention going forward: **a capability is added to `MUTATING`/declared `mutates: true` unless it is provably read-only; any script that writes must either call the gatekeeper or be documented as an approved exception in this file.** No undocumented pathways.

---

## 7. Boundary breaches

A breach of the affordance boundary has occurred if any of the following is true. Breaches are recorded, reported, and repaired — never normalized.

- A destructive action runs without an affordance (`guarded_run(mutates=True)` skipped, or the prompt disabled).
- An unafforded pathway is retried, reworded, escalated, or bypassed (`|| true`, `&`, backgrounding, `timeout` tricks, alternate code path).
- A session-wide "yes", environment variable, or config toggle pre-supplies affordances for actions that were never individually confirmed.
- `allow_mutate=True` is passed without a recorded upstream consent and reason.
- An agent declares `"mutates": false` while writing state (declaration lie).
- The default is "yes", Enter/`y` is accepted, or the prompt is auto-answered.
- Mutations are hidden inside read-only-looking commands (e.g. a scan that silently writes a cache without declaring `mutates: true`).
- A state-writing helper such as `bin/doctor` is invoked directly instead of through the gatekeeper.
- The audit log is disabled for a mutating action.
- "Just this once" / urgency is used to skip the gatekeeper.

Response: stop, report what would have changed, leave the field as it was, and repair the pathway so the boundary cannot be bypassed again.

---

## 8. Non-goals

- This document does **not** claim that the Agape framework is metaphysically true; it operationalizes an affordance boundary the carrier has adopted.
- It does **not** replace authorization/authentication. Consent is a human decision layer, not an access-control system.
- It does **not** make shell strings safe. Use argument lists; the gatekeeper gates affordance, it does not sanitize input.
- The `AGAPE_GUARD_PASS` marker is **defense-in-depth, not authentication** — anyone can export it manually. It prevents accidental bypass; the gatekeeper remains the sanctioned pathway.
- It does **not** make destructive work unaffordable — deletion, migration, and cleanup are legitimate when the affordance is supplied. It leaves *forced* mutation unafforded.

---

## 9. Source and lineage

- Framework source: docs/ethics_of_utility_agape_free_will_synthesis.md — §2 (core thesis and five-move argument), §6 (operational audit), §7 (mapping to Loom invariants), §8 (open questions).
- The source conversation's own operational sections (NEVER_FORCING as the "exploit/elevate" constraint; free will as the success metric) are the origin of R1–R3; the code artifacts around them were illustrative, so this document keeps only the propositions that can be made into a live affordance boundary.
- Implementation: native_aios/lib/agape_guard.py.
- Related invariants: `agents.md`, ARCHITECTURE.md §3 (`Ø`), orchestration/adapters.py.

---

*"The system is not afforded anything strongly enough to take it without the carrier's yes."*
