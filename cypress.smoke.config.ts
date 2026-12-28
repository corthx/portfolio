// Type-only import: CI runs this without node_modules.
import type { defineConfig } from "cypress";

export default {
  defaultBrowser: "chrome",
  e2e: {
    specPattern: "cypress/smoke/**/*.cy.ts",
    // Not support/e2e.ts, which fakes the feature flags.
    supportFile: "cypress/support/commands.ts",
    baseUrl: "https://hervaud.fr",
    blockHosts: ["*.googletagmanager.com", "*.google-analytics.com", "*.sentry.io"],
    retries: 2,
  },
} satisfies Parameters<typeof defineConfig>[0];
