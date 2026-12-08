"use client";

import { CheckIcon, CopyIcon, UserRoundPlusIcon } from "lucide-react";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/blueprints/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/blueprints/ui/dialog";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Dialog18() {
  const id = useId();
  const [emails, setEmails] = useState([
    "tomas@northwind.test",
    "priya@northwind.test",
    "",
  ]);
  const [copied, setCopied] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastInputRef = useRef<HTMLInputElement>(null);

  const addEmail = () => {
    setEmails([...emails, ""]);
  };

  const handleEmailChange = (index: number, value: string) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);
  };

  const handleCopy = () => {
    if (inputRef.current) {
      navigator.clipboard.writeText(inputRef.current.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Add people</Button>
      </DialogTrigger>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          lastInputRef.current?.focus();
        }}
      >
        <div className="flex flex-col gap-2">
          <div
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border"
          >
            <UserRoundPlusIcon className="opacity-80" size={16} />
          </div>
          <DialogHeader>
            <DialogTitle className="text-left">Bring in your team</DialogTitle>
            <DialogDescription className="text-left">
              Add colleagues and earn extra storage.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form className="space-y-5">
          <div className="space-y-4">
            <div className="*:not-first:mt-2">
              <Label>Send by email</Label>
              <div className="space-y-3">
                {emails.map((email, index) => (
                  <Input
                    id={`team-email-${index + 1}`}
                    key={email}
                    onChange={(e) => handleEmailChange(index, e.target.value)}
                    placeholder="you@northwind.test"
                    ref={index === emails.length - 1 ? lastInputRef : undefined}
                    type="email"
                    value={email}
                  />
                ))}
              </div>
            </div>
            <button
              className="text-sm underline hover:no-underline"
              onClick={addEmail}
              type="button"
            >
              + One more
            </button>
          </div>
          <Button className="w-full" type="button">
            Send now
          </Button>
        </form>

        <hr className="my-1 border-t" />

        <div className="*:not-first:mt-2">
          <Label htmlFor={id}>Share a quick link</Label>
          <div className="relative">
            <Input
              className="pe-9"
              defaultValue="/join/fieldnote/20417"
              id={id}
              readOnly
              ref={inputRef}
              type="text"
            />
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    aria-label={copied ? "Link copied" : "Copy link"}
                    className="absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md text-muted-foreground/80 outline-none transition-[color,box-shadow] hover:text-foreground focus:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed"
                    disabled={copied}
                    onClick={handleCopy}
                    type="button"
                  >
                    <div
                      className={cn(
                        "transition-all",
                        copied ? "scale-100 opacity-100" : "scale-0 opacity-0",
                      )}
                    >
                      <CheckIcon
                        aria-hidden="true"
                        className="stroke-emerald-500"
                        size={16}
                      />
                    </div>
                    <div
                      className={cn(
                        "absolute transition-all",
                        copied ? "scale-0 opacity-0" : "scale-100 opacity-100",
                      )}
                    >
                      <CopyIcon aria-hidden="true" size={16} />
                    </div>
                  </button>
                </TooltipTrigger>
                <TooltipContent className="px-2 py-1 text-xs">
                  Copy link
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
