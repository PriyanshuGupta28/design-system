"use client";

import { useState } from "react";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@/components";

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
}
