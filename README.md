# Oceti-weave

Relational dashboard. Vite plus React plus TypeScript.

## What is here

- `App.tsx`, `index.tsx`, `index.html` - app entry
- `components/` - `Terminal.tsx`, `Sidebar.tsx`, `QuantumVisuals.tsx`
- `services/geminiService.ts` - GenAI client, key from env only
- `constants.ts`, `types.ts` - shared types and constants
- `gemma4good-submission/` - submission manifesto
- `package.json`, `tsconfig.json`, `vite.config.ts` - build config

## What is not here

No databases, no logs, no hardcoded keys, no personal data. The GenAI key is provided at build time via env, never committed.

## Use

npm install
npm run dev

For a build with AI features, set GEMINI_API_KEY in env before building. Without it, the app runs without the AI service.

npm run build

## Sister repo

NAA holds runnable autonomy and deployment patterns. Oceti-weave holds this dashboard and language docs.
