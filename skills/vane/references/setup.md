# Setting up Vane in a project

Do this once per project. It needs React 19, Tailwind CSS v4, TypeScript, and the
`@/*` alias mapped to `./src/*` in `tsconfig.json`. The steps show Next.js (App
Router); in another framework, do the same in its root HTML and entry file.

## 1. Install a first component

```bash
npx shadcn@latest add http://localhost:3000/r/button.json
```

This also installs `foundation`: tokens and theme in `src/styles`, helpers in
`src/lib`, icons in `src/icons` and the theme hook in `src/hooks`. If the project
already has files at those paths, commit first and review the diff.

## 2. Create the barrel

The registry installs components but not an index. Docs and blueprints import from
`@/components`, so create `src/components/index.ts` and add one line per component:

```ts
export * from "./primitives/button";
```

Add a line after every install. An install can bring other components with it, so
check `src/components/primitives` for new folders.

## 3. Wire the root layout

Import Vane's stylesheet and remove the starter one (`app/globals.css`): Vane's
already imports Tailwind, and two copies conflict.

```tsx
import { Geist, Geist_Mono } from "next/font/google";

import { DEFAULT_THEME, THEME_SCRIPT } from "@/lib/theme";

import "@/styles/globals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <div className="isolate min-h-dvh">{children}</div>
      </body>
    </html>
  );
}
```

- `THEME_SCRIPT` sets `data-theme` before the first paint, so there is no flash.
  It changes `<html>` before React loads, hence `suppressHydrationWarning`.
- `isolate` keeps popups, which render at the end of `body`, above the page.
- To use another font, keep the variable names, or change `--ds-font-sans` and
  `--ds-font-mono` in `src/styles/tokens/typography.css`.

## 4. Check it

Render `<Button>Save</Button>`. It should be a black button with a soft light at the
top. If it looks like plain text, the stylesheet import is missing.

## When something is off

| Symptom | Cause |
|---|---|
| `Cannot find module '@/components'` | The barrel is missing, or lacks that component's line |
| A colour class does nothing | The name is neither a token nor a Tailwind colour, often a shadcn name such as `bg-accent` |
| Dark mode never applies | `data-theme` or `THEME_SCRIPT` is missing on the root layout |
| Popups appear behind content | The `isolate` wrapper is missing |
