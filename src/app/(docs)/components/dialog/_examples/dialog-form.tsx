"use client";

import { useState } from "react";

import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Input,
} from "@/components";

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
}
