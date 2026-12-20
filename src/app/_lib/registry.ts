import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { SITE_URL } from "../_config/site";

/**
 * A shadcn-compatible registry built from the source tree, so
 * `npx shadcn add {site}/r/button.json` copies the real files.
 *
 *  - `foundation` = tokens, theme CSS, `lib`, icons and the theme hook: what
 *    every component imports.
 *  - one item per folder in `components/primitives` and `components/composites`
 *    = that folder's files, plus a dependency on `foundation`.
 *
 * Files keep their `src/…` paths (`target` is set), so the `@/` imports inside
 * them resolve in a project that has the usual `@/* -> src/*` alias.
 */

// Read at build time only: every `/r/*.json` is prerendered, so nothing is read at runtime.
const ROOT = process.cwd();

/** Examples-only files that `foundation` leaves out. */
const EXCLUDED = new Set(["src/styles/blueprints.css", "src/styles/tokens/palette-blueprints.css"]);
const FOUNDATION_DIRS = ["src/lib", "src/icons", "src/styles"];
const FOUNDATION_FILES = ["src/hooks/index.ts", "src/hooks/use-theme.ts"];
const GROUPS = ["src/components/primitives", "src/components/composites"];

export interface RegistryFile {
  path: string;
  type: "registry:file";
  target: string;
  content: string;
}

export interface RegistryItem {
  $schema: string;
  name: string;
  type: "registry:file";
  title: string;
  description: string;
  dependencies: string[];
  devDependencies?: string[];
  registryDependencies: string[];
  files: RegistryFile[];
  docs?: string;
}

function walk(dir: string): string[] {
  return readdirSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, dir)).flatMap((name) => {
    const rel = `${dir}/${name}`;
    return statSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, rel)).isDirectory() ? walk(rel) : [rel];
  });
}

function toFile(rel: string): RegistryFile {
  let content = readFileSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, rel), "utf8");
  if (rel === "src/styles/globals.css") {
    // The sheet imports the Origin gallery's palette and bridge; consumers do not get those.
    content = content
      .split("\n")
      .filter((line) => !/palette-blueprints|blueprints\.css/.test(line))
      .join("\n");
  }
  return { path: rel, type: "registry:file", target: `~/${rel}`, content };
}

// Read lazily, not at module load: on a host without the source tree (Cloudflare
// Workers via OpenNext) importing this module must not throw.
let packageJson: { dependencies: Record<string, string> } | null = null;
const dependencies = () =>
  (packageJson ??= JSON.parse(readFileSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, "package.json"), "utf8"))).dependencies;
const IGNORED = new Set(["react", "react-dom", "next"]);

/** npm packages the given files import (with the version range from package.json). */
function packagesOf(files: RegistryFile[]): string[] {
  const found = new Set<string>();
  for (const file of files) {
    if (!/\.(ts|tsx)$/.test(file.path)) continue;
    for (const match of file.content.matchAll(/from\s+["']([^"'.][^"']*)["']/g)) {
      const spec = match[1];
      if (spec.startsWith("@/") || spec.startsWith("node:")) continue;
      const name = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
      const deps = dependencies();
      if (!IGNORED.has(name) && name in deps) found.add(`${name}@${deps[name]}`);
    }
  }
  return [...found].sort();
}

const SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";

function foundation(): RegistryItem {
  const files = [
    ...FOUNDATION_DIRS.flatMap(walk),
    ...FOUNDATION_FILES,
  ]
    .filter((rel) => !EXCLUDED.has(rel) && /\.(ts|tsx|css)$/.test(rel))
    .sort()
    .map(toFile);
  return {
    $schema: SCHEMA,
    name: "foundation",
    type: "registry:file",
    title: "Foundation",
    description: "Design tokens, the Tailwind theme, class utilities, recipes and icons that every component builds on.",
    dependencies: packagesOf(files),
    devDependencies: ["tailwindcss@^4"],
    registryDependencies: [],
    files,
    docs: 'Import "src/styles/globals.css" once in your root layout, and map the "@/*" path alias to "src/*" in tsconfig.json. Requires Tailwind CSS v4 and React 19.',
  };
}

/* ---------------------------------------------------------------- examples */

const DEMOS = "src/blueprints/demos";

/** Names of the example items (`accordion-01`, ...). */
function exampleNames(): string[] {
  return readdirSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, DEMOS))
    .filter((name) => /^[a-z]+-\d{2,}\.tsx$/.test(name))
    .map((name) => name.replace(/\.tsx$/, ""))
    .sort();
}

