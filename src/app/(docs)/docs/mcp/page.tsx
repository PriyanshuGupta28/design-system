import Link from "next/link";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components";

import { ConnectMcp } from "../../../_components/docs/connect-mcp";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { BASE_KEYWORDS, ogImagePath, pageMetadata } from "../../../_config/seo";
import { MCP_TOOLS } from "../../../_lib/mcp/tools";

export const metadata = pageMetadata({
  title: "MCP Server",
  description:
    "Connect Claude Code, Cursor, VS Code or Codex to the Vane MCP server, so your coding agent can search components, read their docs and copy blueprints. Free, no sign-in.",
  path: "/docs/mcp",
  keywords: ["react mcp server", "design system mcp", "ui components mcp server", ...BASE_KEYWORDS],
  image: ogImagePath("docs", "mcp"),
});

const SECTIONS = {
  connect: { id: "connect", title: "Connect your agent" },
  prompts: { id: "prompts", title: "Try it" },
  tools: { id: "tools", title: "Tools" },
  troubleshooting: { id: "troubleshooting", title: "If it doesn't connect" },
} as const satisfies Record<string, TocItem>;

const PROMPTS = [
  "Add a sign-up form with Vane: name, email and password, with error messages.",
  "Find a Vane blueprint for uploading several files and add it to the settings page.",
  "Make our Vane theme use #0f766e as the brand colour, in light and dark.",
];

export default function McpPage() {
  return (
    <DocsPage
      title="MCP server"
      description="Lets your coding agent look up Vane's components, blueprints and tokens while it works, instead of guessing their names and props."
      toc={Object.values(SECTIONS)}
    >
      <DocsSection
        section={SECTIONS.connect}
        description="Pick your agent. The server is free, read-only and needs no account or key."
      >
        <ConnectMcp />
        <p className="text-sm text-muted-foreground">
          Any other client that supports MCP over Streamable HTTP can use the same address.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.prompts} description="Once it is connected, ask for what you want in plain words. For example:">
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          {PROMPTS.map((prompt) => (
            <li key={prompt}>{prompt}</li>
          ))}
        </ul>
        <p className="text-muted-foreground">
          Add the{" "}
          <Link href="/docs/skill" className="text-primary underline underline-offset-4">
            agent skill
          </Link>{" "}
          as well: the server gives your agent the facts, and the skill tells it when and how to use them.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.tools} description="Your agent picks these by itself. You don't need to name them.">
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tool</TableHead>
                <TableHead>What it does</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Object.entries(MCP_TOOLS).map(([name, tool]) => (
                <TableRow key={name}>
                  <TableCell className="align-top font-mono whitespace-nowrap">{name}</TableCell>
                  <TableCell className="whitespace-normal text-muted-foreground">{tool.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </DocsSection>

      <DocsSection section={SECTIONS.troubleshooting}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Restart the agent, or start a new chat. Most of them load MCP servers only at the start of a session.
          </li>
          <li>
            In Claude Code, run <code>/mcp</code> to see whether <code>vane</code> is connected.
          </li>
          <li>
            Check that the transport is HTTP. A client that only starts local commands (stdio) can&apos;t use this server.
          </li>
          <li>
            Opening the address in a browser brings you to this page. That is expected: the server only answers MCP clients.
          </li>
        </ul>
      </DocsSection>
    </DocsPage>
  );
}
