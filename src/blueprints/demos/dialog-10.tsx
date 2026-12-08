"use client";

import { useRef, useState } from "react";
import { Button } from "@/blueprints/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/blueprints/ui/dialog";

export default function Dialog10() {
  const [hasReadToBottom, setHasReadToBottom] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const content = contentRef.current;
    if (!content) return;

    const scrollPercentage =
      content.scrollTop / (content.scrollHeight - content.clientHeight);
    if (scrollPercentage >= 0.99 && !hasReadToBottom) {
      setHasReadToBottom(true);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Service agreement</Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Service agreement
          </DialogTitle>
          <div
            className="overflow-y-auto"
            onScroll={handleScroll}
            ref={contentRef}
          >
            <DialogDescription asChild>
              <div className="px-6 py-4">
                <div className="space-y-4 [&_strong]:font-semibold [&_strong]:text-foreground">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p>
                        <strong>Agreeing to these terms</strong>
                      </p>
                      <p>
                        Using this site means you accept the rules written below. If you disagree with any of them, please stop using the site.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Looking after your account</strong>
                      </p>
                      <p>
                        Keep your sign-in details private. Whatever happens under your account is your responsibility, so tell us right away if you suspect someone else has gotten in.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Using our material</strong>
                      </p>
                      <p>
                        Everything published here is protected by copyright. Please do not copy, share, adapt or sell any of it unless the owners have agreed in writing.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Our liability</strong>
                      </p>
                      <p>
                        The site is offered &ldquo;as it stands&ldquo; with no guarantees. The owners are not responsible for losses of any kind that result from using it.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>How to behave</strong>
                      </p>
                      <ul className="list-disc pl-6">
                        <li>Do not post anything damaging or hostile</li>
                        <li>Treat other members with respect</li>
                        <li>
                          Stay away from actions that slow down or break the site
                        </li>
                        <li>
                          Follow the laws that apply where you are
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Updates to the terms</strong>
                      </p>
                      <p>
                        We may revise these terms from time to time. If you keep using the site after a change, you accept the new version.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Ending access</strong>
                      </p>
                      <p>
                        We can pause or close an account without warning when these terms are broken or when we judge it necessary.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>Applicable law</strong>
                      </p>
                      <p>
                        These terms follow the laws of the place where the site is mainly run, setting aside any conflict-of-law rules.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </div>
        </DialogHeader>
        <DialogFooter className="border-t px-6 py-4 sm:items-center">
          {!hasReadToBottom && (
            <span className="grow text-muted-foreground text-xs max-sm:text-center">
              Scroll to the end before accepting.
            </span>
          )}
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button disabled={!hasReadToBottom} type="button">
              Accept
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
