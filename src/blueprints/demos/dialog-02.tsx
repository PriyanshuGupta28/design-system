"use client";

import { useState } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Input,
} from "@/components";

export default function Dialog02() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Quarterly plan");
  const trimmed = name.trim();
  const invalid = trimmed.length === 0;

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger render={<Button variant="outline" />}>
        Rename document
      </DialogTrigger>
      <DialogContent>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!invalid) setOpen(false);
          }}
        >
          <DialogTitle>Rename document</DialogTitle>
          <DialogDescription>
            Pick a short name that is easy to spot in your list.
          </DialogDescription>
          <div className="mt-4 flex flex-col gap-1.5">
            <label className="text-sm font-medium" htmlFor="rename-document">
              Document name
            </label>
            <Input
              aria-describedby="rename-document-help"
              aria-invalid={invalid}
              id="rename-document"
              onChange={(event) => setName(event.target.value)}
              value={name}
            />
            <p
              className={
                invalid
                  ? "text-sm text-danger"
                  : "text-sm text-muted-foreground"
              }
              id="rename-document-help"
            >
              {invalid
                ? "A name is required."
                : `${trimmed.length} characters`}
            </p>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Button onClick={() => setOpen(false)} type="button" variant="ghost">
              Cancel
            </Button>
            <Button disabled={invalid} type="submit">
              Rename
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
