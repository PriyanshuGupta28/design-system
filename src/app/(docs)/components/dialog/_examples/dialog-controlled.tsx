"use client";

import { useState } from "react";

import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components";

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
}
