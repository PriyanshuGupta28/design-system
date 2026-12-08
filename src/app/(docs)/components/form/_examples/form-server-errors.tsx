"use client";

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
}
