import Link from "next/link";

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components";

import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { InstallCommand } from "../../../_components/docs/install-command";
import { BASE_KEYWORDS, ogImagePath, pageMetadata } from "../../../_config/seo";
import { registryItem } from "../../../_lib/registry";

export const metadata = pageMetadata({
  title: "Agent Skill",
  description:
    "Install the Vane skill for Claude Code, Codex, Cursor or VS Code. It teaches your coding agent how to set up, compose and theme Vane components. Free and open source.",
  path: "/docs/skill",
  keywords: ["claude code skill", "agent skill react components", "design system skill", ...BASE_KEYWORDS],
  image: ogImagePath("docs", "skill"),
});

const SECTIONS = {
  install: { id: "install", title: "Install" },
  teaches: { id: "teaches", title: "What it teaches" },
  use: { id: "use", title: "Using it" },
  files: { id: "files", title: "The files" },
} as const satisfies Record<string, TocItem>;

/**
 * The files as they are installed. Read once, while building: the page must stay
 * fully static, because the source tree is not on disk on Cloudflare Workers. So
 * no `"use cache"` with a lifetime (it would also add its runtime to the Worker).
 */
const skillFiles = () =>
  (registryItem("skill")?.files ?? []).map((file) => ({
    name: file.path.split("/").pop() ?? file.path,
    content: file.content,
  }));

export default function SkillPage() {
  const files = skillFiles();

  return (
    <DocsPage
      title="Agent skill"
      description="A few short files in your project that teach a coding agent how to build with Vane. It reads them by itself when a task needs them."
      toc={Object.values(SECTIONS)}
    >
      <DocsSection section={SECTIONS.install} description="Run one of these in the project that uses Vane.">
        <h3 className="text-sm font-medium">Claude Code</h3>
        <InstallCommand slug="skill" />
        <h3 className="mt-2 text-sm font-medium">Codex, Cursor and VS Code</h3>
        <InstallCommand slug="skill-agents" />
        <p className="text-sm text-muted-foreground">
          Both install the same files. The first puts them in <code>.claude/skills/vane</code>, the second in{" "}
          <code>.agents/skills/vane</code>. Commit the folder so your whole team&apos;s agents have it.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.teaches}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            <strong className="font-medium text-foreground">The workflow</strong>: check what the project already has, search,
            read the docs, install, compose, then verify.
          </li>
          <li>
            <strong className="font-medium text-foreground">The rules</strong>: tokens instead of raw colours, variants before
            classes, <code>render</code> instead of <code>asChild</code>, and a label on every control.
          </li>
          <li>
            <strong className="font-medium text-foreground">First-time setup</strong>: the stylesheet, the theme script and the
            import file a new project needs.
          </li>
          <li>
            <strong className="font-medium text-foreground">Theming</strong>: where a brand colour, a corner radius or a new
            colour role goes.
          </li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.use}>
        <p className="text-muted-foreground">
          Ask for UI as you normally would. The agent loads the skill when the task involves Vane. In Claude Code you can also
          call it yourself with <code>/vane</code>.
        </p>
        <p className="text-muted-foreground">
          It works best with the{" "}
          <Link href="/docs/mcp" className="text-primary underline underline-offset-4">
            MCP server
          </Link>
          , which gives the agent current component docs and code to go with the rules.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.files} description="Everything your agent will read. The files are yours to edit once installed.">
        <Tabs defaultValue="SKILL.md">
          <TabsList aria-label="Skill files" className="overflow-x-auto">
            {files.map((file) => (
              <TabsTab key={file.name} value={file.name} className="font-mono text-xs">
                {file.name}
              </TabsTab>
            ))}
            <TabsIndicator />
          </TabsList>
          {files.map((file) => (
            <TabsPanel key={file.name} value={file.name}>
              <CodeBlock code={file.content} language="markdown" className="max-h-96 whitespace-pre-wrap" />
            </TabsPanel>
          ))}
        </Tabs>
      </DocsSection>
    </DocsPage>
  );
}
