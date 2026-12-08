"use client";

import { CircleCheckIcon, XIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/blueprints/ui/button";

export default function Notification25() {
  return (
    <Button
      onClick={() => {
        toast.custom((t) => (
          <div className="w-full rounded-md border bg-background px-4 py-3 text-foreground shadow-lg sm:w-[var(--width)]">
            <div className="flex gap-2">
              <div className="flex grow gap-3">
                <CircleCheckIcon
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-emerald-500"
                  size={16}
                />
                <div className="flex grow justify-between gap-12">
                  <p className="text-sm">Reply delivered</p>
                  <div className="whitespace-nowrap text-sm">
                    <button
                      className="font-medium text-sm hover:underline"
                      type="button"
                    >
                      Open
                    </button>{" "}
                    <span className="mx-1 text-muted-foreground">·</span>{" "}
                    <button
                      className="font-medium text-sm hover:underline"
                      onClick={() => toast.dismiss(t)}
                      type="button"
                    >
                      Take back
                    </button>
                  </div>
                </div>
              </div>
              <Button
                aria-label="Dismiss banner"
                className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent"
                onClick={() => toast.dismiss(t)}
                variant="ghost"
              >
                <XIcon
                  aria-hidden="true"
                  className="opacity-60 transition-opacity group-hover:opacity-100"
                  size={16}
                />
              </Button>
            </div>
          </div>
        ));
      }}
      variant="outline"
    >
      Styled sonner
    </Button>
  );
}
