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

/** Confirms a destructive action before running it. */
export function AlertDialogDeleteExample() {
  const [deleted, setDeleted] = useState(false);

  if (deleted) {
    return (
      <div className="flex items-center gap-3">
        <p className="text-sm text-muted-foreground">Project deleted.</p>
        <Button variant="outline" size="sm" onClick={() => setDeleted(false)}>
          Restore
        </Button>
      </div>
    );
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="danger" />}>Delete project</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Delete project?</AlertDialogTitle>
        <AlertDialogDescription>
          The project and its files will be removed. This cannot be undone.
        </AlertDialogDescription>
        <div className="flex justify-end gap-2">
          <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
          <AlertDialogClose render={<Button variant="danger" />} onClick={() => setDeleted(true)}>
            Delete
          </AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
