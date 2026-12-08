import type { ReactNode } from "react";

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components";

import { CodeBlock } from "./code-block";
import { InstallCommand } from "./install-command";

interface ComponentShowcaseProps {
  /** Folder name of the component under `components/primitives`; also the registry name. */
  slug: string;
  /** The usage snippet shown on the Code tab. */
  code: string;
  /** The live preview (usually a `ComponentPreview` or `FormPreview`). */
  children: ReactNode;
}

/**
 * The top of every component page: the install command, then the live preview
 * and the code that makes it on two tabs.
 */
export function ComponentShowcase({ slug, code, children }: ComponentShowcaseProps) {
  return (
    <div className="flex flex-col gap-6">
      <InstallCommand slug={slug} />
      <Tabs defaultValue="preview">
        <TabsList aria-label="Example view">
          <TabsTab value="preview">Preview</TabsTab>
          <TabsTab value="code">Code</TabsTab>
          <TabsIndicator />
        </TabsList>
        <TabsPanel value="preview">{children}</TabsPanel>
        <TabsPanel value="code">
          <CodeBlock code={code} />
        </TabsPanel>
      </Tabs>
    </div>
  );
}
