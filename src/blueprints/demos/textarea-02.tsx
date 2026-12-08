"use client";

import { useState } from "react";
import { Button, Field, FieldError, FieldLabel, Textarea } from "@/components";

export default function Textarea02() {
  const [text, setText] = useState("");
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const tooShort = text.trim().length < 15;
  const showError = touched && tooShort;

  return (
    <form
      className="w-full max-w-sm"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setTouched(true);
        if (!tooShort) setSent(true);
      }}
    >
      <Field data-invalid={showError ? "" : undefined}>
        <FieldLabel>What went wrong?</FieldLabel>
        <Textarea
          aria-describedby="textarea-02-error"
          aria-invalid={showError}
          onBlur={() => setTouched(true)}
          onChange={(event) => {
            setText(event.target.value);
            setSent(false);
          }}
          placeholder="Describe the steps that led to the problem"
          rows={3}
          value={text}
        />
        <div aria-live="polite" id="textarea-02-error">
          {showError ? (
            <FieldError match>Add a little more detail (15 characters or more).</FieldError>
          ) : null}
          {sent ? (
            <p className="text-sm text-success">Thanks, your report is on its way.</p>
          ) : null}
        </div>
      </Field>
      <Button className="mt-3" size="sm" type="submit">
        Submit report
      </Button>
    </form>
  );
}
