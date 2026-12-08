"use client";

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
}
