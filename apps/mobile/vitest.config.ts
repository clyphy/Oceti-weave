import { defineConfig } from "vitest/config";

// Mobile tests are self-contained; do not inherit the web door's vite.config.ts at repo root.
export default defineConfig({
  test: {
    include: ["app/__tests__/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
  },
});