const exists = (rel: string) => {
  try {
    return statSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, rel)).isFile();
  } catch {
    return false;
  }
};

/** `@/x/y` or a relative specifier -> the source file it points at, if it is ours. */
function resolveImport(spec: string, from: string): string | null {
  const base = spec.startsWith("@/")
    ? `src/${spec.slice(2)}`
    : spec.startsWith(".")
      ? path.posix.normalize(path.posix.join(path.posix.dirname(from), spec))
      : null;
  if (!base) return null;
  return [`${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`].find(exists) ?? null;
}

let barrelOwners: Map<string, string> | null = null;
/** Which primitive or composite folder exports each name the `@/components` barrel re-exports. */
function barrelOwner(name: string): string | undefined {
  if (!barrelOwners) {
    barrelOwners = new Map();
    for (const group of GROUPS) {
      for (const folder of readdirSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, group))) {
        const index = `${group}/${folder}/index.ts`;
        if (!exists(index)) continue;
        const text = readFileSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, index), "utf8");
        for (const match of text.matchAll(/export\s+(?:type\s+)?\{([^}]*)\}/g)) {
          for (const part of match[1].split(",")) {
            const exported = part.trim().split(/\s+as\s+/).pop();
            if (exported) barrelOwners.set(exported, folder);
          }
        }
      }
    }
  }
  return barrelOwners.get(name);
}

/**
 * An example is its own file, the example-support files it imports (shims,
 * hooks, helpers), and a dependency on every primitive those use plus the
 * foundation. Found by following imports.
 */
function exampleItem(name: string): RegistryItem | null {
  const entry = `${DEMOS}/${name}.tsx`;
  if (!exists(entry)) return null;
  const seen = new Set<string>();
  const queue = [entry];
  const folders = new Set<string>();
  while (queue.length) {
    const file = queue.shift() as string;
    if (seen.has(file)) continue;
    seen.add(file);
    const text = readFileSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, file), "utf8");
    for (const match of text.matchAll(/(?:from|import)\s*(?:\{([^}]*)\}\s*from\s*)?["']([^"']+)["']/g)) {
      const spec = match[2];
      if (spec === "@/components" && match[1]) {
        for (const part of match[1].split(",")) {
          const owner = barrelOwner(part.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0]);
          if (owner) folders.add(owner);
        }
        continue;
      }
      const target = resolveImport(spec, file);
      if (!target) continue;
      const component = target.match(/^src\/components\/(?:primitives|composites)\/([^/]+)\//);
      if (component) folders.add(component[1]);
      else if (target.startsWith("src/blueprints/")) queue.push(target);
    }
  }
  const files = [...seen].sort().map(toFile);
  return {
    $schema: SCHEMA,
    name,
    type: "registry:file",
    title: name.split("-").map((part) => part[0]?.toUpperCase() + part.slice(1)).join(" "),
    description: `A ready-made blueprint (${name}).`,
    dependencies: packagesOf(files),
    registryDependencies: [
      `${SITE_URL}/r/foundation.json`,
      ...[...folders].sort().map((folder) => `${SITE_URL}/r/${folder}.json`),
    ],
    files,
  };
}

export function registryNames(): string[] {
  const components = GROUPS.flatMap((group) =>
    readdirSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, group)).filter((name) => statSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, group, name)).isDirectory()),
  );
  return ["foundation", ...components.sort(), ...exampleNames()];
}

export function registryItem(name: string): RegistryItem | null {
  if (name === "foundation") return foundation();
  if (/^[a-z]+-\d{2,}$/.test(name) && !exists(`src/components/primitives/${name}/index.ts`)) return exampleItem(name);
  const group = GROUPS.find((g) => {
    try {
      return statSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ ROOT, g, name)).isDirectory();
    } catch {
      return false;
    }
  });
  if (!group) return null;
  const files = walk(`${group}/${name}`).filter((rel) => /\.(ts|tsx)$/.test(rel)).sort().map(toFile);
  const title = name
    .split("-")
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");
  return {
    $schema: SCHEMA,
    name,
    type: "registry:file",
    title,
    description: `${title} from Vane.`,
    dependencies: packagesOf(files),
    registryDependencies: [`${SITE_URL}/r/foundation.json`],
    files,
  };
}
