import type { Metadata } from "next";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { ToastActionExample } from "./_examples/toast-action";
import { ToastPromiseExample } from "./_examples/toast-promise";
import { ToastTypesExample } from "./_examples/toast-types";

export const metadata: Metadata = {
  title: "Toast",
  description: "Brief, non-blocking notifications.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  action: { id: "action", title: "With an action" },
  promise: { id: "promise", title: "Promise" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  { part: "ToastProvider", wraps: "Toast.Provider", props: "None (limit, timeout, toastManager pass through)" },
  { part: "ToastViewport", wraps: "Toast.Portal + Toast.Viewport", props: "None; fixed bottom-right" },
  { part: "ToastList", wraps: "Toast.useToastManager", props: "None; renders every toast with title, description, action and close" },
  { part: "Toast", wraps: "Toast.Root", props: `None; the toast's type shows as an icon: "success" | "warning" | "danger" | "error" | "loading"` },
  { part: "ToastIcon", wraps: "<span>", props: `type: the toast's type; success, warning, danger/error and loading have their own icon; others get a neutral info icon` },
  { part: "ToastContent", wraps: "Toast.Content", props: "None" },
  { part: "ToastTitle", wraps: "Toast.Title", props: "None" },
  { part: "ToastDescription", wraps: "Toast.Description", props: "None" },
  { part: "ToastAction", wraps: "Toast.Action", props: "None" },
  { part: "ToastClose", wraps: "Toast.Close", props: `Defaults: CloseIcon child, aria-label="Close"` },
  { part: "useToastManager", wraps: "Toast.useToastManager", props: "Re-export: toasts, add, update, close, promise(promise, { loading, success, error })" },
  { part: "createToastManager", wraps: "Toast.createToastManager", props: "Re-export: a manager usable outside React" },
];

export default function ToastPage() {
  return (
    <DocsPage
      title="Toast"
      description="Brief, non-blocking notifications. Built on Base UI Toast."
      toc={Object.values(SECTIONS)}
    >
      <p className="text-muted-foreground">Set type to success, warning or danger to add a status icon. Swipe a toast down or right to dismiss it.</p>
      <ComponentShowcase
        slug="toast"
        code={`
        "use client";

        import {
          Button,
          ToastList,
          ToastProvider,
          ToastViewport,
          useToastManager,
        } from "@/components";

        function ToastButtons() {
          const toastManager = useToastManager();

          return (
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                variant="outline"
                onClick={() =>
                  toastManager.add({
                    title: "Draft saved",
                    description: "You can come back to it any time.",
                  })
                }
              >
                Default
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toastManager.add({
                    type: "success",
                    title: "Payment received",
                    description: "Your invoice has been paid.",
                  })
                }
              >
                Success
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toastManager.add({
                    type: "warning",
                    title: "Storage almost full",
                    description: "You've used 90% of your quota.",
                  })
                }
              >
                Warning
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toastManager.add({
                    type: "danger",
                    title: "Upload failed",
                    description: "Check your connection and try again.",
                    priority: "high",
                  })
                }
              >
                Danger
              </Button>
            </div>
          );
        }

        export function ToastTypesExample() {
          return (
            <ToastProvider>
              <ToastButtons />
              <ToastViewport>
                <ToastList />
              </ToastViewport>
            </ToastProvider>
          );
        }`}
      >
                <ComponentPreview>
                  <ToastTypesExample />
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="ToastList renders the parts below for every toast. Map useToastManager().toasts yourself for a custom layout."
      >
        <CodeBlock
          code={`
<ToastProvider>
  <ToastViewport>
    {/* <ToastList /> renders: */}
    <Toast toast={toast}>
      <ToastContent>
        <ToastTitle />
        <ToastDescription />
        <ToastAction />
        <ToastClose />
      </ToastContent>
    </Toast>
  </ToastViewport>
</ToastProvider>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.action}
        description="Pass actionProps to add a button, e.g. Undo. Give such toasts a longer timeout."
      >
        <ComponentPreview>
          <ToastActionExample />
        </ComponentPreview>
        <CodeBlock code={`
"use client";

import { useState } from "react";

import {
  Button,
  ToastList,
  ToastProvider,
  ToastViewport,
  useToastManager,
} from "@/components";

function ArchiveButton() {
  const toastManager = useToastManager();
  const [archived, setArchived] = useState(0);

  function archive() {
    setArchived((count) => count + 1);
    const id = toastManager.add({
      title: "Conversation archived",
      timeout: 8000,
      actionProps: {
        children: "Undo",
        onClick: () => {
          setArchived((count) => count - 1);
          toastManager.close(id);
        },
      },
    });
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={archive}>Archive conversation</Button>
      <p className="text-sm text-muted-foreground">Archived: {archived}</p>
    </div>
  );
}

export function ToastActionExample() {
  return (
    <ToastProvider>
      <ArchiveButton />
      <ToastViewport>
        <ToastList />
      </ToastViewport>
    </ToastProvider>
  );
}`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.promise}
        description="Tie a toast to a request. It shows a spinner while pending, then becomes a success or error toast when the promise settles. The same toast is updated in place, so nothing stacks."
      >
        <ComponentPreview>
          <ToastPromiseExample />
        </ComponentPreview>
        <CodeBlock code={`
"use client";

const toastManager = useToastManager();

toastManager.promise(saveReport(), {
  loading: "Saving changes…",
  success: (result) => ({
    title: "Saved",
    description: \`\${result.name} is up to date.\`,
  }),
  error: (error) => ({
    title: "Couldn't save",
    description: error.message,
  }),
}).catch(() => {}); // the toast already reports the failure`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Toasts are announced by a live region: politely by default, urgently with{" "}
            <code>priority: &quot;high&quot;</code>. Reserve high priority for errors.
          </li>
          <li>F6 moves focus into the toast region; Tab reaches each toast&apos;s action and close button.</li>
          <li>Hovering or focusing the region pauses the timeouts so people have time to read and act.</li>
          <li>
            Don&apos;t put the only way to do something in a toast. An action like Undo should also
            be possible elsewhere.
          </li>
          <li>
            Colour is not the only signal: write the outcome in the title (&quot;Upload
            failed&quot;).
          </li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI prop passes through. Options for add() (title, description, type, timeout, priority, actionProps, onClose…) are Base UI's."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/toast"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Toast
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection
        section={SECTIONS.usage}
        description="Render one provider and viewport near the root of the app, then add toasts from any client component below it."
      >
        <CodeBlock
          code={`
// app/layout.tsx
import { ToastList, ToastProvider, ToastViewport } from "@/components";

<ToastProvider>
  {children}
  <ToastViewport>
    <ToastList />
  </ToastViewport>
</ToastProvider>

// any client component
import { useToastManager } from "@/components";

const toastManager = useToastManager();
toastManager.add({ title: "Saved", description: "Your changes are live." });`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
