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
    // Library components follow the theme, so they only use colour roles. Tailwind's
    // palette is for apps and for the ported blueprints.
    files: ["src/components/**/*.{ts,tsx}", "src/lib/recipes/**/*.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...["Literal[value", "TemplateElement[value.raw"].map((node) => ({
          selector: `${node}=/(^|[\\s:])(bg|text|border|ring|fill|stroke|from|via|to|outline|divide|shadow|decoration|caret)-[a-z]+-(50|[1-9]00|950)(?![\\w-])/]`,
          message: "Use a colour role (bg-primary, text-muted-foreground), not a Tailwind shade.",
        })),
      ],
    },
  },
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
