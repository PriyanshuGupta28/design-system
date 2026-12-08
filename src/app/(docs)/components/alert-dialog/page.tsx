import type { Metadata } from "next";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { AlertDialogAsyncExample } from "./_examples/alert-dialog-async";
import { AlertDialogDeleteExample } from "./_examples/alert-dialog-delete";

export const metadata: Metadata = {
  title: "Alert Dialog",
  description: "A modal that requires a decision.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  async: { id: "async-action", title: "Async action" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "AlertDialog", wraps: "AlertDialog.Root", props: "—" },
  { part: "AlertDialogTrigger", wraps: "AlertDialog.Trigger", props: "—" },
  {
    part: "AlertDialogContent",
    wraps: "AlertDialog.Portal + Backdrop + Viewport + Popup",
    props: "backdropClassName?: string",
  },
  { part: "AlertDialogTitle", wraps: "AlertDialog.Title", props: "—" },
  { part: "AlertDialogDescription", wraps: "AlertDialog.Description", props: "—" },
  { part: "AlertDialogClose", wraps: "AlertDialog.Close", props: "—" },
] as const;

export default function AlertDialogPage() {
  return (
    <DocsPage
      title="Alert Dialog"
      description="A modal that requires a decision. Built on Base UI AlertDialog."
      toc={Object.values(SECTIONS)}
    >
      <p className="text-muted-foreground">Use it to confirm destructive or irreversible actions. Unlike Dialog, a click outside does not close it.</p>
      <ComponentShowcase
        slug="alert-dialog"
        code={`
        /** Confirms a destructive action before running it. */
        export function AlertDialogDeleteExample() {
          const [deleted, setDeleted] = useState(false);

          if (deleted) {
            return (
              <div className="flex items-center gap-3">
                <p className="text-sm text-muted-foreground">Project deleted.</p>
                <Button variant="outline" size="sm" onClick={() => setDeleted(false)}>
                  Restore
                </Button>
              </div>
            );
          }

          return (
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="danger" />}>Delete project</AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>Delete project?</AlertDialogTitle>
                <AlertDialogDescription>
                  The project and its files will be removed. This cannot be undone.
                </AlertDialogDescription>
                <div className="flex justify-end gap-2">
                  <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
                  <AlertDialogClose render={<Button variant="danger" />} onClick={() => setDeleted(true)}>
                    Delete
                  </AlertDialogClose>
                </div>
              </AlertDialogContent>
            </AlertDialog>
          );
        }`}
      >
                <ComponentPreview>
                  <AlertDialogDeleteExample />
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="AlertDialogContent renders the portal, backdrop and centring viewport for you."
      >
        <CodeBlock
          code={`
<AlertDialog>
  <AlertDialogTrigger />
  <AlertDialogContent>
    <AlertDialogTitle />
    <AlertDialogDescription />
    <AlertDialogClose />
  </AlertDialogContent>
</AlertDialog>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.async}
        description="Control the open state to keep the dialog open while the action runs, then close it when it finishes."
      >
        <ComponentPreview>
          <AlertDialogAsyncExample />
        </ComponentPreview>
        <CodeBlock code={`
/** Keeps the dialog open while the confirmed action runs, then closes it. */
export function AlertDialogAsyncExample() {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [left, setLeft] = useState(false);

  async function leaveTeam() {
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setPending(false);
    setLeft(true);
    setOpen(false);
  }

  if (left) {
    return (
      <div className="flex items-center gap-3">
        <p className="text-sm text-muted-foreground">You left the team.</p>
        <Button variant="outline" size="sm" onClick={() => setLeft(false)}>
          Rejoin
        </Button>
      </div>
    );
  }

  return (
    <AlertDialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
      <AlertDialogTrigger render={<Button variant="outline" />}>Leave team</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Leave the team?</AlertDialogTitle>
        <AlertDialogDescription>
          You will lose access to its projects until someone invites you again.
        </AlertDialogDescription>
        <div className="flex justify-end gap-2">
          <AlertDialogClose render={<Button variant="ghost" />} disabled={pending}>
            Cancel
          </AlertDialogClose>
          <Button variant="danger" loading={pending} onClick={leaveTeam}>
            Leave team
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Renders <code>role=&quot;alertdialog&quot;</code> with <code>aria-modal</code>; focus is
            trapped inside and returns to the trigger on close.
          </li>
          <li>Esc closes it, but a click outside does not, so the user must choose.</li>
          <li>
            Always render an <code>AlertDialogTitle</code> and an{" "}
            <code>AlertDialogDescription</code> that explains the consequence.
          </li>
          <li>Label the actions with verbs (&quot;Delete&quot;, &quot;Leave team&quot;), not &quot;OK&quot;.</li>
          <li>Enter and exit animations are disabled under reduced motion.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI prop passes through to the part it wraps."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          See the{" "}
          <a
            href="https://base-ui.com/react/components/alert-dialog"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Alert Dialog docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@/components";

<AlertDialog>
  <AlertDialogTrigger render={<Button variant="danger" />}>Delete</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Delete project?</AlertDialogTitle>
    <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
    <AlertDialogClose render={<Button variant="danger" />} onClick={remove}>
      Delete
    </AlertDialogClose>
  </AlertDialogContent>
</AlertDialog>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Each exported part, the Base UI part it wraps, and the props we add. */
