import type { Metadata } from "next";

import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { DialogControlledExample } from "./_examples/dialog-controlled";
import { DialogFormExample } from "./_examples/dialog-form";

export const metadata: Metadata = {
  title: "Dialog",
  description: "A modal window over the page.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  form: { id: "form", title: "Form" },
  controlled: { id: "controlled", title: "Controlled" },
  scrolling: { id: "scrolling", title: "Long content" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "Dialog", wraps: "Dialog.Root", props: "—" },
  { part: "DialogTrigger", wraps: "Dialog.Trigger", props: "—" },
  {
    part: "DialogContent",
    wraps: "Dialog.Portal + Backdrop + Viewport + Popup",
    props: "backdropClassName?: string",
  },
  { part: "DialogTitle", wraps: "Dialog.Title", props: "—" },
  { part: "DialogDescription", wraps: "Dialog.Description", props: "—" },
  { part: "DialogClose", wraps: "Dialog.Close", props: "—" },
] as const;

export default function DialogPage() {
  return (
    <DocsPage
      title="Dialog"
      description="A modal window over the page. Built on Base UI Dialog."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="dialog"
        code={`
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>
          <DialogContent>
            <DialogTitle>Notifications</DialogTitle>
            <DialogDescription>You are all caught up. Nice work!</DialogDescription>
            <div className="flex justify-end">
              <DialogClose render={<Button />}>Close</DialogClose>
            </div>
          </DialogContent>
        </Dialog>`}
      >
                <ComponentPreview>
                  <Dialog>
                    <DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>
                    <DialogContent>
                      <DialogTitle>Notifications</DialogTitle>
                      <DialogDescription>You are all caught up. Nice work!</DialogDescription>
                      <div className="flex justify-end">
                        <DialogClose render={<Button />}>Close</DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="DialogContent renders the portal, backdrop and centring viewport for you."
      >
        <CodeBlock
          code={`
<Dialog>
  <DialogTrigger />
  <DialogContent>
    <DialogTitle />
    <DialogDescription />
    <DialogClose />
  </DialogContent>
</Dialog>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.form}
        description="Control the open state to close the dialog after a successful submit."
      >
        <ComponentPreview>
          <DialogFormExample />
        </ComponentPreview>
        <CodeBlock code={`
/** A dialog whose form saves and then closes it. */
export function DialogFormExample() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Ada Lovelace");

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">Name: {name}</p>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>Edit name</DialogTrigger>
        <DialogContent>
          <DialogTitle>Edit name</DialogTitle>
          <DialogDescription>Saving updates the name and closes the dialog.</DialogDescription>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              setName(String(data.get("name")));
              setOpen(false);
            }}
          >
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input name="name" defaultValue={name} required />
            </Field>
            <div className="flex justify-end gap-2">
              <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.controlled}
        description="With open and onOpenChange, a dialog can open from code and needs no trigger."
      >
        <ComponentPreview>
          <DialogControlledExample />
        </ComponentPreview>
        <CodeBlock code={`
/** A dialog opened from code, without a DialogTrigger. */
export function DialogControlledExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">The dialog is {open ? "open" : "closed"}.</p>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open from code
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Session expiring</DialogTitle>
          <DialogDescription>You will be signed out in 2 minutes.</DialogDescription>
          <div className="flex justify-end">
            <DialogClose render={<Button />}>Stay signed in</DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}`} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.scrolling}
        description="When the content is taller than the screen, the page behind stays locked and the dialog scrolls."
      >
        <ComponentPreview>
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Read terms</DialogTrigger>
            <DialogContent>
              <DialogTitle>Terms of service</DialogTitle>
              <DialogDescription>Please read every section.</DialogDescription>
              {Array.from({ length: 12 }, (_, index) => (
                <p key={index} className="text-sm">
                  Section {index + 1}. The service is provided as is, without warranty of any kind.
                  You agree to use it responsibly and to keep your account details safe.
                </p>
              ))}
              <div className="flex justify-end">
                <DialogClose render={<Button />}>Accept</DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </ComponentPreview>
        <CodeBlock
          code={`
<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Read terms</DialogTrigger>
  <DialogContent>
    <DialogTitle>Terms of service</DialogTitle>
    <DialogDescription>Please read every section.</DialogDescription>
    {Array.from({ length: 12 }, (_, index) => (
      <p key={index} className="text-sm">
        Section {index + 1}. The service is provided as is, without warranty of any kind.
        You agree to use it responsibly and to keep your account details safe.
      </p>
    ))}
    <div className="flex justify-end">
      <DialogClose render={<Button />}>Accept</DialogClose>
    </div>
  </DialogContent>
</Dialog>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Renders <code>role=&quot;dialog&quot;</code> with <code>aria-modal</code>; focus moves
            into the dialog, is trapped there, and returns to the trigger on close.
          </li>
          <li>Esc and a click outside the panel close it; page scroll is locked while open.</li>
          <li>
            Always render a <code>DialogTitle</code>: it is the dialog&apos;s accessible name.{" "}
            <code>DialogDescription</code> is announced with it.
          </li>
          <li>Icon-only close buttons need an <code>aria-label</code>.</li>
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
            href="https://base-ui.com/react/components/dialog"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Dialog docs
          </a>{" "}
          for all props, data attributes and CSS variables.
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components";

<Dialog>
  <DialogTrigger render={<Button />}>Open</DialogTrigger>
  <DialogContent>
    <DialogTitle>Title</DialogTitle>
    <DialogDescription>Description</DialogDescription>
    <DialogClose render={<Button variant="ghost" />}>Close</DialogClose>
  </DialogContent>
</Dialog>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Each exported part, the Base UI part it wraps, and the props we add. */
