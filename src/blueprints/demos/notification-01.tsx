"use client";

import { useState } from "react";

import { Button } from "@/components";
import { CheckCircleIcon, CloseIcon } from "@/icons";

export default function Notification01() {
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <Button onClick={() => setVisible(true)} variant="outline">
        Show message again
      </Button>
    );
  }

  return (
    <div
      className="flex w-full max-w-sm items-center gap-3 rounded-lg border border-border bg-surface py-2 ps-3 pe-2 shadow-well"
      role="status"
    >
      <CheckCircleIcon aria-hidden="true" className="size-4 shrink-0 text-success" />
      <p className="grow text-sm">
        {copied ? "Link copied to clipboard" : "Share link is ready"}
      </p>
      <Button onClick={() => setCopied(true)} size="sm" variant="ghost">
        {copied ? "Copied" : "Copy"}
      </Button>
      <Button
        aria-label="Dismiss message"
        onClick={() => setVisible(false)}
        size="sm"
        variant="ghost"
      >
        <CloseIcon aria-hidden="true" className="size-4" />
      </Button>
    </div>
  );
}
