"use client";

import { useState } from "react";
import { Button, Field, FieldDescription, FieldLabel, Input } from "@/components";

export default function Input03() {
  const [sent, setSent] = useState<string | null>(null);

  return (
    <form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSent(String(data.get("invitee") ?? ""));
        event.currentTarget.reset();
      }}
    >
      <Field name="invitee">
        <FieldLabel>Invite a teammate</FieldLabel>
        <div className="flex items-stretch">
          <Input
            className="min-w-0 flex-1 rounded-e-none focus-visible:z-10"
            placeholder="name@company.test"
            required
            type="email"
          />
          <Button className="-ms-px rounded-s-none" type="submit" variant="secondary">
            Send invite
          </Button>
        </div>
        <FieldDescription aria-live="polite">
          {sent ? `Invitation sent to ${sent}.` : "They will receive a link valid for 7 days."}
        </FieldDescription>
      </Field>
    </form>
  );
}
