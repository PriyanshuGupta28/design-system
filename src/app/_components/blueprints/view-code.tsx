"use client";

import { useEffect, useRef, useState } from "react";

import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components";
import { CloseIcon, CodeIcon } from "@/icons";

import { CodeBlock } from "../docs/code-block";
import { InstallCommand } from "../docs/install-command";

interface Item {
  files: { path: string; content: string }[];
}

type State = { status: "idle" | "loading" } | { status: "error" } | { status: "ready"; item: Item };

const basename = (file: string) => file.split("/").pop() ?? file;

/**
 * "View code": a large modal with the install command and the example's
 * source. The source comes from the example's registry item (`/r/{id}.json`),
 * fetched when the modal opens, so the page does not carry 600 source files.
 * The example itself is first; the shims and helpers it needs follow as tabs.
 */
export function ViewCode({ id, label }: { id: string; label: string }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>({ status: "idle" });

  const started = useRef(false);

  useEffect(() => {
    if (!open || started.current) return;
    started.current = true;
    setState({ status: "loading" });
    fetch(`/r/${id}.json`)
      .then((response) => (response.ok ? (response.json() as Promise<Item>) : Promise.reject(new Error(String(response.status)))))
      .then((item) => setState({ status: "ready", item }))
      .catch(() => {
        started.current = false;
        setState({ status: "error" });
      });
  }, [open, id]);

  const files =
    state.status === "ready"
      ? [...state.item.files].sort((a, b) => Number(basename(b.path) === `${id}.tsx`) - Number(basename(a.path) === `${id}.tsx`))
      : [];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button variant="ghost" size="sm" leadingIcon={<CodeIcon className="size-4" />} />}
      >
        View code
      </DialogTrigger>
      <DialogContent className="h-[min(54rem,92dvh)] max-w-5xl gap-0 p-0">
        <div className="flex items-start justify-between gap-4 border-b px-6 py-5">
          <div className="flex min-w-0 flex-col gap-1">
            <DialogTitle>{label}</DialogTitle>
            <DialogDescription>
              <span className="font-mono">{id}</span>
              {files.length > 1 ? ` · ${files.length} files` : null}
            </DialogDescription>
          </div>
          <DialogClose render={<Button variant="ghost" size="icon" className="-mt-1 -mr-2" />} aria-label="Close">
            <CloseIcon className="size-5" />
          </DialogClose>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 py-6">
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-medium">Install</h3>
            <InstallCommand slug={id} />
          </div>

          <div className="flex min-h-0 flex-col gap-2">
            <h3 className="text-sm font-medium">Code</h3>
            {state.status === "error" ? (
              <p className="rounded-lg border bg-surface p-4 text-sm text-danger">Could not load the code. Try again.</p>
            ) : state.status !== "ready" ? (
              <div aria-busy="true" className="flex flex-col gap-2 rounded-lg border bg-surface p-4">
                {[78, 64, 90, 52, 70].map((width) => (
                  <div key={width} className="h-3 animate-pulse rounded-full bg-muted" style={{ width: `${width}%` }} />
                ))}
              </div>
            ) : files.length === 1 ? (
              <CodeBlock code={files[0].content} />
            ) : (
              <Tabs defaultValue={files[0]?.path} className="gap-3">
                <TabsList aria-label="Files" className="overflow-x-auto">
                  {files.map((file) => (
                    <TabsTab key={file.path} value={file.path} className="font-mono text-xs">
                      {basename(file.path)}
                    </TabsTab>
                  ))}
                  <TabsIndicator />
                </TabsList>
                {files.map((file) => (
                  <TabsPanel key={file.path} value={file.path}>
                    <CodeBlock code={file.content} />
                  </TabsPanel>
                ))}
              </Tabs>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
