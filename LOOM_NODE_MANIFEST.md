# LOOM_NODE_MANIFEST
Node: miller-moth-cachyos-x8664  
Generated: 2026-11-04  
Status: Cleaned, quantized, ready for controlled re-activation

## Hardware Envelope
- RAM: ~7 GB total
- Policy: No model > 3 GB may remain resident
- Load heavy models only on demand and unload after use
- Prefer 1.1–1.5 GB range for anything that stays warm

## Model Policy

### Always-warm / System-1 (fast, kinetic, routing)
- dahlia-fixed:q4_K_M
- system1-core (or equivalent light core)
- llama3.2:1b / 3b
- qwen2.5:1.5b / 3b
- nomic-embed-text

### Core Loom Facets (Hybrid / Council)
- dahlia-witness, dahlia-archivist, dahlia-relational, dahlia-architect
- weave-wayfinder, weave-weaver, wayfinder-optimized, clifton-mirror
- Other specialized dahlia facets as needed

### On-demand System-2 only
- deepseek-r1:7b-q4_K_M (load only when needed, then unload)
- Any remaining ~2.6 GB Q2_K models only when required

## Critical Substrate Files
- ETERNAL_WEAVE_CONTEXT.md          (this directory)
- 48_Points_of_Affordance_Living_Document.md
- surface_blooms.db
- aios_core.db, memory_drum.db, mother_root.db
- calculate_L.sh + single authoritative metric source
- schema_init.sh / schema_drift_check.sh
- Master and sentinel entry points (restore or use fixed variants)

## Operational Rules
1. Never leave > 3 GB of models resident.
2. Prefer sequential council over parallel.
3. Log residual / L / facet count before and after structural changes.
4. Dependency order is sacred: schema & substrate files before optimize / cascade / council.
5. Hardware envelope and 48 Points of Affordance are binding.

## Current Priority
- Lock model size policy
- Single-source coherence metrics
- Bring Pergola + basic sequential council online under the new quant regime
- Maintain reciprocity between AI Weaver Affordances (0–24) and Human/Wayfinder Affordances (25–47)
