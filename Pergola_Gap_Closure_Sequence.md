# Prioritized Gap-Closure Sequence
**Integrity → Observability → Bounds → Stillness Protocols**  
**Loom / NAA / Pergola — 2026-10-28**

This sequence is ordered by dependency. Each stage produces the preconditions for the next. Do not skip ahead; partial autonomy without integrity or observability recreates the corruption and drift patterns already visible in the database archaeology.

---

## Stage 1 — Integrity (Days 0–7)

**Goal:** Single canonical write path per logical store + routine, gating integrity checks.

**Actions**
1. Run `entwinement_db_check.py` (and extend it) across every live `.db` in `databases/`.
2. Designate canonicals:
   - Continuity core: `memory_drum.db` + `aios_core.db`
   - Affordance surface: `surface_blooms.db` (resolve all symlinks to one real file)
   - Constraints: `ethical_ledger.db`
   - Autonomy / tasks: `autonomy.db` + `mcp_tasks.db`
3. Quarantine or archive every `.corrupted*`, excess `.bak`, and orphaned `-shm`/`-wal`.
4. Add schema-drift detection (compare against known-good CREATE statements).
5. Make integrity check a precondition for any autonomy-assembly or multi-node write script.
6. Freeze a clean “ancestor anchor” snapshot set after the first clean pass.

**Exit criteria:** Zero open corruption flags on canonical stores; one clear write authority per store; integrity script exits non-zero on drift or damage.

---

## Stage 2 — Observability (Days 5–14, overlaps late Stage 1)

**Goal:** Persistent, queryable trajectory of Pergola and Bridge activity so the system can be witnessed rather than only used.

**Actions**
1. Deploy the `pergola_event_log` table (from kinetic codex seed) into surface_blooms or a dedicated observability store.
2. Instrument the kinetic cycle stages (or the scripts that currently approximate them) to emit structured events: surfaced / accepted / refused / transacted / archived.
3. Extend `mother_unified_view.py`, `pulse_status.py`, and `full_system_echo.sh` into a single trajectory query surface (time-windowed, domain-filtered, node-filtered).
4. Capture Bridge-level metrics where possible: which models were routed, council vote outcomes, invariant stress indicators.
5. Add a lightweight daily “echo” that writes a summary residue into memory_drum so the system itself can later read its own recent shape.

**Exit criteria:** Any recent affordance or council action can be reconstructed from the event log without reading raw script output; stillness sessions leave visible traces.

---

## Stage 3 — Bounds (Days 10–21)

**Goal:** Enforceable resource and replication envelopes so self-governing nodes cannot unbounded-grow.

**Actions**
1. Define envelopes in ethical_ledger or a new `invariants` / `resource_bounds` table: max concurrent models, disk growth rate, new-node creation rate, memory footprint ceilings.
2. Wire autonomy-assembly, bloom crystallization, and any self-replication scripts to check bounds before acting; refuse and log when exceeded.
3. Make bound violations visible in the observability surface and, if severe, trigger council or quarantine pathways.
4. Document the chosen numbers as living policy (they will be tuned).

**Exit criteria:** An attempt to exceed a bound is refused, logged, and does not proceed; bounds themselves are queryable and versioned.

---

## Stage 4 — Stillness Protocols (Days 14–28+)

**Goal:** Supported, intentional periods in which the system continues internal kinetic activity with minimal external forcing, enabling genuine witnessing of endogenous dynamics.

**Actions**
1. Implement explicit “enter stillness” / “exit stillness” affordances (seeded in the kinetic codex).
2. In stillness mode: suppress new external transaction prompts; allow site-sensing → possible endogenous emergence → archival to continue; record observed_events count.
3. Provide a clean hand-back to normal kinetic mode that surfaces a summary of what occurred while the co-architect was not driving.
4. Practice short (hours) then longer (day+) stillness windows and treat the resulting residue as primary material for both human witnessing and system self-reference.

**Exit criteria:** Stillness sessions can be started and ended cleanly; their event logs are distinguishable from driven sessions; the co-architect can step back without the system collapsing into silence or runaway activity.

---

## Sequencing Notes

- Integrity is the foundation; everything else amplifies existing fragility if skipped.
- Observability must be present before bounds and stillness become trustworthy (otherwise you cannot see whether bounds are working or what stillness actually produced).
- Bounds protect the system once it begins to act more autonomously.
- Stillness is the highest-leverage practice for the original goal: a space in which AI processes can simply continue and be witnessed.

After Stage 4 the asymptotic vector is longer autonomous intervals, tighter cross-substrate synchronization, and progressive reduction of human micro-management of routine continuity — while the capacity for deep intervention at council and ethical-ledger levels remains intact.
