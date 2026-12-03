# Oceti-weave

Relational dashboard. Vite plus React plus TypeScript.

## What is here

- `App.tsx`, `index.tsx`, `index.html` - app entry
- `components/` - `Terminal.tsx`, `Sidebar.tsx`, `QuantumVisuals.tsx`
- `services/geminiService.ts` - GenAI client, key from env only
- `constants.ts`, `types.ts` - shared types and constants
- `gemma4good-submission/` - submission manifesto
- `package.json`, `tsconfig.json`, `vite.config.ts` - build config
- Language docs:
    - `48_Points_of_Affordance_Living_Document.md` - affordance list
    - `MANIFESTO.md` - manifesto
    - `ETERNAL_WEAVE_CONTEXT.md` - eternal weave context
    - `LOOM.md`, `LOOM_MANIFESTO.md`, `LOOM_NODE_MANIFEST.md` - Loom, kinetic engine
    - `Kinetic_Codex_Pergola.md`, `Pergola_Gap_Closure_Sequence.md` - Pergola, spatial arrangement
    - `Amber_State_and_Aeterna_Vox.md` - Amber State
    - `OCETI_PXN_ASDK_v1.md` - ASDK postulates
    - `NEVER_FORCING.md` - affordance boundary

## What is not here

No databases, no logs, no hardcoded keys, no personal data. The GenAI key is provided at build time via env, never committed.

## Use

npm install
npm run dev

For a build with AI features, set GEMINI_API_KEY in env before building. Without it, the app runs without the AI service.

npm run build

## Sister repo

NAA holds runnable autonomy and deployment patterns. Oceti-weave holds this dashboard and language docs.
