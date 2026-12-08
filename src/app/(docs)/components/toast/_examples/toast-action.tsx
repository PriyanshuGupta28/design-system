"use client";

import { useState } from "react";

import {
  Button,
  ToastList,
  ToastProvider,
  ToastViewport,
  useToastManager,
} from "@/components";

function ArchiveButton() {
  const toastManager = useToastManager();
  const [archived, setArchived] = useState(0);

  function archive() {
    setArchived((count) => count + 1);
    const id = toastManager.add({
      title: "Conversation archived",
      timeout: 8000,
      actionProps: {
        children: "Undo",
        onClick: () => {
          setArchived((count) => count - 1);
          toastManager.close(id);
        },
      },
    });
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={archive}>Archive conversation</Button>
      <p className="text-sm text-muted-foreground">Archived: {archived}</p>
    </div>
  );
}

export function ToastActionExample() {
  return (
    <ToastProvider>
      <ArchiveButton />
      <ToastViewport>
        <ToastList />
      </ToastViewport>
    </ToastProvider>
  );
}
