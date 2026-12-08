import type { Metadata } from "next";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { FormServerErrorsExample } from "./_examples/form-server-errors";
import { FormValidationExample } from "./_examples/form-validation";

export const metadata: Metadata = {
  title: "Form",
  description: "Native form with Base UI validation and error handling.",
};

/** One object drives both the headings and the table of contents. */
const SECTIONS = {
  serverErrors: { id: "server-errors", title: "Server errors" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API = [
  { part: "Form", wraps: "Form", props: "None; generic over the form values" },
];

export default function FormPage() {
  return (
    <DocsPage
      title="Form"
      description="Native form with Base UI validation and error handling. Built on Base UI Form."
      toc={Object.values(SECTIONS)}
    >
      <p className="text-muted-foreground">Submit it empty: the first invalid field is focused and every error is shown. Errors update as you fix them.</p>
      <ComponentShowcase
        slug="form"
        code={`
        import { useState } from "react";

        import {
          Button,
          Field,
          FieldDescription,
          FieldError,
          FieldLabel,
          Form,
          Input,
        } from "@/components";

        export function FormValidationExample() {
          const [created, setCreated] = useState<string | null>(null);

          return (
            <Form onFormSubmit={(values) => setCreated(String(values.email))}>
              <Field name="name">
                <FieldLabel>Name</FieldLabel>
                <Input required placeholder="Ada Lovelace" />
                <FieldError />
              </Field>
              <Field name="email">
                <FieldLabel>Email</FieldLabel>
                <Input type="email" required placeholder="ada@example.com" />
                <FieldError />
              </Field>
              <Field
                name="password"
                validate={(value) =>
                  typeof value === "string" && value.length < 8
                    ? "Use at least 8 characters."
                    : null
                }
              >
                <FieldLabel>Password</FieldLabel>
                <Input type="password" required />
                <FieldDescription>At least 8 characters.</FieldDescription>
                <FieldError />
              </Field>
              <Button type="submit" className="self-start">
                Create account
              </Button>
              {created ? (
                <p role="status" className="text-sm text-success">
                  Account created for {created}.
                </p>
              ) : null}
            </Form>
          );
        }`}
      >
        <FormPreview>
          <FormValidationExample />
        </FormPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.serverErrors}
        description="Pass errors keyed by Field name; each Field shows its own and clears it when the value changes. Try the username admin."
      >
        <FormPreview>
          <FormServerErrorsExample />
        </FormPreview>
        <CodeBlock
          code={`
        import { useState } from "react";

        import { Button, Field, FieldError, FieldLabel, Form, Input } from "@/components";

        const TAKEN = ["admin", "root"];

        export function FormServerErrorsExample() {
          const [errors, setErrors] = useState<Record<string, string>>({});
          const [loading, setLoading] = useState(false);
          const [saved, setSaved] = useState<string | null>(null);

          return (
            <Form
              errors={errors}
              onFormSubmit={(values) => {
                const username = String(values.username);
                setLoading(true);
                setSaved(null);
                // Stands in for a request to your server.
                setTimeout(() => {
                  setLoading(false);
                  if (TAKEN.includes(username)) {
                    setErrors({ username: "That username is taken." });
                  } else {
                    setErrors({});
                    setSaved(username);
                  }
                }, 600);
              }}
            >
              <Field name="username">
                <FieldLabel>Username</FieldLabel>
                <Input required placeholder="ada" />
                <FieldError />
              </Field>
              <Button type="submit" loading={loading} className="self-start">
                Claim username
              </Button>
              {saved ? (
                <p role="status" className="text-sm text-success">
                  {saved} is yours.
                </p>
              ) : null}
            </Form>
          );
        }`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Renders a native <code>&lt;form&gt;</code>; Enter in a text input submits it.</li>
          <li>On an invalid submit, focus moves to the first invalid control and its error is linked with <code>aria-describedby</code>.</li>
          <li>Announce the result of a submit (e.g. a <code>role=&quot;status&quot;</code> message).</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}
        description="Every Base UI prop passes through (errors, onFormSubmit, validationMode, actionsRef)."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/form"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Form
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
        import { Button, Field, FieldError, FieldLabel, Form, Input } from "@/components";

        <Form onFormSubmit={(values) => save(values)}>
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" required />
            <FieldError />
          </Field>
          <Button type="submit">Save</Button>
        </Form>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

