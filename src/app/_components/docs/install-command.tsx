"use client";

import { useEffect, useState } from "react";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components";

import { SITE_URL } from "../../_config/site";
import { CopyButton } from "./copy-button";

const MANAGERS = [
  { id: "npm", run: "npx shadcn@latest add" },
  { id: "pnpm", run: "pnpm dlx shadcn@latest add" },
  { id: "yarn", run: "yarn dlx shadcn@latest add" },
  { id: "bun", run: "bunx --bun shadcn@latest add" },
] as const;

/**
 * The install command for one component, with a tab per package manager and a
 * copy button. It points at this site's registry (`/r/{slug}.json`), using the
 * address the page is actually served from.
 */
export function InstallCommand({ slug }: { slug: string }) {
  const [origin, setOrigin] = useState(SITE_URL);

  useEffect(() => {
    // The real origin is only known in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOrigin(window.location.origin);
  }, []);

  const url = `${origin}/r/${slug}.json`;

  return (
    <Tabs defaultValue="npm" className="gap-0 overflow-hidden rounded-lg border bg-surface">
      <TabsList aria-label="Package manager" className="gap-0 px-2">
        {MANAGERS.map((m) => (
          <TabsTab key={m.id} value={m.id} className="font-mono text-xs">
            {m.id}
          </TabsTab>
        ))}
      </TabsList>
      {MANAGERS.map((m) => {
        const command = `${m.run} ${url}`;
        return (
          <TabsPanel key={m.id} value={m.id} className="flex items-center gap-2 py-1.5 pr-2 pl-4">
            <code className="min-w-0 flex-1 overflow-x-auto py-2 font-mono text-sm whitespace-nowrap">
              <span className="text-muted-foreground">$ </span>
              {command}
            </code>
            <CopyButton text={command} label="Copy install command" />
          </TabsPanel>
        );
      })}
    </Tabs>
  );
}
