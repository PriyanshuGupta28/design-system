import type { Metadata } from "next";

import { Avatar, AvatarFallback, AvatarImage } from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Avatar",
  description: "A user image with a fallback.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  sizes: { id: "sizes", title: "Sizes" },
  fallback: { id: "fallback", title: "Fallback" },
  group: { id: "group", title: "Group" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  { part: "Avatar", wraps: "Avatar.Root", props: `size: "sm" | "md" | "lg" (default "md")` },
  { part: "AvatarImage", wraps: "Avatar.Image", props: "None" },
  { part: "AvatarFallback", wraps: "Avatar.Fallback", props: "None" },
];

export default function AvatarPage() {
  return (
    <DocsPage
      title="Avatar"
      description="A user image with a fallback. Built on Base UI Avatar."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="avatar"
        code={`
        <Avatar>
          <AvatarImage src="/vercel.svg" alt="Vercel" className="p-2" />
          <AvatarFallback>VC</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>`}
      >
                <ComponentPreview>
                  <Avatar>
                    <AvatarImage src="/vercel.svg" alt="Vercel" className="p-2" />
                    <AvatarFallback>VC</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.anatomy}>
        <CodeBlock
          code={`
<Avatar>
  <AvatarImage />
  <AvatarFallback />
</Avatar>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.sizes}>
        <ComponentPreview>
          <Avatar size="sm">
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar size="md">
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
        </ComponentPreview>
        <CodeBlock
          code={`
<Avatar size="sm">
  <AvatarFallback>SM</AvatarFallback>
</Avatar>
<Avatar size="md">
  <AvatarFallback>MD</AvatarFallback>
</Avatar>
<Avatar size="lg">
  <AvatarFallback>LG</AvatarFallback>
</Avatar>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.fallback}
        description="The fallback shows while the image loads and if it fails. A delay (in ms) avoids a flash on fast connections."
      >
        <ComponentPreview>
          <Avatar size="lg">
            <AvatarImage src="/globe.svg" alt="Globe" className="p-2.5" />
            <AvatarFallback delay={600}>GL</AvatarFallback>
          </Avatar>
        </ComponentPreview>
        <CodeBlock
          code={`
<Avatar size="lg">
  <AvatarImage src="/globe.svg" alt="Globe" className="p-2.5" />
  <AvatarFallback delay={600}>GL</AvatarFallback>
</Avatar>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.group}
        description="Overlap avatars with a negative margin and a ring in the background colour."
      >
        <ComponentPreview>
          <div className="flex -space-x-2">
            <Avatar className="ring-2 ring-background">
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <Avatar className="ring-2 ring-background">
              <AvatarFallback>BK</AvatarFallback>
            </Avatar>
            <Avatar className="ring-2 ring-background">
              <AvatarFallback>+3</AvatarFallback>
            </Avatar>
          </div>
        </ComponentPreview>
        <CodeBlock
          code={`
<div className="flex -space-x-2">
  <Avatar className="ring-2 ring-background">
    <AvatarFallback>AL</AvatarFallback>
  </Avatar>
  <Avatar className="ring-2 ring-background">
    <AvatarFallback>BK</AvatarFallback>
  </Avatar>
  <Avatar className="ring-2 ring-background">
    <AvatarFallback>+3</AvatarFallback>
  </Avatar>
</div>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Give <code>AvatarImage</code> an <code>alt</code> naming the person. Use{" "}
            <code>alt=&quot;&quot;</code> when the name is already shown next to it.
          </li>
          <li>Initials in the fallback are read as text; keep them short.</li>
          <li>The image renders only once it has loaded, so a broken image icon never appears.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI prop passes through, plus the props below."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/avatar"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Avatar
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Avatar, AvatarFallback, AvatarImage } from "@/components";

<Avatar size="md">
  <AvatarImage src={user.image} alt={user.name} />
  <AvatarFallback>{user.initials}</AvatarFallback>
</Avatar>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
