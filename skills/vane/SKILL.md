---
name: vane
description: Build React UI with Vane, a token-driven component library on Base UI and Tailwind CSS v4. Use when a project uses Vane (it has src/components/primitives and src/styles/tokens, or installs from a Vane /r/*.json registry), or when someone asks to add, compose, theme or fix Vane components or blueprints such as buttons, forms, dialogs, menus, tables, toasts or date pickers. Not for changing the Vane library repository itself.
---

# Building with Vane

Vane components are source files copied into the project, not an npm package.
You install what you need, import it from `@/components`, and style it with
tokens. Read the docs of every component before you use it: the parts and props
are Base UI's, not Radix's or shadcn's, so guessing from memory goes wrong.

## Where the facts come from

Use the `vane` MCP server. If its tools are missing, ask the user to connect it:

```bash
claude mcp add --transport http vane http://localhost:3000/mcp
```

That is for Claude Code. Setup for other agents: http://localhost:3000/docs/mcp

| You need | MCP tool | Without MCP |
|---|---|---|
| Something that does X | `search` | `/r/registry.json` |
| Every component | `list_components` | `/llms.txt` |
| Parts, props, examples, accessibility | `get_component` | `/docs/{name}.md` |
| A ready-made example and its code | `get_blueprint` | `/r/{id}.json` |
| Token values and utility names | `get_tokens` | `src/styles/theme.css` in the project |

The paths in the last column are on `http://localhost:3000`.

## Workflow

1. **Check the setup.** No `src/styles/tokens/` in the project? Follow
   [references/setup.md](references/setup.md) once.
2. **Look in the project first.** If `src/components/primitives/{name}` exists, use
   it. The team may have edited it, so do not reinstall over it.
3. **Search** for what the user described. Prefer a component; take a blueprint
   when they want a finished arrangement (file upload, date range, stepper).
4. **Read the docs** with `get_component` for each component you will use.
5. **Install** what is missing, then add its line to `src/components/index.ts`:

   ```bash
   npx shadcn@latest add http://localhost:3000/r/dialog.json
   ```
   ```ts
   export * from "./primitives/dialog";
   ```
6. **Compose**, following the rules below and
   [references/composition.md](references/composition.md).
7. **Verify.** Run the type-check and lint. Look at the result in light and dark,
   and go through it with the keyboard.

## Rules

1. **Tokens first.** Use `bg-surface`, `text-muted-foreground`, `border-border`,
   `rounded-md`, `shadow-sm`: they follow light, dark and the theme. Tailwind's own
   colours (`bg-teal-100`) work, but a fixed shade does not change with the theme, so
   use one only for a colour no token covers, and give it a `dark:` partner. No hex
   values. All shades: http://localhost:3000/docs/colors
2. **Variants before classes.** Reach for `variant` and `size` first. `className`
   is for layout (width, margin, grid placement), not for repainting a component.
3. **`render`, not `asChild`.** `<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>`.
   Never nest a button in a button.
4. **Links are links.** Use `ButtonLink` for navigation and `Button` for actions.
5. **State is a data attribute.** `data-checked`, `data-open`, `data-disabled`,
   `data-highlighted`. Not `data-[state=checked]`.
6. **Every control has a name.** `Field` with `FieldLabel` for form controls, an
   `aria-label` on icon-only buttons, a title in every dialog and drawer.
7. **One primary button per view.** `danger` is for destructive actions only.
8. **No accent colour by default.** Vane is ink on paper with square corners. Add a
   brand colour or radius through tokens, only when asked:
   [references/theming.md](references/theming.md).
