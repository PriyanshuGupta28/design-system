"use client";

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components";

import { CodeBlock } from "./code-block";
import { useSiteOrigin } from "./use-site-origin";

const json = (value: unknown) => JSON.stringify(value, null, 2);

const CLIENTS = [
  {
    id: "claude-code",
    title: "Claude Code",
    where: "Run this in your project:",
    language: "bash",
    code: (url: string) => `claude mcp add --transport http vane ${url}`,
  },
  {
    id: "cursor",
    title: "Cursor",
    where: "Add this to .cursor/mcp.json in your project:",
    language: "json",
    code: (url: string) => json({ mcpServers: { vane: { url } } }),
  },
  {
    id: "vscode",
    title: "VS Code",
    where: "Add this to .mcp.json at the root of your workspace:",
    language: "json",
    code: (url: string) => json({ mcpServers: { vane: { type: "http", url } } }),
  },
  {
    id: "codex",
    title: "Codex",
    where: "Run this in a terminal:",
    language: "bash",
    code: (url: string) => `codex mcp add vane --url ${url}`,
  },
] as const;

/** How to add the MCP server to each coding agent, with this site's own address filled in. */
export function ConnectMcp() {
  const url = `${useSiteOrigin()}/mcp`;

  return (
    <Tabs defaultValue="claude-code">
      <TabsList aria-label="Coding agent" className="overflow-x-auto">
        {CLIENTS.map((client) => (
          <TabsTab key={client.id} value={client.id}>
            {client.title}
          </TabsTab>
        ))}
        <TabsIndicator />
      </TabsList>
      {CLIENTS.map((client) => (
        <TabsPanel key={client.id} value={client.id} className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">{client.where}</p>
          <CodeBlock code={client.code(url)} language={client.language} className="whitespace-pre-wrap wrap-anywhere" />
        </TabsPanel>
      ))}
    </Tabs>
  );
}
