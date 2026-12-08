import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Third-party Origin code kept as published (MIT, see src/blueprints/LICENSE.md).
    // Only the shims in src/blueprints/ui and src/blueprints/lib are ours and linted.
    "src/blueprints/demos/**",
    "src/blueprints/hooks/**",
    "src/blueprints/ui/{badge,calendar,calendar-rac,checkbox-tree,command,cropper,datefield-rac,multiselect,resizable,select-native,stepper,timeline,tree,sonner,toast,toaster,progress}.tsx",
  ]),
  {
    rules: {
      // `_name` marks a prop that is accepted but deliberately not used.
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", ignoreRestSiblings: true },
      ],
    },
  },
]);

export default eslintConfig;
